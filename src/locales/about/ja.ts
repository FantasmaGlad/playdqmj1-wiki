import type { About } from "./text.ts";

export const ABOUT_JA: About = {
  title: "PlayDQMJ1 | ドラゴンクエストモンスターズ ジョーカーのプロジェクト紹介",
  description:
    "PlayDQMJ1 の概要と現在の状況、作者、サイトとリポジトリの一覧、リリースを検証する方法、ゲームの権利者について説明するページです。",
  heading: "PlayDQMJ1 について",
  lead: "PlayDQMJ1 は、ファンによる非公式のプロジェクトです。2006 年にニンテンドーDS で発売された『ドラゴンクエストモンスターズ ジョーカー』（DQMJ1）を C に逆コンパイルし、Rust で新しいエンジンを開発しています。エンジンは PC とブラウザで動き、現在はモデルと音楽のビューアです。",
  names: { game: "ドラゴンクエストモンスターズ ジョーカー", others: ["Dragon Quest Monsters Joker", "DQMJ", "DQMJ1"] },
  identity: {
    game: ["対象のゲーム", "ドラゴンクエストモンスターズ ジョーカー（略称 DQMJ、DQMJ1、英語版の題名は Dragon Quest Monsters Joker）"],
    system: ["元の対応機種", "ニンテンドーDS"],
    publisher: ["発売元", "SQUARE ENIX"],
    kind: ["プログラムの種類", "ゲームのモデルと音楽のビューア"],
    runs: ["PlayDQMJ1 の動作環境", "Linux、Windows、macOS、ブラウザ"],
    written: ["開発言語", "エンジンは Rust、逆コンパイルは C、サイトは TypeScript"],
    author: ["作者", "FantasmaGlad"],
    license: ["コードのライセンス", "MIT"],
  },
  cover: "『ドラゴンクエストモンスターズ ジョーカー』のニンテンドーDS 用パッケージ画像。白い髪の主人公を、緑のスライムなど、ゲームのモンスターたちが囲んでいます。",
  state: "現在の状況",
  sites: {
    title: "サイト",
    heads: ["サイト", "用途"],
    uses: {
      play: "お持ちの ROM から、ゲームのモデルを表示し、音楽を再生します。",
      music: "お持ちの ROM に入っているゲームの楽器で作曲します。",
      reverse: "欧州版 ROM の関数の一覧です。見つかった関数ごとに、アドレス、状態、呼び出し関係を掲載し、公開済みのものはコードも見られます。",
      packages: "Linux、macOS、Windows にクライアントをインストールし、最新の状態に保ちます。",
      security: "脆弱性を報告したり、公開鍵でリリースを検証したりできます。",
    },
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
      "playdqmj1-reverse": "ROM 用のツール、関数の一覧、比較用の環境",
      "playdqmj1-decomp": "C で書き直したゲームのコードと、進捗を示すサイト",
      "playdqmj1-packages": "署名付きの APT、DNF、Zypper、pacman リポジトリ",
      "homebrew-playdqmj1": "macOS 用の Homebrew cask",
      "playdqmj1-overlay": "Gentoo 用の Portage オーバーレイ",
      "playdqmj1-security": "脆弱性の報告先と公開鍵",
      "playdqmj1-wiki": "このサイト",
      "playdqmj1-studio": "制作ツール（ゲーム全体の完成後に予定、コードはまだありません）",
    },
  },
  checks: {
    title: "リリースの検証",
    texts: [
      "クライアントの各リリースには、リリース鍵で署名したチェックサムと、各ファイルがどのソースからどの手順でビルドされたかを示す証明が付いています。",
      "パッケージリポジトリには専用の鍵があります。署名、チェックサム、証明を確認できたファイルだけを登録します。",
      "ROM、セーブデータ、通信メッセージを読み取るコードには、壊れたデータを与えるファジングテストを行っています。",
    ],
    keys: "公開鍵と検証用のコマンド",
    packages: "パッケージリポジトリ",
  },
  limits: {
    title: "制限事項",
    texts: [
      "クライアントはモデルと音楽のビューアです。バトルはまだ遊べません。",
      "ROM は配布していません。ご自身が所有するゲームの ROM を開いてください。ROM が端末の外に出ることはありません。",
      "{day}時点で、ゲームの関数 {functions} 個のうち {written} 個を C で書き終え、そのうち {proven} 個で元のコードとの一致を検証済みです。残りは逆コンパイラの出力のままで、誤りを含むことがあります。",
    ],
  },
  rights: "権利について",
  mistake: "このページの誤りや不自然な日本語を知らせる",
};
