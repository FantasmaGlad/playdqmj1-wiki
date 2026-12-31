import { COMMANDS, type Topics } from "./text.ts";

export const TOPICS_EN: Topics = {
  decompilation: {
    nav: "Decompilation",
    title: "DQMJ1 decompilation in C: state and method | PlayDQMJ1",
    description:
      "Dragon Quest Monsters: Joker for the Nintendo DS, rewritten in C from its machine code: how much is done, how it is checked, where the source code is.",
    heading: "Decompilation of Dragon Quest Monsters: Joker",
    lead: "The machine code of the DS game is rewritten in C, a language that people can read, correct and compile. Part of the game is done, and the source code is public.",
    sections: [
      {
        title: "What is in C",
        rows: [
          ["Functions in C", "{written} of {functions}, {share} of the bytes of the game"],
          ["Proven equal to the original", "{proven}"],
          ["Still to be rewritten", "The other functions, published as drafts of a decompiler"],
          ["Version of the game", "European ROM"],
          ["Source code", "[playdqmj1-decomp](decomp), under the [MIT license](license)"],
        ],
        texts: ["Counted on {day}. The total holds only the functions known to belong to the game: those whose origin is not established are left out. The [progress page](progress) gives the same numbers by part of the game and by module of the ROM."],
      },
      {
        title: "How a function is rewritten and checked",
        texts: [
          "A program first maps the ROM: where each function starts and ends, what it calls, what it reads and writes. The functions of Nintendo’s development kit and of the libraries are named and left as they are.",
          "A function of the game is rewritten in C from its ARM instructions, not from the draft, and a second reading compares the C with those instructions.",
          "GCC compiles the C, which goes back into the ROM in place of the original code. [Eight short scenes](scenes), from the title screen to battles, are played on both ROMs. The pictures, the memory and the save are compared at each checkpoint.",
          "A [test bench](bench) then runs the C and the original on the same inputs, and compares what they return, write and call. Only a function that passes it counts as proven.",
        ],
      },
      {
        title: "Order of the work",
        texts: ["The battle comes first, because the [port](port) and [online play](multiplayer) need its exact rules. Exploration, menus and the rest of the game follow."],
      },
      {
        title: "Read it, build it, correct it",
        texts: [
          "Each function has a page on [reverse.dqmj1.wiki](map), with its address, its C or its draft, and the functions that call it. The search takes a name or an address.",
          "`make check` compiles the C and applies the rules of the repository, without a ROM. Building a ROM takes your own copy of the game.",
          "A wrong name, a misread structure or a whole function can be proposed on GitHub. The [contributing guide](guide) gives the style and the checks. Work taken from another project on the series, from a leak or from the development kit is refused.",
        ],
      },
    ],
  },
  multiplayer: {
    nav: "Online play",
    title: "DQMJ1 online multiplayer: not playable yet | PlayDQMJ1",
    description:
      "Online battles of Dragon Quest Monsters: Joker: what the Nintendo DS offered until its service closed, and how far the PlayDQMJ1 server is.",
    heading: "Online multiplayer for Dragon Quest Monsters: Joker",
    lead: "No online match can be played with PlayDQMJ1 yet. The server is written and running, but the client does not connect to it.",
    sections: [
      {
        title: "State",
        rows: [
          ["Server", "Running, see its [status](status)"],
          ["Client", "A [viewer](port), without online play"],
          ["Protocol", "Version 2, which can still change"],
          ["Source code", "[playdqmj1-server](server), under the MIT license"],
        ],
      },
      {
        title: "On the Nintendo DS",
        texts: [
          "Two consoles side by side could battle over the wireless link. Over the Internet, the game had a ranking battle on the Nintendo Wi-Fi Connection, called Jokers’ GP in Japan.",
          "In Japan, that online service closed on {2011-04-01} ([Nintendo, in Japanese](nintendoJapan)). The whole Nintendo Wi-Fi Connection closed on {2014-05-20} for Nintendo DS and Wii software ([Nintendo](nintendoEurope)).",
        ],
      },
      {
        title: "How a match works on the server",
        texts: [
          "The server plays the match. Each player sends orders, the server computes the turn with the rules of [playdqmj1-core](core) and sends back what happened. A client cannot announce a result.",
          "A player receives what the screen of the original would show. The HP, the MP and the orders of the opponent stay on the server.",
          "The random draws of a match come from one secret number. The server sends its SHA-256 commitment before the first turn and publishes the number later: anyone can then check that this number did not change during the match.",
          "Opponents meet in a queue, or in a private room opened with a code. A player who loses the connection can come back into the match.",
        ],
      },
      {
        title: "What is missing",
        texts: ["The rules of the battle have to be proven against the original: that is the work of the [decompilation](decompilation). The client then needs the battle itself, its scene and its orders, and a connection to the server."],
      },
      {
        title: "Read or run the server",
        texts: ["The code of the [protocol](proto) and of the server is public, and the [API](api) is documented. The server takes its battle tables from a ROM: with yours, the [guide](serverGuide) is enough to run one."],
      },
    ],
  },
  port: {
    nav: "Port",
    title: "DQMJ1 port for PC and browser: a viewer today | PlayDQMJ1",
    description:
      "A new engine in Rust for Dragon Quest Monsters: Joker, on Linux, Windows, macOS and in the browser. It shows the models and plays the music. No battle yet.",
    heading: "Dragon Quest Monsters: Joker on PC and in the browser",
    lead: "PlayDQMJ1 is a new engine that reads your own ROM, on a computer or in a browser. Today it is a viewer: the game cannot be played with it.",
    sections: [
      {
        title: "State",
        rows: [
          ["Works", "opens your ROM, shows its models, plays its music, settings."],
          ["Not yet", "battles, exploration, saves."],
          ["Planned", "battles, the solo game, online matches, replays."],
          ["Computer", "Linux, Windows 10 or later, macOS 14.2 or later"],
          ["Browser", "With WebGPU or WebGL 2"],
          ["Source code", "[playdqmj1-client](client), under the MIT license"],
        ],
      },
      {
        title: "One engine",
        texts: [
          "The port does not run the program of the DS. It reads the files of the ROM, models, textures, animations and sounds, and draws and plays them itself. The desktop program and the web page share the same code, native in one case, WebAssembly in the other.",
        ],
      },
      {
        title: "From the decompilation to the port",
        texts: [
          "The port is not a translation of the decompiled C. The C follows the code of the game, function by function. The library in Rust, [playdqmj1-core](core), writes the rules with a structure of its own, and a test bench compares it with the original code.",
          "Most of the battle rules are already written in that library. The client waits for the [decompilation](decompilation) of the battle to be proven before it uses them.",
        ],
      },
      {
        title: "Before a first battle",
        texts: ["The client lacks the scene of a battle, with its fighters, its camera and its effects, and the menus that take the orders of a player. A battle on one device comes before a match over the [network](multiplayer)."],
      },
      {
        title: "Open or install it",
        texts: ["[Open the viewer](viewer) in the browser, or install the client from the [signed packages](packages). Both need the ROM of your own copy, and it stays on your device."],
      },
    ],
  },
  formats: {
    nav: "Formats",
    title: "DQMJ1 file formats and ROM tools | PlayDQMJ1",
    description:
      "The formats inside the ROM of Dragon Quest Monsters: Joker, models, textures, sounds, tables, texts and saves, and the open-source tools that read them.",
    heading: "File formats of Dragon Quest Monsters: Joker",
    lead: "The ROM mixes formats found in many Nintendo DS games with others of its own. A library in Rust reads those listed here, and command-line tools take the files out of your own ROM.",
    sections: [
      {
        title: "What the library reads",
        table: {
          heads: ["Format", "Content"],
          rows: [
            ["[NDS](nds)", "Header, programs, overlays, file system and banner of the ROM"],
            ["[FPK](nds)", "Archive that groups files of the game"],
            ["[NSBMD, NSBTX](g3d)", "Models and textures"],
            ["[NSBCA, NSBMA, NSBTA](g3d)", "Animations of the skeleton, of the materials and of the textures"],
            ["[NCGR, NCLR, NSCR](g2d)", "Tiles, palettes and screens"],
            ["[SDAT, SSEQ, SBNK, SWAR](audio)", "Sound archive, sequences, instruments and samples"],
            ["[CAN, SCN](staging)", "Camera paths and lights of a scene"],
            ["[Tables](tables)", "Monsters, skills, items, encounters, synthesis, choices of the opponents"],
            ["[Texts](text)", "Messages, in the character table of the game"],
            ["[Save](save)", "Slots, checksum and header of the saved game"],
          ],
        },
        texts: ["Each name leads to the code that reads it. European, North American and Japanese ROMs are recognised, but most table readers refuse the Japanese one. The readers of models, images and sounds are tested on all those of the European ROM, and every reader refuses damaged data instead of guessing.", "The code of the game itself is the subject of the [decompilation](decompilation)."],
      },
      {
        title: "Tools",
        rows: [
          ["dqmj1-extract", "Checks a ROM, writes its files or its battle tables"],
          ["dqmj1-inspect", "Lists the files, the overlays and the archives of a ROM, and counts the sections of its sound archive"],
          ["playdqmj1-music", "Exports a song as WAV, AIFF, FLAC, MP3 or Nintendo DS files: [manual](cli)"],
        ],
        texts: ["The first two are for Linux, in the [releases of playdqmj1-reverse](tools). No ROM is provided."],
        commands: COMMANDS,
      },
      {
        title: "Writing files back",
        texts: ["Sequences, instruments and samples can be written too, for a song made in the [music workshop](music). No published tool puts a changed model, text or table back into a ROM."],
      },
    ],
  },
};
