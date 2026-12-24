import type { About } from "./text.ts";

export const ABOUT_EN: About = {
  title: "PlayDQMJ1 | About this Dragon Quest Monsters: Joker project",
  description:
    "What PlayDQMJ1 is, what works today, its sites and repositories, how a release is checked, and whom the rights to the game belong to.",
  heading: "About PlayDQMJ1",
  lead: "PlayDQMJ1 is an unofficial fan project that writes a new engine for Dragon Quest Monsters: Joker, reads your own ROM and documents the original code.",
  names: { game: "Dragon Quest Monsters: Joker", others: ["ドラゴンクエストモンスターズ ジョーカー", "DQMJ"] },
  identity: {
    game: ["Game", "Dragon Quest Monsters: Joker, in Japanese ドラゴンクエストモンスターズ ジョーカー, often shortened to DQMJ"],
    system: ["Original system", "Nintendo DS"],
    publisher: ["Publisher", "SQUARE ENIX"],
    runs: ["PlayDQMJ1 runs on", "Linux, Windows, macOS and in the browser"],
    written: ["Written in", "Rust for the engine, C for the decompilation, TypeScript for the sites"],
    license: ["License of the code", "MIT"],
  },
  state: "Where it stands",
  sites: {
    title: "What you can do",
    heads: ["Site", "Use"],
    uses: {
      play: "See the models and hear the music of the game from your own ROM.",
      music: "Write music with the instruments of the game, from your own ROM.",
      reverse: "Read the map of the European ROM: address, status and calls of each located function, and its code when it is published.",
      packages: "Install the client on Linux, macOS or Windows, and keep it up to date.",
      security: "Report a vulnerability, or check a release with the public keys.",
    },
  },
  built: {
    title: "How it is built",
    texts: [
      "The client is one engine. On the desktop it is a native program, in the browser the same code runs as WebAssembly, with WebGPU or WebGL 2.",
      "The file formats, the battle rules and the network protocol live in playdqmj1-core. The client, the server and the ROM tools use that library, so that a rule is written once.",
      "The decompilation works from the European ROM. playdqmj1-reverse maps its functions and runs the original code beside the new one to compare their results, and playdqmj1-decomp rewrites those of the game in C.",
    ],
  },
  repositories: {
    title: "Repositories",
    heads: ["Repository", "Content"],
    content: {
      "playdqmj1-client": "The client, for desktop and browser",
      "playdqmj1-core": "Formats, battles and protocol",
      "playdqmj1-server": "PvP server and public API",
      "playdqmj1-web": "Page of the viewer and public portal",
      "playdqmj1-music": "Music workshop",
      "playdqmj1-reverse": "ROM tools, map of the functions, comparison bench",
      "playdqmj1-decomp": "The decompilation in C, on pause, and the site that shows the map",
      "playdqmj1-packages": "Signed APT, DNF, Zypper and pacman repositories",
      "homebrew-playdqmj1": "Homebrew cask, for macOS",
      "playdqmj1-overlay": "Portage overlay, for Gentoo",
      "playdqmj1-security": "Vulnerability reports and public keys",
      "playdqmj1-wiki": "This site",
      "playdqmj1-studio": "Creation workshop, planned after the complete game, without code yet",
    },
  },
  checks: {
    title: "What you can check",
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
      "The client is a viewer today, not a way to play the game.",
      "No ROM is provided. You open the ROM of your own copy, and it stays on your device.",
      "Most of the decompiled functions are still drafts of a decompiler, and no function is proven equal to the original yet.",
    ],
  },
  rights: "Rights",
  mistake: "Report a mistake in this page",
};
