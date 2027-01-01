export const TOPIC_NAMES = ["decompilation", "multiplayer", "port", "formats"] as const;
export type TopicName = (typeof TOPIC_NAMES)[number];

export type Section = {
  title: string;
  rows?: readonly (readonly [name: string, value: string])[];
  table?: { heads: readonly [string, string]; rows: readonly (readonly [string, string])[] };
  dataset?: string;
  texts?: readonly string[];
  commands?: readonly string[];
};

export type Topic = { nav: string; title: string; description: string; heading: string; lead: string; sections: readonly Section[] };
export type Topics = Record<TopicName, Topic>;

export const COMMANDS = ["dqmj1-extract verify game.nds", "dqmj1-extract unpack game.nds files --unpack-fpk", "dqmj1-inspect files game.nds --ext .nsbmd"];
