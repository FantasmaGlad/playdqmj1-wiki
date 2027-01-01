export const SITE = "https://dqmj1.wiki";
export const PROJECT_PATH = "/project/";
export const GAME = "https://play.dqmj1.wiki";
export const SECURITY = "https://security.dqmj1.wiki";
export const ROM_MAP = "https://reverse.dqmj1.wiki";
export const MUSIC = "https://music.dqmj1.wiki";
export const PACKAGES = "https://packages.dqmj1.wiki";
export const AUTHOR = { name: "FantasmaGlad", url: "https://github.com/FantasmaGlad" } as const;
export const PROGRESS = `${ROM_MAP}/progress.json`;
export const SOURCE = "https://github.com/FantasmaGlad/playdqmj1-client";
export const COPY = "https://codeberg.org/FantasmaGlad/playdqmj1-client";
export const LICENSE = `${SOURCE}/blob/main/LICENSE`;
export const SERVICES = { play: GAME, music: MUSIC, reverse: ROM_MAP, packages: PACKAGES, security: SECURITY } as const;
export const repositoryOf = (name: string): string => `https://github.com/FantasmaGlad/${name}`;
export const DECOMPILATION = repositoryOf("playdqmj1-decomp");
export const DECOMPILATION_COPY = "https://codeberg.org/FantasmaGlad/playdqmj1-decomp";
const main = (name: string, path: string): string => `${repositoryOf(name)}/${path.endsWith(".md") ? "blob" : "tree"}/main/${path}`;
const CORE = "playdqmj1-core";
const REVERSE = "playdqmj1-reverse";
export const TOPIC_LINKS = {
  decomp: DECOMPILATION,
  author: AUTHOR.url,
  data: PROGRESS,
  license: `${DECOMPILATION}/blob/main/LICENSE`,
  guide: main("playdqmj1-decomp", "docs/CONTRIBUTING.md"),
  map: { site: ROM_MAP, path: "/" },
  progress: { site: ROM_MAP, path: "/progress/" },
  scenes: main(REVERSE, "scenes/library"),
  bench: main(REVERSE, "proof"),
  tools: `${repositoryOf(REVERSE)}/releases`,
  server: repositoryOf("playdqmj1-server"),
  serverGuide: main("playdqmj1-server", "docs/CONTRIBUTING.md"),
  status: { site: GAME, path: "/status" },
  api: `${GAME}/api/v1/openapi.json`,
  nintendoJapan: "https://www.nintendo.co.jp/ds/software/ajrj/index.html",
  nintendoEurope: "https://www.nintendo.com/en-gb/News/2014/February/Termination-of-Nintendo-Wi-Fi-Connection-Service-for-Nintendo-DS-DSi-and-Wii-Software-859922.html",
  core: repositoryOf(CORE),
  coreGuide: main(CORE, "docs/CONTRIBUTING.md"),
  proto: main(CORE, "crates/proto"),
  nds: main(CORE, "crates/nds"),
  save: main(CORE, "crates/save"),
  g3d: main(CORE, "crates/formats/src/g3d"),
  g2d: main(CORE, "crates/formats/src/g2d"),
  audio: main(CORE, "crates/formats/src/audio"),
  staging: main(CORE, "crates/formats/src/staging"),
  tables: main(CORE, "crates/formats/src/tables"),
  text: main(CORE, "crates/formats/src/text"),
  client: SOURCE,
  clientGuide: main("playdqmj1-client", "docs/CONTRIBUTING.md"),
  viewer: { site: GAME, path: "/" },
  packages: { site: PACKAGES, path: "/" },
  music: { site: MUSIC, path: "/" },
  cli: `${MUSIC}/cli/`,
  romEditor: "https://github.com/ExcaliburZero/dqmj1_rom_editor",
  randomizer: "https://github.com/ExcaliburZero/dqmj1_randomizer",
  pythonLibrary: "https://github.com/ExcaliburZero/dqmj1_util",
} as const;
export const MISTAKE = `${repositoryOf("playdqmj1-wiki")}/issues/new/choose`;
export const CONTRIBUTING = `${SOURCE}/blob/main/docs/CONTRIBUTING.md`;
