import { COMMANDS, type Topics } from "./text.ts";

export const TOPICS_EN: Topics = {
  decompilation: {
    nav: "Decompilation",
    title: "DQMJ1 decompilation in C, progress and method | PlayDQMJ1",
    description:
      "Dragon Quest Monsters Joker for the Nintendo DS, written back in C from its machine code. Progress, method, source code and the ROM it starts from.",
    heading: "Decompilation of Dragon Quest Monsters Joker",
    lead: "PlayDQMJ1 is writing Dragon Quest Monsters Joker back in C, one function at a time, from the ARM code of the European ROM. The battle module is fully written. Nearly all its functions for damage and for the effects of skills are proven equal to the original, and the others remain to be proven. The rest of the game is mostly raw decompiler output. The C can be read online and compiled without a ROM.",
    sections: [
      {
        title: "Progress",
        rows: [
          ["Functions in C", "{written} of {functions}, {share} of the bytes of the game"],
          ["Proven equal to the original", "{proven}"],
          ["Not written yet", "The other functions, published as raw decompiler output"],
          ["Function map", "[reverse.dqmj1.wiki](map), with a page for each function"],
          ["Source code", "[playdqmj1-decomp](decomp) by [FantasmaGlad](author), under the [MIT license](license)"],
        ],
        texts: ["Counted on {day}. The total holds only the functions known to belong to the game, so those of unknown origin are left out. The [progress page](progress) gives the same numbers by part of the game and by module of the ROM."],
      },
      {
        title: "Version of the game",
        rows: [
          ["ROM", "European, game code AJRP"],
          ["SHA-1", "`{sha1}`"],
          ["SHA-256", "`{sha256}`"],
        ],
        texts: ["`dqmj1-extract verify` prints the SHA-256 of your own ROM, to compare with this one. The tool is in the [releases of playdqmj1-reverse](tools)."],
      },
      {
        title: "Method",
        texts: [
          "Every line comes from reading the ROM. A program first maps where each function starts and ends, what it calls, and the memory it uses. The functions of Nintendo’s development kit and of the libraries are named and left as they are.",
          "Each function of the game is then written in C from its ARM instructions, and a second reading compares the two.",
          "This is a non-matching decompilation: GCC is not the original compiler, so it does not emit the same bytes. What has to match is the behaviour, meaning what a function returns, writes and calls.",
          "The compiled C goes back into the ROM in place of the original code. [Eight short scenes](scenes), from the title screen to battles, are played on both ROMs, and the pictures, the memory and the save are compared at each checkpoint.",
          "A [test bench](bench) finally runs the C and the original on the same inputs and compares the results. Only a function that passes it counts as proven.",
        ],
      },
      {
        title: "Order of the work",
        texts: ["The battle comes first, because the [port](port) and [online play](multiplayer) need its exact rules. Exploration, menus and the rest of the game follow."],
      },
      {
        title: "Decompilation progress data",
        dataset: "Number and size in bytes of the functions of Dragon Quest Monsters Joker that belong to the game, are written in C, or are proven equal to the original. Counted from the European ROM and from the public source code.",
        texts: ["The counts of this page come from [progress.json](data), a JSON file that also gives the commit they describe. It is under the MIT license, like the code."],
      },
      {
        title: "Source code and contributions",
        texts: [
          "On [reverse.dqmj1.wiki](map), the page of a function shows its address, its C or its raw output, and the functions that call it. The search takes a name or an address.",
          "`make check` compiles the C and applies the rules of the repository, without a ROM. Building a ROM takes your own copy of the game.",
          "Corrections are welcome on GitHub, from a wrong name to a whole function. The [contributing guide](guide) gives the style and the checks. Each change says where its work comes from, and material from a leak or from the development kit is refused.",
        ],
      },
    ],
  },
  multiplayer: {
    nav: "Online play",
    title: "DQMJ1 online multiplayer, not playable yet | PlayDQMJ1",
    description:
      "Online battles of Dragon Quest Monsters Joker, what the Nintendo DS offered until its service closed, and how far the PlayDQMJ1 server is.",
    heading: "Online multiplayer for Dragon Quest Monsters Joker",
    lead: "No online match can be played with PlayDQMJ1 yet. The server is running, but the client cannot connect to it.",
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
        title: "Remaining work",
        texts: ["The battle rules first have to be proven against the original, which the [decompilation](decompilation) is for. The client then needs the battle itself, with its scene and its menus, before it can connect to the server."],
      },
      {
        title: "Source code of the server",
        texts: ["The code of the [protocol](proto) and of the server is public, and the [API](api) is documented. The server takes its battle tables from a ROM: with yours, the [guide](serverGuide) is enough to run one."],
      },
    ],
  },
  port: {
    nav: "Port",
    title: "DQMJ1 port for PC and browser, now a viewer | PlayDQMJ1",
    description:
      "A new engine in Rust for Dragon Quest Monsters Joker, on Linux, Windows, macOS and in the browser. It shows the models and plays the music. No battle yet.",
    heading: "Dragon Quest Monsters Joker on PC and in the browser",
    lead: "PlayDQMJ1 is a new engine that reads your own ROM, on a computer or in a browser. For now it is a viewer for the models and the music, and no battle can be played.",
    sections: [
      {
        title: "State",
        rows: [
          ["Works", "opening your ROM, viewing its models, playing its music, changing the settings."],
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
          "The decompiled C follows the code of the game, function by function. The port relies on a library in Rust, [playdqmj1-core](core), which writes the same rules with a structure of its own. A test bench compares that library with the original code.",
          "Most of the battle rules are already written in that library. The client waits for the [decompilation](decompilation) of the battle to be proven before it uses them.",
        ],
      },
      {
        title: "Remaining work before a first battle",
        texts: ["The client lacks the scene of a battle, with its fighters, its camera and its effects, and the menus that take the orders of a player. A battle on one device comes before a match over the [network](multiplayer)."],
      },
      {
        title: "Browser or installed program",
        texts: ["[Open the viewer](viewer) in the browser, or install the client from the [signed packages](packages). Both need the ROM of your own copy, and it stays on your device.", "Bug reports and patches for the engine follow its [contributing guide](clientGuide)."],
      },
    ],
  },
  formats: {
    nav: "Formats",
    title: "DQMJ1 modding, file formats and ROM tools | PlayDQMJ1",
    description:
      "Modding Dragon Quest Monsters Joker on Nintendo DS. What can be read or changed in the ROM, its file formats, and the open-source tools that open them.",
    heading: "File formats of Dragon Quest Monsters Joker",
    lead: "Every file of your own ROM can be taken out, and the formats listed here can be read. Encounters, skill sets and events can be changed with the tools of another fan. Those of PlayDQMJ1 read a ROM and do not modify it.",
    sections: [
      {
        title: "Modding",
        rows: [
          ["Files of the ROM", "[dqmj1-extract](tools) writes them all to a folder"],
          ["Encounters, skill sets, events", "Editable with the [DQMJ1 ROM Editor](romEditor), on a North American or Japanese ROM. Its event editing is experimental"],
          ["Music", "The [music editor](music) exports a song in the formats of the game, without putting it into a ROM"],
          ["Models, textures", "PlayDQMJ1 reads them, and has no tool to replace them"],
        ],
      },
      {
        title: "Supported formats",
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
        texts: ["These formats are read by [playdqmj1-core](core), a library in Rust, and each name leads to its code. European, North American and Japanese ROMs are recognised, but most table readers refuse the Japanese one.", "What the library knows comes from reading the ROM. Its readers of models, images and sounds are tested on all those of the European version, and every reader refuses damaged data instead of guessing. A format that is missing or misread can be [proposed or corrected](coreGuide).", "The code of the game itself is the subject of the [decompilation](decompilation)."],
      },
      {
        title: "Tools of PlayDQMJ1",
        rows: [
          ["dqmj1-extract", "Checks a ROM, writes its files or its battle tables"],
          ["dqmj1-inspect", "Lists the files, the overlays and the archives of a ROM, and counts the sections of its sound archive"],
          ["playdqmj1-music", "Exports a song as WAV, AIFF, FLAC, MP3 or Nintendo DS files: [manual](cli)"],
        ],
        texts: ["The first two are for Linux, in the [releases of playdqmj1-reverse](tools). No ROM is provided."],
        commands: COMMANDS,
      },
      {
        title: "Tools by other fans",
        rows: [
          ["DQMJ1 ROM Editor", "[ExcaliburZero’s editor](romEditor) changes starters, bosses, gift monsters, skill sets and cutscenes from a graphical interface, then exports the patched ROM. Its illustrated guide goes from a first starter swap to event scripts, which it marks as experimental. For Windows and Linux"],
          ["DQMJ1 Randomizer", "[This one](randomizer), also by ExcaliburZero, draws new monsters for the encounters and new rewards for the skill sets. It can also remove the dialogue, for a faster run"],
          ["dqmj1_util", "[A Python library](pythonLibrary) by the same author, which opens a ROM, changes its data in a few lines and writes the result"],
        ],
      },
    ],
  },
};
