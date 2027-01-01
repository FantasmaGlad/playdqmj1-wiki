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
    title: "ドラゴンクエストモンスターズ ジョーカー（DQMJ1）のファンプロジェクト | PlayDQMJ1",
    description:
      "『ドラゴンクエストモンスターズ ジョーカー』（DQMJ1、ジョーカー1）のファンプロジェクトです。C への逆コンパイルと、PC とブラウザで動くビューアを公開しています。バトルはまだ遊べません。",
    heading: "『ドラゴンクエストモンスターズ ジョーカー』を関数ごとに組み立て直す",
    lead: "PlayDQMJ1 は、『ドラゴンクエストモンスターズ ジョーカー』（DQMJ1、ジョーカー1）の非公式ファンプロジェクトです。『ジョーカー』は、モンスターをスカウトして配合する、2006 年発売のニンテンドーDS 用ソフトです。このゲームを PC とブラウザで、一人でもオンラインでも遊べるようにすることが目標です。バトルはまだ遊べません。",
    parts: [
      ["C で書き直したゲーム", "DS 版のプログラムを、機械語から C に書き直しています。バトルのモジュールはすべて書き終えました。ダメージと特技の効果は、ほぼすべて元のコードとの一致を検証済みで、残りの検証はこれからです。そのあとにフィールドとメニューが続きます。"],
      ["新しいエンジン", "お持ちの ROM を読み込む、PC とブラウザ用の Rust プログラムです。モデルの表示と音楽の再生ができます。"],
      ["オンライン対戦", "対戦サーバーは稼働していますが、ビューアからは接続できません。"],
    ],
    video: "PlayDQMJ1 のビューアの動画です（14 秒、音声なし）。黒い背景でゲームの青いスライムが回転し、左側に F3 の計測パネルが表示されています。途中で設定メニューが開き、また閉じます。",
    count: "{day}時点で、ゲームの関数 {functions} 個のうち {written} 個（コード全体の {share}）を C で書き終えています。",
    decompilation: "逆コンパイルを見る",
    viewer: "ビューアを開く",
    code: "ソースコード",
  },
  progress: [
    "対応済み：お持ちの ROM の読み込み、モデル表示、音楽再生、設定。",
    "未対応：バトル、探索、セーブ。",
    "予定：バトル、シングルプレイ、オンライン対戦、リプレイ。",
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
