# 稲田小児科 ウェブサイト

初学者でも簡単にウェブサイト開発ができるテンプレートプロジェクトです。

## 🚀 クイックスタート

### 必要な環境

- Docker Desktop
- VS Code + Dev Containers拡張

### セットアップ手順

1. **リポジトリをクローン**

   ```bash
   git clone https://github.com/[username]/稲田小児科HP
   cd 稲田小児科HP
   ```

2. **VS Codeで開く**

   ```bash
   code .
   ```

3. **Dev Containerで開く**
   - 右下に表示される「Reopen in Container」をクリック
   - 自動で依存関係がインストールされます

4. **開発サーバー起動**
   ```bash
   npm run dev
   ```
5. **ブラウザで確認**
   - 自動で `http://localhost:4321` が開きます

## 📁 プロジェクト構造

```
.
├─ .devcontainer/              # Docker開発環境設定
├─ .github/workflows/          # 自動デプロイ設定
├─ src/
│  ├─ pages/                   # ウェブページ
│  ├─ components/              # 再利用可能な部品
│  ├─ layouts/                 # ページレイアウト
│  └─ styles/                  # CSS設定
├─ public/                     # 静的ファイル（画像など）
└─ docs/                       # 設計文書
```

## 🛠 開発コマンド

| コマンド          | 説明             |
| ----------------- | ---------------- |
| `npm run dev`     | 開発サーバー起動 |
| `npm run build`   | 本番用ビルド     |
| `npm run preview` | ビルド結果の確認 |
| `npm run lint`    | コードチェック   |
| `npm run format`  | コード整形       |

## 🚢 デプロイ

mainブランチにプッシュすると自動でGitHub Pagesにデプロイされます。

### GitHub Pages設定

1. GitHub リポジトリの Settings → Pages
2. Source を「GitHub Actions」に設定

### 他のホスティング（Vercel/Netlify）

- GitHubアカウントで連携
- リポジトリを選択するだけで自動デプロイ開始

## 🎨 デザイン

### カラーパレット

- `brand-blue`: 水色系メイン
- `brand-yellow`: アクセント黄色
- `brand-green`: 安心感のある緑
- `brand-pink`: 優しいピンク
- `brand-coral`: 暖かいコーラル
- `brand-sky`: 明るい空色

### フォント

- Noto Sans JP（日本語対応）

## 📖 参考資料

- [Astro公式ドキュメント](https://docs.astro.build/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Dev Containers](https://containers.dev/)
