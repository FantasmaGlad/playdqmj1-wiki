import type { About } from "./text.ts";

export const ABOUT_EN: About = {
  title: "PlayDQMJ1 | About this Dragon Quest Monsters Joker project",
  description:
    "What PlayDQMJ1 is and what works, who writes it, its sites and repositories, how to verify a release, and whom the rights to the game belong to.",
  heading: "About PlayDQMJ1",
  lead: "PlayDQMJ1 is an unofficial fan project that decompiles Dragon Quest Monsters Joker (DQMJ1), a Nintendo DS game released in Japan in 2006, into C and builds a new engine for it in Rust. The engine runs on PC and in the browser. For now, it is a viewer for the models and the music.",
  names: { game: "Dragon Quest Monsters Joker", others: ["ドラゴンクエストモンスターズ ジョーカー", "DQMJ", "DQMJ1"] },
  identity: {
    game: ["Game", "Dragon Quest Monsters Joker, in Japanese ドラゴンクエストモンスターズ ジョーカー, often shortened to DQMJ or DQMJ1"],
    system: ["Original system", "Nintendo DS"],
    publisher: ["Publisher", "SQUARE ENIX"],
    kind: ["Type of program", "Viewer for the models and the music of the game"],
    runs: ["PlayDQMJ1 runs on", "Linux, Windows, macOS and in the browser"],
    written: ["Written in", "Rust for the engine, C for the decompilation, TypeScript for the sites"],
    author: ["Author", "FantasmaGlad"],
    license: ["License of the code", "MIT"],
  },
  cover: "Cover of the Nintendo DS case of Dragon Quest Monsters Joker. The hero, with white hair, stands among monsters of the game, above a green slime.",
  state: "Where it stands",
  sites: {
    title: "Sites",
    heads: ["Site", "Use"],
    uses: {
      play: "See the models and hear the music of the game from your own ROM.",
      music: "Write music with the instruments of the game, from your own ROM.",
      reverse: "Browse the map of the European ROM, where each located function has its address, its state, its calls and, when it is published, its code.",
      packages: "Install the client on Linux, macOS or Windows, and keep it up to date.",
      security: "Report a vulnerability, or check a release with the public keys.",
    },
  },
  repositories: {
    title: "Repositories",
    heads: ["Repository", "Content"],
    content: {
      "playdqmj1-client": "The client, for desktop and browser",
      "playdqmj1-core": "Formats, battles and protocol",
      "playdqmj1-server": "PvP server and public API",
      "playdqmj1-web": "Page of the viewer and public portal",
      "playdqmj1-music": "Music editor",
      "playdqmj1-reverse": "ROM tools, map of the functions, comparison bench",
      "playdqmj1-decomp": "The game in C, and the site that shows its progress",
      "playdqmj1-packages": "Signed APT, DNF, Zypper and pacman repositories",
      "homebrew-playdqmj1": "Homebrew cask, for macOS",
      "playdqmj1-overlay": "Portage overlay, for Gentoo",
      "playdqmj1-security": "Vulnerability reports and public keys",
      "playdqmj1-wiki": "This site",
      "playdqmj1-studio": "Creation tools, planned after the complete game, without code yet",
    },
  },
  checks: {
    title: "Release verification",
    texts: [
      "Each release of the client holds the checksums of its files, signed with the release key, and an attestation that ties each file to the source and to the workflow that built it.",
      "The package repositories have a key of their own. A file enters them only once its signature, its checksum and its attestation are checked.",
      "Fuzz tests feed damaged data to the code that reads ROMs, saves and network messages.",
    ],
    keys: "Public keys and commands",
    packages: "Package repositories",
  },
  limits: {
    title: "Limits",
    texts: [
      "The client is a viewer for the models and the music. No battle can be played yet.",
      "No ROM is provided. You open the ROM of your own copy, and it stays on your device.",
      "As of {day}, {written} of the game’s {functions} functions are written in C, {proven} of them proven equal to the original. The others are raw decompiler output, which can be wrong.",
    ],
  },
  rights: "Rights",
  mistake: "Report a mistake in this page",
};
