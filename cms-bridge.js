/* Supabase CMS browser bridge. No privileged keys are stored in this file. */
const CMS_BUCKET = "schritt-site-images";

const cmsClient = (() => {
  const cfg = window.CMS_CONFIG || {};
  if (!/^https:\/\/[^/]+\.supabase\.co\/?$/.test(cfg.url || "") ||
      !cfg.publishableKey || !window.supabase?.createClient) return null;
  return window.supabase.createClient(cfg.url.replace(/\/$/, ""), cfg.publishableKey, {
    auth: { persistSession: true, storage: window.sessionStorage, autoRefreshToken: true, detectSessionInUrl: false }
  });
})();

function cmsEnabled() {
  return Boolean(cmsClient);
}

async function cmsSession() {
  if (!cmsClient) return null;
  const { data, error } = await cmsClient.auth.getSession();
  if (error) throw error;
  return data.session;
}

async function cmsSignIn(email, password) {
  if (!cmsClient) throw new Error("Supabaseの接続設定が未完了です。");
  const { error } = await cmsClient.auth.signInWithPassword({ email, password });
  if (error) throw error;
}

async function cmsSignOut() {
  if (cmsClient) {
    const { error } = await cmsClient.auth.signOut();
    if (error) throw error;
  }
}

async function cmsAssertEditor() {
  if (!cmsClient) throw new Error("Supabaseの接続設定が未完了です。");
  const { data, error } = await cmsClient.rpc("cms_is_editor");
  if (error) throw error;
  if (data !== true) throw new Error("このアカウントには管理者権限がありません。");
}

async function cmsReadPrivateState() {
  const { data, error } = await cmsClient
    .from("cms_private_state")
    .select("content, revision")
    .eq("id", "main")
    .maybeSingle();
  if (error) throw error;
  return data;
}

async function cmsWritePrivateState(content, expectedRevision) {
  let query;
  if (expectedRevision == null) {
    query = cmsClient
      .from("cms_private_state")
      .insert({ id: "main", content })
      .select("revision")
      .single();
  } else {
    query = cmsClient
      .from("cms_private_state")
      .update({
        content,
        revision: expectedRevision + 1,
        updated_at: new Date().toISOString()
      })
      .eq("id", "main")
      .eq("revision", expectedRevision)
      .select("revision")
      .maybeSingle();
  }
  const { data, error } = await query;
  if (error) throw error;
  if (!data) throw new Error("別の運営スタッフが先に変更しました。再読み込みして内容を確認してください。");
  return data.revision;
}

// Images are uploaded to Storage instead of being stored as base64 in Postgres.
async function cmsUploadInlineImage(dataURL) {
  const response = await fetch(dataURL);
  const blob = await response.blob();
  if (!blob.type.startsWith("image/")) throw new Error("画像以外はアップロードできません。");
  if (blob.size > 10 * 1024 * 1024) throw new Error("画像サイズの上限は10MBです。");
  const ext = blob.type === "image/png" ? "png" :
    blob.type === "image/jpeg" ? "jpg" : blob.type === "image/gif" ? "gif" : "webp";
  const unique = typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const path = `content/${unique}.${ext}`;
  const { error } = await cmsClient.storage.from(CMS_BUCKET)
    .upload(path, blob, { contentType: blob.type, upsert: false });
  if (error) throw error;
  const { data } = cmsClient.storage.from(CMS_BUCKET).getPublicUrl(path);
  return data.publicUrl;
}

async function cmsPrepareStateForStorage(input) {
  const output = JSON.parse(JSON.stringify(input));
  for (const talent of output.talents || []) delete talent.bio;
  const cache = new Map();
  async function uploadValue(value) {
    if (typeof value !== "string" || !value.startsWith("data:image/")) return value;
    if (!cache.has(value)) cache.set(value, await cmsUploadInlineImage(value));
    return cache.get(value);
  }
  async function process(value) {
    if (Array.isArray(value)) {
      for (const item of value) await process(item);
    } else if (value && typeof value === "object") {
      for (const key of Object.keys(value)) {
        if (key === "image" && typeof value[key] === "string") {
          value[key] = await uploadValue(value[key]);
        } else if (value[key] && typeof value[key] === "object") {
          await process(value[key]);
        }
      }
    }
  }
  await process(output);
  return output;
}
