import type { About } from "./text.ts";

export const ABOUT_JA: About = {
  title: "PlayDQMJ1 | ドラゴンクエストモンスターズ ジョーカーのプロジェクト紹介",
  description:
    "PlayDQMJ1 とは何か、いま何ができるのか、サイトとリポジトリの一覧、リリースを検証する方法、ゲームの権利者について説明するページです。",
  heading: "PlayDQMJ1 について",
  lead: "PlayDQMJ1 は、ファンによる非公式のプロジェクトです。お持ちの ROM を読み込む『ドラゴンクエストモンスターズ ジョーカー』用の新しいエンジンを開発し、元のプログラムの解析結果を公開しています。",
  names: { game: "ドラゴンクエストモンスターズ ジョーカー", others: ["Dragon Quest Monsters: Joker", "DQMJ"] },
  identity: {
    game: ["対象のゲーム", "ドラゴンクエストモンスターズ ジョーカー（略称 DQMJ、英語版の題名は Dragon Quest Monsters: Joker）"],
    system: ["元の対応機種", "ニンテンドーDS"],
    publisher: ["発売元", "SQUARE ENIX"],
    runs: ["PlayDQMJ1 の動作環境", "Linux、Windows、macOS、ブラウザ"],
    written: ["開発言語", "エンジンは Rust、逆コンパイルは C、サイトは TypeScript"],
    license: ["コードのライセンス", "MIT"],
  },
  state: "現在の状況",
  sites: {
    title: "できること",
    heads: ["サイト", "用途"],
    uses: {
      play: "お持ちの ROM から、ゲームのモデルを表示し、音楽を再生します。",
      music: "お持ちの ROM に入っているゲームの楽器で作曲します。",
      reverse: "欧州版 ROM の構成図を見られます。特定した関数ごとに、アドレス、状態、呼び出し関係を掲載し、公開済みのものはコードも見られます。",
      packages: "Linux、macOS、Windows にクライアントをインストールし、最新の状態に保ちます。",
      security: "脆弱性を報告したり、公開鍵でリリースを検証したりできます。",
    },
  },
  built: {
    title: "仕組み",
    texts: [
      "クライアントのエンジンは一つです。パソコンではネイティブのプログラムとして、ブラウザでは同じコードが WebAssembly として、WebGPU または WebGL 2 を使って動きます。",
      "ファイル形式、バトルのルール、通信プロトコルは playdqmj1-core にまとめています。クライアント、サーバー、ROM 用のツールが同じライブラリを使うため、ルールを書く場所は一か所だけです。",
      "逆コンパイルの対象は欧州版 ROM です。playdqmj1-reverse は関数の構成図を作り、元のコードと新しいコードを並べて実行して結果を比べます。playdqmj1-decomp はそのうちゲーム本体の関数を C で書き直します。",
    ],
  },
  repositories: {
    title: "リポジトリ",
    heads: ["リポジトリ", "内容"],
    content: {
      "playdqmj1-client": "パソコンとブラウザ用のクライアント",
      "playdqmj1-core": "ファイル形式、バトル、プロトコル",
      "playdqmj1-server": "対戦サーバーと公開 API",
      "playdqmj1-web": "ビューアのページと公開ポータル",
      "playdqmj1-music": "作曲ツール",
      "playdqmj1-reverse": "ROM 用のツール、関数の構成図、比較用の環境",
      "playdqmj1-decomp": "C による逆コンパイル（休止中）と、構成図のサイト",
      "playdqmj1-packages": "署名付きの APT、DNF、Zypper、pacman リポジトリ",
      "homebrew-playdqmj1": "macOS 用の Homebrew cask",
      "playdqmj1-overlay": "Gentoo 用の Portage オーバーレイ",
      "playdqmj1-security": "脆弱性の報告先と公開鍵",
      "playdqmj1-wiki": "このサイト",
      "playdqmj1-studio": "制作ツール（ゲーム全体の完成後に予定、コードはまだありません）",
    },
  },
  checks: {
    title: "検証できること",
    texts: [
      "クライアントの各リリースには、リリース鍵で署名したチェックサムと、各ファイルがどのソースからどの手順でビルドされたかを示す証明が付いています。",
      "パッケージリポジトリには専用の鍵があります。署名、チェックサム、証明を確認できたファイルだけを登録します。",
      "ROM、セーブデータ、通信メッセージを読み取るコードには、壊れたデータを与えるファジングテストを行っています。",
    ],
    keys: "公開鍵と検証用のコマンド",
    packages: "パッケージリポジトリ",
  },
  limits: {
    title: "できないこと",
    texts: [
      "現在のクライアントはビューアであり、ゲームを遊ぶことはできません。",
      "ROM は配布していません。ご自身が所有するゲームの ROM を開いてください。ROM が端末の外に出ることはありません。",
      "逆コンパイルした関数の多くは、まだ逆コンパイラが出力した下書きです。元のコードと同じ動作だと証明できた関数は、まだありません。",
    ],
  },
  rights: "権利について",
  mistake: "このページの誤りや不自然な日本語を知らせる",
};
