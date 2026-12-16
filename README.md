# LTX Video Prompt Builder（動画プロンプトメーカー）

LTX-2.3 向けの動画生成プロンプトを、選択肢を選ぶだけで組み立てられる小さな Web ツールです。
A small web tool for building LTX-2.3 video generation prompts by picking options.

## Features / 機能

- 人物・衣装・雰囲気・ポーズ・表情・動作・姿勢の維持・カメラワーク・場所/照明・時間的な流れ・映像の質感の11項目を、選択肢（複数選択可の項目あり）から選んで英語プロンプトを自動生成
- 各項目に日本語・英語の自由記入欄つき
- 参照画像に顔・髪型・体型を合わせる指定、追加指定、ネガティブプロンプトに対応
- 選択状態はブラウザの localStorage に保存され、再訪時に復元
- 生成したプロンプトはワンクリックでコピー可能
- （任意）Netlify Functions 経由で DeepL を使い、日本語の自由記入を英訳してプロンプトに反映

## Usage / 使い方

`index.html` をブラウザで開くだけで使えます。ビルド不要・依存ライブラリなしの単一 HTML ファイルです。

Just open `index.html` in a browser. No build step and no dependencies.

### Optional: Japanese-to-English translation / 任意：日本語の英訳

Netlify にデプロイし、環境変数 `DEEPL_AUTH_KEY` に DeepL API キーを設定すると、
「日本語を英訳してプロンプトに反映」ボタンが使えるようになります。
キーはサーバー側（Netlify Functions）でのみ使われ、ブラウザには露出しません。

Deploy to Netlify and set the `DEEPL_AUTH_KEY` environment variable to enable
the translate button. The key is only used server-side in the Netlify Function.

## Files / ファイル構成

- `index.html` — ツール本体（UI・プロンプト生成ロジック）
- `netlify.toml` — Netlify の公開・Functions 設定
- `netlify/functions/translate.mjs` — DeepL 翻訳用のサーバー関数（任意機能）

## License

MIT License. See [LICENSE](LICENSE).
