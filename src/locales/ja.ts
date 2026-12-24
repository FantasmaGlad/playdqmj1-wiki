import { ABOUT_JA } from "./about/ja.ts";
import type { Locale } from "./text.ts";

export const JA: Locale = {
  lang: "ja",
  territory: "ja_JP",
  name: "日本語",
  title: "PlayDQMJ1 | ドラゴンクエストモンスターズ ジョーカーのファンプロジェクト",
  description:
    "『ドラゴンクエストモンスターズ ジョーカー』のモデルと音楽のビューアです。バトルはまだ遊べません。ファンによる非公式のプロジェクトです。",
  lead: "『ドラゴンクエストモンスターズ ジョーカー』のモンスターと音楽を、ご自身の ROM からブラウザで楽しめます。",
  progress: [
    "対応済み：お持ちの ROM の読み込み、モデル表示、音楽再生、設定。",
    "未対応：バトル、探索、セーブ。",
    "予定：バトル、一人用のゲーム、オンライン対戦、リプレイ。",
  ],
  play: "ビューアを開く",
  code: "ソースコード",
  missing: "このページは存在しません。",
  share: { title: "PlayDQMJ1", lines: ["ドラゴンクエストモンスターズ ジョーカー", "非公式のファンプロジェクト"] },
  about: ABOUT_JA,
  footer: {
    label: "サイトマップ",
    rights:
      "ファンによる非公式のプロジェクトであり、SQUARE ENIX とは関係ありません。『ドラゴンクエストモンスターズ ジョーカー』とその音楽の権利は、すべて ARMOR PROJECT、BIRD STUDIO、SQUARE ENIX、SUGIYAMA KOBO に帰属します。",
    game: {
      title: "ゲーム",
      play: "ビューアを開く",
      leaderboards: "ランキング",
      replays: "リプレイ",
      status: "サーバーの稼働状況",
    },
    project: {
      title: "プロジェクト",
      about: "プロジェクトについて",
      source: "ソースコード",
      copy: "Codeberg のバックアップ",
      decompilation: "逆コンパイル",
      music: "作曲ツール",
      packages: "パッケージ",
      contribute: "開発に参加する",
      report: "脆弱性を報告する",
    },
    languages: "言語",
  },
};
