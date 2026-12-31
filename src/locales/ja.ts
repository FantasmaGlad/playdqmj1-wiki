import { ABOUT_JA } from "./about/ja.ts";
import type { Locale } from "./text.ts";
import { TOPICS_JA } from "./topics/ja.ts";

export const JA: Locale = {
  lang: "ja",
  territory: "ja_JP",
  dates: "ja-JP",
  name: "日本語",
  skip: "本文へ移動",
  nav: { label: "ページ", project: "プロジェクト" },
  home: {
    title: "PlayDQMJ1 | ドラゴンクエストモンスターズ ジョーカーを C と Rust で",
    description:
      "『ドラゴンクエストモンスターズ ジョーカー』（DQMJ1、ジョーカー1）を C に逆コンパイルし、PC とブラウザ用の Rust エンジンとオンライン対戦用のサーバーを開発しています。バトルはまだ遊べません。",
    heading: "『ドラゴンクエストモンスターズ ジョーカー』を関数ごとに組み立て直す",
    steps: [
      ["逆コンパイル。", "DS 版のプログラムを C で書き直し、元のコードと比べています。"],
      ["再コンパイル。", "Rust で書いたエンジンで、同じルールをパソコンとブラウザで動かす計画です。いまはモデルを表示し、音楽を再生します。"],
      ["一緒に遊ぶ。", "オンライン対戦用のオープンソースのサーバーは完成して動いていますが、クライアントに接続機能がありません。対戦はまだできません。"],
    ],
    count: "{day}時点で、ゲームの関数 {functions} 個のうち {written} 個を C で書き終えています。",
    decompilation: "逆コンパイルを見る",
    viewer: "ビューアを開く",
    follow: "GitHub で開発を追う",
  },
  progress: [
    "対応済み：お持ちの ROM の読み込み、モデル表示、音楽再生、設定。",
    "未対応：バトル、探索、セーブ。",
    "予定：バトル、一人用のゲーム、オンライン対戦、リプレイ。",
  ],
  missing: "このページは存在しません。",
  share: { title: "PlayDQMJ1", lines: ["ドラゴンクエストモンスターズ ジョーカー", "非公式のファンプロジェクト"] },
  about: ABOUT_JA,
  topics: TOPICS_JA,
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
