-- Schritt Production CMS schema (run once in Supabase SQL Editor).
-- Admin data remains private. The public site reads ONLY a sanitized snapshot.
-- Do not put a secret or service_role key into browser JavaScript.

create table if not exists public.cms_editors (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.cms_editors enable row level security;
revoke all on public.cms_editors from anon, authenticated;

create or replace function public.cms_is_editor()
returns boolean language sql stable security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.cms_editors e
    where e.user_id = (select auth.uid())
  )
$$;
revoke all on function public.cms_is_editor() from public, anon;
grant execute on function public.cms_is_editor() to authenticated;

create table if not exists public.cms_private_state (
  id text primary key default 'main' check (id = 'main'),
  content jsonb not null,
  revision bigint not null default 1,
  updated_at timestamptz not null default now()
);
alter table public.cms_private_state enable row level security;
revoke all on public.cms_private_state from anon, authenticated;
grant select, insert, update on public.cms_private_state to authenticated;

drop policy if exists cms_editor_select on public.cms_private_state;
create policy cms_editor_select on public.cms_private_state
  for select to authenticated using ((select public.cms_is_editor()));
drop policy if exists cms_editor_insert on public.cms_private_state;
create policy cms_editor_insert on public.cms_private_state
  for insert to authenticated with check ((select public.cms_is_editor()));
drop policy if exists cms_editor_update on public.cms_private_state;
create policy cms_editor_update on public.cms_private_state
  for update to authenticated
  using ((select public.cms_is_editor()))
  with check ((select public.cms_is_editor()));

create table if not exists public.cms_public_state (
  id text primary key default 'main' check (id = 'main'),
  content jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.cms_public_state enable row level security;
revoke all on public.cms_public_state from anon, authenticated;
grant select on public.cms_public_state to anon, authenticated;
drop policy if exists cms_public_read on public.cms_public_state;
create policy cms_public_read on public.cms_public_state
  for select to anon, authenticated using (true);

-- Database trigger, NOT browser code, decides what is publicly visible.
create or replace function public.cms_publish_safe_snapshot()
returns trigger language plpgsql security definer
set search_path = ''
as $$
declare
  public_talents jsonb;
  public_news jsonb;
  public_events jsonb;
  public_backgrounds jsonb;
  top_item jsonb;
  next_content jsonb;
begin
  if jsonb_typeof(new.content) is distinct from 'object' then
    raise exception 'CMS state must be an object';
  end if;

  select coalesce(jsonb_agg(t.value order by t.ordinality), '[]'::jsonb)
  into public_talents
  from jsonb_array_elements(
    case when jsonb_typeof(new.content -> 'talents') = 'array'
      then new.content -> 'talents' else '[]'::jsonb end
  ) with ordinality as t(value, ordinality)
  where t.value ->> 'published' = 'true';

  select coalesce(jsonb_agg(n.value order by n.ordinality), '[]'::jsonb)
  into public_news
  from jsonb_array_elements(
    case when jsonb_typeof(new.content -> 'news') = 'array'
      then new.content -> 'news' else '[]'::jsonb end
  ) with ordinality as n(value, ordinality)
  where n.value ->> 'published' = 'true';

  select coalesce(jsonb_agg(e.value order by e.ordinality), '[]'::jsonb)
  into public_events
  from jsonb_array_elements(
    case when jsonb_typeof(new.content -> 'events') = 'array'
      then new.content -> 'events' else '[]'::jsonb end
  ) with ordinality as e(value, ordinality)
  where e.value ->> 'published' = 'true';

  top_item := new.content -> 'topLiver';
  if top_item is null or top_item ->> 'published' is distinct from 'true'
     or not exists (
       select 1 from jsonb_array_elements(public_talents) t
       where t ->> 'id' = top_item ->> 'talentId'
     )
  then
    top_item := 'null'::jsonb;
  end if;

  select coalesce(jsonb_agg(b.value order by b.ordinality), '[]'::jsonb)
  into public_backgrounds
  from jsonb_array_elements(
    case when jsonb_typeof(new.content -> 'backgrounds') = 'array'
      then new.content -> 'backgrounds' else '[]'::jsonb end
  ) with ordinality as b(value, ordinality)
  where exists (
    select 1 from jsonb_array_elements(public_talents) t
    where t -> 'background' ->> 'mode' = 'image'
      and t -> 'background' ->> 'imageId' = b.value ->> 'id'
  );

  next_content := jsonb_build_object(
    'talents', public_talents,
    'topLiver', top_item,
    'news', public_news,
    'events', public_events,
    'backgrounds', public_backgrounds
  );
  insert into public.cms_public_state(id, content, updated_at)
  values ('main', next_content, now())
  on conflict (id) do update
  set content = excluded.content, updated_at = excluded.updated_at;

  return new;
end
$$;
revoke all on function public.cms_publish_safe_snapshot() from public, anon, authenticated;
drop trigger if exists cms_private_publish on public.cms_private_state;
create trigger cms_private_publish
after insert or update of content on public.cms_private_state
for each row execute function public.cms_publish_safe_snapshot();

-- Published images are served from a public bucket. Use a separate private
-- bucket for any confidential assets; URLs here must not be considered secret.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('schritt-site-images', 'schritt-site-images', true, 10485760,
        array['image/png','image/jpeg','image/webp','image/gif'])
on conflict (id) do update set
  public = true,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists cms_images_editor_insert on storage.objects;
create policy cms_images_editor_insert on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'schritt-site-images'
    and (select public.cms_is_editor())
  );
drop policy if exists cms_images_editor_select on storage.objects;
create policy cms_images_editor_select on storage.objects
  for select to authenticated
  using (
    bucket_id = 'schritt-site-images'
    and (select public.cms_is_editor())
  );
drop policy if exists cms_images_editor_delete on storage.objects;
create policy cms_images_editor_delete on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'schritt-site-images'
    and (select public.cms_is_editor())
  );

-- Final manual step: Supabase Authentication > Users: create an admin user.
-- Copy that user's UUID and run in SQL Editor (replace placeholder):
-- insert into public.cms_editors(user_id) values ('ADMIN_USER_UUID');
