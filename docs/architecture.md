# 開発環境・CI/CD 構成図

```mermaid
flowchart LR
  subgraph DevPC[開発者PC]
    Figma[Figma\n(デザイン/トークン)] -->|Tokens JSON/SVG書き出し| Repo[(Git リポジトリ)]
    VS[VS Code] -->|Dev Containers| Docker[(Docker)]
    Docker --> Node20[Node 20 + npm\n(Astro/Tailwind dev)]
    VS --> Live[Astro Dev Server\nhttp://localhost:4321]
    Hooks[Husky + lint-staged\nESLint/Prettier/Stylelint] --> Repo
  end

  Repo <-->|git clone / push / PR| GitHub[GitHub]
  GitHub --> PRprev[Preview URL\n(自動ビルド)]
  PRprev -->|レビュー/承認| Deploy{mainへマージ}
  Deploy -->|Actions| Host[Vercel/Netlify\nor GitHub Pages]
  Host --> Users[公開サイト]
```

## システム構成の特徴

### 1. 開発環境

- **Dev Container**: Docker環境で統一された開発環境
- **Astro + Tailwind**: 静的サイト生成とユーティリティファーストCSS
- **自動ホットリロード**: コード変更時に即座に反映

### 2. 品質管理

- **Husky + lint-staged**: コミット前の自動フォーマット
- **ESLint/Prettier**: コード品質とフォーマット統一

### 3. デプロイフロー

- **GitHub Actions**: mainブランチプッシュで自動ビルド・デプロイ
- **静的サイトホスティング**: GitHub Pages/Vercel/Netlifyに対応

### 4. 初学者向け設計

- **ワンクリックセットアップ**: Dev Container で環境構築不要
- **自動化**: コード品質チェックとデプロイが自動実行
- **視覚的フィードバック**: ブラウザで即座に確認可能
