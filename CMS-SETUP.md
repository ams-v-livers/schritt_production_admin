# しゅりっとプロダクション / ADMIN ↔ 公式HP CMS接続

このブランチは **本番公開前の接続準備** です。
- ADMIN: `ams-v-livers/schritt_production_admin`
- 公式HP: `ams-v-livers/schritt_production_HP`
- 連携: 共通の Supabase Project URL + publishable key
- 後から公式HPを事務所Gitへ移しても、同じSupabaseを参照するため管理画面はそのまま利用できます。
- 公式HPにADMINへのリンクは追加しません。

## 状態
GitHub内のコードとSQL、Supabaseの接続先は設定済みです。初回ログインと移行が必要です。
`cms-config.js` のURL/公開キーが未設定の間、ADMINはログインを許可しません。
以前のJavaScript直書きデモパスワードは削除しています。

## 必須セットアップ
1. Supabaseのプロジェクトを用意する。
2. Supabase SQL Editorで本リポジトリの `supabase/schema.sql` を実行。
3. Authentication > Users から運営ログイン用ユーザーを作成し、UUIDを確認。
4. SQL Editorで次を実行（UUIDは実値へ差し替え）。  
   `insert into public.cms_editors(user_id) values ('ADMIN_USER_UUID');`
5. ADMIN と公式HP両方の `cms-config.js` に同じプロジェクトURLと **publishable key** を入力。
6. 以前のADMINを使用した同じブラウザ・URLでログイン。DBが空ならブラウザ内の既存データを優先して読み込みます。バックアップを保存し、内容を確認して初回登録してください。データがない場合はJSONバックアップまたは明示的に旧公式HPデータを選択できます。
7. 管理者が初回登録を行うと、DBの `cms_private_state` に全管理データを保存し、DBトリガーが `cms_public_state` に公開可能なデータだけ出力。
8. Supabase SQL Editorで `select content from public.cms_public_state where id = 'main';` を確認。非公開ライバー・NEWS・イベント・未使用背景が入っていないことを確認。
9. **それから**公式HP側 `cms-config.js` の `active` を `true` にして表示検証。
10. ADMIN側を先に本番反映し、初回移行が完了してから公式HPを切り替える。

## セキュリティ
- ADMINではSupabase Auth + `cms_editors` 所属 + RLSを必須にしています。
- `cms_private_state` は運営だけ読み書き可能。
- `cms_public_state` は誰でも読み取り可能ですが、DBのトリガーで `published=true` の情報のみ出力。
- 画像はStorageの公開バケット `schritt-site-images`。運営のみアップロード可能。公開用画像に限定してください。
- **secret / service_role はブラウザやGitHub Pagesに絶対に保存しないでください。**
- 各保存には `revision` の更新条件を付け、同時編集で後から保存した人が先の編集を黙って上書きしないようにしています。
- 一括 `DATA RESET` 機能はありません。

## 反映方式
ADMIN のライバー/画像/背景/TOP/NEWS/イベント編集 → `cms_private_state` → DBトリガー → `cms_public_state` → 公開HP。
画像データURLは保存時にStorageへアップロードし、公開URLに変換します。
一時的に未保存の画像はADMINの編集画面内にのみ存在します。

公式HPが `active=false` の間は今までの `data.js` が表示されます。
`active=true` 後にCMSへアクセスできない場合、**旧静的ライバーを復活表示しない**ため、CMS管理対象の一覧を一時的に非表示にします。

## 移管
公式HPを事務所Gitへ移管する際も、Supabase URL/公開キーとRLSは同じままでOK。
GitHub Pages側の公開URLや画像の相対パス、既存リンクだけ別途確認してください。

## 既知の制限
- 本リポジトリのブランチだけではSupabaseのDB/ユーザー/キーは自動作成されません。
- GitHub Pagesは通常 `main` など指定公開ソースから配信するため、PRブランチをそのまま本番URLで確認できるとは限りません。
- `cms-initial-data.js` は作成時点の公式HPをコピーした初期スナップショットです。運用開始前に公式HPを別途更新した場合は差分を確認してください。
- Storageには公開用途の画像のみ登録。非公開の機密画像は別のprivateバケットで管理する必要があります。
