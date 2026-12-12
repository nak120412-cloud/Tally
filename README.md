# tally

東京都渋谷区代官山を舞台にした、架空の美容室のポートフォリオ用静的サイトです。白と黄色の誌面風レイアウトで、施術メニュー、ヘアスタイル、スタイリスト、店内を紹介します。

## ファイル

- `index.html` — コンテンツ、SEO・OGP、アクセス、予約デモ
- `styles.css` — レイアウト、iPhone のセーフエリア、モーション軽減設定
- `script.js` — モバイルナビ、料金の切り替え、ギャラリーの絞り込み、デモ案内
- `assets/` — 生成写真の WebP、オリジナル SVG ロゴ・ファビコン、OGP 画像

## 表示の確認

`index.html` をブラウザーで開くか、このフォルダーで `python3 -m http.server 8080` を実行し、`http://localhost:8080/` を開きます。ビルドやパッケージのインストールは不要です。写真、CSS、JavaScript は相対パスです。

## GitHub Pages へ登録・公開

1. GitHub で独立した公開リポジトリ `tally` を作成します。空の状態で作ると、既存履歴との調整が不要です。
2. `tally` フォルダーの**中身**をリポジトリの `main` のルートへ登録します。`index.html` をルートに置き、`assets/` 内のファイルのパスを保ちます。
3. **Settings → Pages → Build and deployment** で **Deploy from a branch**、`main`、`/(root)` を指定して **Save** を押します。
4. **Visit site** が表示されたら、Safari で開きます。写真、料金切り替え、ギャラリー、予約デモを確認します。

iPhone の Safari で設定項目が見当たらない場合は、アドレスバー横のページメニューから「デスクトップ用Webサイトを表示」を選びます。連携の書き込み先を限定している場合は、GitHub の **Settings → Applications → Installed GitHub Apps → Configure** で、既存の対象を外さず `tally` を追加します。ZIP は展開して使用してください。

OGP の `og:url` と `og:image` は予定の GitHub Pages URL（`nak120412-cloud.github.io/Tally/`）を指定しています。実際の公開先が異なる場合は絶対 URL を更新します。

## 素材とデモ

- トップ、ヘアスタイル6点、スタイリスト3名、店内の計11点はこのサイト用に画像生成しました。スタイリストの氏名・プロフィール・人物画像は架空です。
- ロゴは SVG のパスで作成しました。ヘッダー・フッター・ファビコンで同じファイルを使用します。
- 料金は税込のサンプル価格です。電話、HOT PEPPER Beauty、Instagram のボタンはサイト内のデモ案内を表示します。
- Google マップは代官山駅周辺の参考地図です。店舗の所在地や実在の建物を tally として表示しません。地図の取得には通信が必要です。
