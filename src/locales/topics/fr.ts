import { COMMANDS, type Topics } from "./text.ts";

export const TOPICS_FR: Topics = {
  decompilation: {
    nav: "Décompilation",
    title: "Décompilation de DQMJ1 en C : état et méthode | PlayDQMJ1",
    description:
      "Dragon Quest Monsters: Joker sur Nintendo DS, réécrit en C depuis son code machine : ce qui est fait, comment c’est vérifié, où est le code source.",
    heading: "Décompilation de Dragon Quest Monsters: Joker",
    lead: "Le code machine du jeu DS est réécrit en C, un langage que l’on peut lire, corriger et compiler. Une partie du jeu l’est déjà, et le code source est public.",
    sections: [
      {
        title: "Ce qui est en C",
        rows: [
          ["Fonctions en C", "{written} sur {functions}, soit {share} des octets du jeu"],
          ["Prouvées égales à l’original", "{proven}"],
          ["À réécrire", "Les autres fonctions, publiées en brouillons de décompilateur"],
          ["Version du jeu", "ROM européenne"],
          ["Code source", "[playdqmj1-decomp](decomp), sous [licence MIT](license)"],
        ],
        texts: ["Compté le {day}. Le total ne comprend que les fonctions dont on sait qu’elles sont du jeu : celles dont l’origine n’est pas établie n’y sont pas. La [page d’avancement](progress) donne les mêmes nombres par partie du jeu et par module de la ROM."],
      },
      {
        title: "Comment une fonction est réécrite et vérifiée",
        texts: [
          "Un programme dresse d’abord la carte de la ROM : où chaque fonction commence et finit, ce qu’elle appelle, ce qu’elle lit et écrit. Les fonctions du kit de développement de Nintendo et des bibliothèques sont nommées et laissées telles quelles.",
          "Une fonction du jeu est réécrite en C depuis ses instructions ARM, pas depuis le brouillon, et une seconde lecture compare le C à ces instructions.",
          "GCC compile le C, qui reprend dans la ROM la place du code d’origine. [Huit courtes scènes](scenes), de l’écran titre aux combats, sont jouées sur les deux ROM. Les images, la mémoire et la sauvegarde sont comparées à chaque point de contrôle.",
          "Un [banc d’essai](bench) exécute ensuite le C et l’original sur les mêmes entrées, et compare ce qu’ils rendent, écrivent et appellent. Seule une fonction qui passe ce banc est dite prouvée.",
        ],
      },
      {
        title: "Ordre du travail",
        texts: ["Le combat passe en premier, car le [portage](port) et le [jeu en ligne](multiplayer) ont besoin de ses règles exactes. L’exploration, les menus et le reste du jeu suivront."],
      },
      {
        title: "Lire, compiler, corriger",
        texts: [
          "Chaque fonction a sa page sur [reverse.dqmj1.wiki](map), en anglais, avec son adresse, son C ou son brouillon, et les fonctions qui l’appellent. La recherche accepte un nom ou une adresse.",
          "`make check` compile le C et applique les règles du dépôt, sans ROM. Construire une ROM demande votre propre exemplaire du jeu.",
          "Un nom faux, une structure mal lue ou une fonction entière peuvent être proposés sur GitHub. Le [guide de contribution](guide) donne le style et les contrôles. Un travail tiré d’un autre projet sur la série, d’une fuite ou du kit de développement est refusé.",
        ],
      },
    ],
  },
  multiplayer: {
    nav: "En ligne",
    title: "DQMJ1 multijoueur en ligne : pas encore jouable | PlayDQMJ1",
    description:
      "Les combats en ligne de Dragon Quest Monsters: Joker : ce que la Nintendo DS proposait avant la fermeture du service, et où en est le serveur de PlayDQMJ1.",
    heading: "Multijoueur en ligne de Dragon Quest Monsters: Joker",
    lead: "Aucun match en ligne n’est encore jouable avec PlayDQMJ1. Le serveur est écrit et tourne, mais le client ne s’y connecte pas.",
    sections: [
      {
        title: "État",
        rows: [
          ["Serveur", "En marche, voir son [état](status)"],
          ["Client", "Une [visionneuse](port), sans jeu en ligne"],
          ["Protocole", "Version 2, qui peut encore changer"],
          ["Code source", "[playdqmj1-server](server), sous licence MIT"],
        ],
      },
      {
        title: "Sur Nintendo DS",
        texts: [
          "Deux consoles côte à côte pouvaient s’affronter par la liaison sans fil. Par Internet, le jeu proposait un combat classé sur la Nintendo Wi-Fi Connection, appelé Jokers’ GP au Japon.",
          "Au Japon, ce service en ligne a fermé le {2011-04-01} ([Nintendo, en japonais](nintendoJapan)). Toute la Nintendo Wi-Fi Connection a fermé le {2014-05-20} pour les logiciels Nintendo DS et Wii ([Nintendo, en anglais](nintendoEurope)).",
        ],
      },
      {
        title: "Un match vu du serveur",
        texts: [
          "C’est le serveur qui joue le match. Chaque joueur envoie ses ordres, le serveur calcule le tour avec les règles de [playdqmj1-core](core) et renvoie ce qui s’est passé. Un client ne peut pas annoncer un résultat.",
          "Un joueur reçoit ce que l’écran du jeu d’origine montrerait. Les PV, les PM et les ordres de l’adversaire restent sur le serveur.",
          "Les tirages d’un match viennent d’un seul nombre secret. Le serveur envoie son engagement SHA-256 avant le premier tour et publie le nombre plus tard : chacun peut alors vérifier que ce nombre n’a pas changé pendant le match.",
          "Les adversaires se trouvent dans une file d’attente, ou dans un salon privé ouvert par un code. Un joueur dont la connexion tombe peut revenir dans le match.",
        ],
      },
      {
        title: "Ce qui manque",
        texts: ["Les règles du combat doivent être prouvées face à l’original : c’est le travail de la [décompilation](decompilation). Il faudra ensuite au client le combat lui-même, sa scène et ses ordres, puis la connexion au serveur."],
      },
      {
        title: "Lire ou lancer le serveur",
        texts: ["Le code du [protocole](proto) et du serveur est public, et l’[API](api) est documentée. Le serveur tire ses tables de combat d’une ROM : avec la vôtre, le [guide](serverGuide), en anglais, suffit pour en lancer un."],
      },
    ],
  },
  port: {
    nav: "Portage",
    title: "Portage de DQMJ1 sur PC et navigateur : l’état | PlayDQMJ1",
    description:
      "Un nouveau moteur en Rust pour Dragon Quest Monsters: Joker, sur Linux, Windows, macOS et navigateur. Il montre les modèles et joue la musique, sans combat.",
    heading: "Dragon Quest Monsters: Joker sur PC et dans le navigateur",
    lead: "PlayDQMJ1 est un nouveau moteur qui lit votre propre ROM, sur un ordinateur ou dans un navigateur. C’est aujourd’hui une visionneuse : elle ne permet pas de jouer au jeu.",
    sections: [
      {
        title: "État",
        rows: [
          ["Marche", "ouvre votre ROM, montre ses modèles, joue sa musique, réglages."],
          ["Pas encore", "combats, exploration, sauvegardes."],
          ["Prévu", "combats, jeu en solo, matchs en ligne, rediffusions."],
          ["Ordinateur", "Linux, Windows 10 ou plus récent, macOS 14.2 ou plus récent"],
          ["Navigateur", "Avec WebGPU ou WebGL 2"],
          ["Code source", "[playdqmj1-client](client), sous licence MIT"],
        ],
      },
      {
        title: "Un seul moteur",
        texts: [
          "Le portage n’exécute pas le programme de la DS. Il lit les fichiers de la ROM, modèles, textures, animations et sons, puis les dessine et les joue lui-même. Le programme pour ordinateur et la page web partagent le même code, natif d’un côté, en WebAssembly de l’autre.",
        ],
      },
      {
        title: "De la décompilation au portage",
        texts: [
          "Le portage n’est pas une traduction du C décompilé. Le C suit le code du jeu, fonction par fonction. La bibliothèque en Rust, [playdqmj1-core](core), écrit les règles avec sa propre structure, et un banc d’essai la compare au code d’origine.",
          "La plupart des règles du combat y sont déjà écrites. Le client attend que la [décompilation](decompilation) du combat soit prouvée pour s’en servir.",
        ],
      },
      {
        title: "Avant un premier combat",
        texts: ["Il manque au client la scène du combat, avec ses combattants, sa caméra et ses effets, et les menus qui prennent les ordres du joueur. Un combat sur un seul appareil viendra avant un match par le [réseau](multiplayer)."],
      },
      {
        title: "L’ouvrir ou l’installer",
        texts: ["[Ouvrez la visionneuse](viewer) dans le navigateur, ou installez le client depuis les [paquets signés](packages). Les deux demandent la ROM de votre propre exemplaire, et elle reste sur votre appareil."],
      },
    ],
  },
  formats: {
    nav: "Formats",
    title: "Formats de fichiers et outils pour DQMJ1 | PlayDQMJ1",
    description:
      "Les formats de la ROM de Dragon Quest Monsters: Joker, modèles, textures, sons, tables, textes et sauvegardes, et les outils libres qui les lisent.",
    heading: "Formats de fichiers de Dragon Quest Monsters: Joker",
    lead: "La ROM mêle des formats communs à beaucoup de jeux Nintendo DS et d’autres qui lui sont propres. Une bibliothèque en Rust lit ceux de cette page, et des outils en ligne de commande sortent les fichiers de votre propre ROM.",
    sections: [
      {
        title: "Ce que lit la bibliothèque",
        table: {
          heads: ["Format", "Contenu"],
          rows: [
            ["[NDS](nds)", "En-tête, programmes, overlays, système de fichiers et bannière de la ROM"],
            ["[FPK](nds)", "Archive qui regroupe des fichiers du jeu"],
            ["[NSBMD, NSBTX](g3d)", "Modèles et textures"],
            ["[NSBCA, NSBMA, NSBTA](g3d)", "Animations du squelette, des matériaux et des textures"],
            ["[NCGR, NCLR, NSCR](g2d)", "Tuiles, palettes et écrans"],
            ["[SDAT, SSEQ, SBNK, SWAR](audio)", "Archive sonore, séquences, instruments et échantillons"],
            ["[CAN, SCN](staging)", "Trajets de caméra et lumières d’une scène"],
            ["[Tables](tables)", "Monstres, compétences, objets, rencontres, synthèse, choix des adversaires"],
            ["[Textes](text)", "Messages, dans la table de caractères du jeu"],
            ["[Sauvegarde](save)", "Emplacements, somme de contrôle et en-tête de la partie"],
          ],
        },
        texts: ["Chaque nom mène au code qui le lit. Les ROM européenne, nord-américaine et japonaise sont reconnues, mais la plupart des lecteurs de tables refusent la japonaise. Les lecteurs de modèles, d’images et de sons sont essayés sur tous ceux de la ROM européenne, et chaque lecteur refuse une donnée abîmée au lieu de deviner.", "Le code du jeu lui-même est l’objet de la [décompilation](decompilation)."],
      },
      {
        title: "Outils",
        rows: [
          ["dqmj1-extract", "Vérifie une ROM, écrit ses fichiers ou ses tables de combat"],
          ["dqmj1-inspect", "Liste les fichiers, les overlays et les archives d’une ROM, et compte les sections de son archive sonore"],
          ["playdqmj1-music", "Exporte un morceau en WAV, AIFF, FLAC, MP3 ou en fichiers Nintendo DS : [manuel, en anglais](cli)"],
        ],
        texts: ["Les deux premiers sont pour Linux, dans les [versions de playdqmj1-reverse](tools). Aucune ROM n’est fournie."],
        commands: COMMANDS,
      },
      {
        title: "Écrire des fichiers",
        texts: ["Les séquences, les instruments et les échantillons s’écrivent aussi, pour un morceau composé dans l’[atelier de musique](music). Aucun outil publié ne remet dans une ROM un modèle, un texte ou une table modifiés."],
      },
    ],
  },
};
