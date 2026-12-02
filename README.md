# chimame.dev

Astro と Tailwind CSS で作った個人サイトです。

- `/` — ポートフォリオ
- `/game/fh6` — Forza Horizon 6 のリバリーギャラリー

## 開発

Node.js 22.23.4 以降の 22 系、24.22.0 以降の 24 系、または 26.12.0 以降の 26 系を使用します。

```sh
npm ci
npm run dev
npm run build
```

## リバリーの掲載

作品ごとに `src/content/liveries/` に Markdown ファイルと画像を追加します。たとえば `night-run.md` と `night-run.webp` を同じ場所に置きます。

```yaml
---
character: キャラクター名
animeTitle: アニメ作品タイトル
carModel: メーカー名と車種名
image: ./night-run.webp
alt: リバリーの色やグラフィックを説明するテキスト
publishedAt: '2026-12-02'
shareCode: '123 456 789'
download:
  href: 'https://example.com/night-run.zip'
---
```

- 一覧には `character` と `carModel` を表示し、拡大表示では `animeTitle` も表示します。
- `shareCode` と `download` は任意です。記入した項目は `/game/fh6` の作品カード下部に表示されます。シェアコードは引用符で囲みます。
- 配布ファイルを `public/downloads/` に置く場合は、`download.href` に `/downloads/night-run.zip` のようなパスを指定します。`download.label` でリンクの文言も変更できます。
- 実作品は `publishedAt` の新しい順でギャラリーに表示されます。トップページのカバーには最新の実作品を使い、実作品がまだない場合はギャラリーへのリンクを表示します。
- FH6 ギャラリーのSNSカードには、ビルド時に一覧の先頭の実作品から生成したOG画像を使います。画像全体が 1200 × 630 px に収まるよう余白を加え、`npm run deploy` でサイトと一緒に配信します。実作品がまだない場合は文字だけのカードを使います。
- `sample: true` の3件は ImageGen で作成した表示見本です。不要になったら対応する Markdown と画像を削除できます。
- `npm run dev` で確認し、`npm run deploy` で反映します。サムネイルはビルド時に生成されます。

作品詳細では、対応ブラウザで `img-auto-parallax` を読み込みます。通常の画像は WebGPU が使えない環境や、視差効果の初期化中にも表示されます。ONNX Runtime の WASM は Cloudflare Workers の単一ファイル容量制限を避けるため jsDelivr から読み込み、コードと WASM のバージョンを `1.31.1` に揃えています。

## Cloudflare Workers

Cloudflare CLI (`cf`) を使います。`npm run deploy` は Astro でビルドしてから `dist/` を静的アセットとして配信します。カスタムドメイン `chimame.dev` は `cloudflare.config.ts` で設定しています。

```sh
npx cf dev
npm run deploy -- --dry-run
```

本番へ公開するときは `npx cf auth login` の後、`npm run deploy` を実行します。

[Cloudflare CLI の開発・デプロイ手順](https://developers.cloudflare.com/cf/projects/)
