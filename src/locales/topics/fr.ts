import { COMMANDS, type Topics } from "./text.ts";

export const TOPICS_FR: Topics = {
  decompilation: {
    nav: "Décompilation",
    title: "Décompilation de DQMJ1 en C, état et méthode | PlayDQMJ1",
    description:
      "Dragon Quest Monsters Joker sur Nintendo DS, réécrit en C à partir de son code machine. Avancement, méthode, code source et ROM de départ.",
    heading: "Décompilation de Dragon Quest Monsters Joker",
    lead: "PlayDQMJ1 réécrit Dragon Quest Monsters Joker en C, fonction par fonction, à partir du code ARM de la ROM européenne. Le module de combat est écrit en entier. Presque toutes ses fonctions pour les dégâts et les effets des compétences sont prouvées égales à l’original, et les autres restent à prouver. Le reste du jeu est surtout une sortie brute de décompilateur. Le C se lit en ligne et se compile sans ROM.",
    sections: [
      {
        title: "Avancement",
        rows: [
          ["Fonctions en C", "{written} sur {functions}, soit {share} des octets du jeu"],
          ["Prouvées égales à l’original", "{proven}"],
          ["Pas encore écrites", "Les autres fonctions, publiées en sortie brute de décompilateur"],
          ["Carte des fonctions", "[reverse.dqmj1.wiki](map), avec une page par fonction, en anglais"],
          ["Code source", "[playdqmj1-decomp](decomp) par [FantasmaGlad](author), sous [licence MIT](license)"],
        ],
        texts: ["Compté le {day}. Le total ne comprend que les fonctions reconnues comme celles du jeu, sans celles dont l’origine reste inconnue. La [page d’avancement](progress) donne les mêmes nombres par partie du jeu et par module de la ROM."],
      },
      {
        title: "Version du jeu",
        rows: [
          ["ROM", "Européenne, code de jeu AJRP"],
          ["SHA-1", "`{sha1}`"],
          ["SHA-256", "`{sha256}`"],
        ],
        texts: ["`dqmj1-extract verify` affiche le SHA-256 de votre propre ROM, à comparer avec celui-ci. L’outil se trouve dans les [versions de playdqmj1-reverse](tools)."],
      },
      {
        title: "Méthode",
        texts: [
          "Chaque ligne vient de la lecture de la ROM. Un programme en dresse d’abord la carte : début et fin de chaque fonction, appels, mémoire utilisée. Les fonctions du kit de développement de Nintendo et des bibliothèques sont nommées et laissées telles quelles.",
          "Chaque fonction du jeu est ensuite écrite en C depuis ses instructions ARM, puis une seconde lecture compare les deux.",
          "Cette décompilation est « non-matching » : GCC n’est pas le compilateur d’origine et ne produit donc pas les mêmes octets. C’est le comportement qui doit être le même, c’est-à-dire ce qu’une fonction rend, écrit et appelle.",
          "Une fois compilé, le C prend dans la ROM la place du code d’origine. [Huit courtes scènes](scenes), de l’écran titre aux combats, sont jouées sur les deux ROM, et l’on compare les images, la mémoire et la sauvegarde à chaque point de contrôle.",
          "Un [banc d’essai](bench) exécute enfin le C et l’original sur les mêmes entrées et compare les résultats. Seule une fonction qui passe ce banc est dite prouvée.",
        ],
      },
      {
        title: "Ordre du travail",
        texts: ["Le combat passe en premier, car le [portage](port) et le [jeu en ligne](multiplayer) ont besoin de ses règles exactes. L’exploration, les menus et le reste du jeu suivront."],
      },
      {
        title: "Données d’avancement de la décompilation",
        dataset: "Nombre et taille en octets des fonctions de Dragon Quest Monsters Joker qui appartiennent au jeu, qui sont écrites en C ou qui sont prouvées égales à l’original. Compté depuis la ROM européenne et le code source public.",
        texts: ["Les nombres de cette page viennent de [progress.json](data), un fichier JSON qui donne aussi le commit décrit. Il est sous licence MIT, comme le code."],
      },
      {
        title: "Code source et contributions",
        texts: [
          "Sur [reverse.dqmj1.wiki](map), la page d’une fonction montre son adresse, son C ou sa sortie brute, et les fonctions qui l’appellent. La recherche accepte un nom ou une adresse.",
          "`make check` compile le C et applique les règles du dépôt, sans ROM. Construire une ROM demande votre propre exemplaire du jeu.",
          "Les corrections sont bienvenues sur GitHub, d’un nom faux à une fonction entière. Le [guide de contribution](guide), en anglais, donne le style et les contrôles. Chaque changement dit d’où vient son contenu, et ce qui provient d’une fuite ou du kit de développement est refusé.",
        ],
      },
    ],
  },
  multiplayer: {
    nav: "En ligne",
    title: "DQMJ1 en ligne, multijoueur pas encore jouable | PlayDQMJ1",
    description:
      "Les combats en ligne de Dragon Quest Monsters Joker, ce que la Nintendo DS proposait avant la fermeture du service, et où en est le serveur de PlayDQMJ1.",
    heading: "Multijoueur en ligne de Dragon Quest Monsters Joker",
    lead: "Aucun match en ligne n’est encore jouable avec PlayDQMJ1. Le serveur tourne, mais le client ne sait pas s’y connecter.",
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
          "Le serveur joue le match. Chaque joueur envoie ses ordres, le serveur calcule le tour avec les règles de [playdqmj1-core](core) et renvoie ce qui s’est passé. Un client ne peut pas annoncer un résultat.",
          "Un joueur reçoit ce que l’écran du jeu d’origine montrerait. Les PV, les PM et les ordres de l’adversaire restent sur le serveur.",
          "Les tirages d’un match viennent d’un seul nombre secret. Le serveur envoie son engagement SHA-256 avant le premier tour et publie le nombre plus tard. Chacun peut alors vérifier que ce nombre n’a pas changé pendant le match.",
          "Les adversaires se trouvent dans une file d’attente, ou dans un salon privé ouvert par un code. Un joueur dont la connexion tombe peut revenir dans le match.",
        ],
      },
      {
        title: "Travail restant",
        texts: ["La [décompilation](decompilation) doit d’abord prouver les règles du combat face à l’original. Il faudra ensuite au client le combat lui-même, avec sa scène et ses menus, avant de se connecter au serveur."],
      },
      {
        title: "Code source du serveur",
        texts: ["Le code du [protocole](proto) et du serveur est public, et l’[API](api) est documentée. Le serveur tire ses tables de combat d’une ROM. Avec la vôtre, le [guide](serverGuide), en anglais, suffit pour en lancer un."],
      },
    ],
  },
  port: {
    nav: "Portage",
    title: "Portage de DQMJ1 sur PC et navigateur, l’état | PlayDQMJ1",
    description:
      "Un nouveau moteur en Rust pour Dragon Quest Monsters Joker, sur Linux, Windows, macOS et navigateur. Il montre les modèles et joue la musique, sans combat.",
    heading: "Dragon Quest Monsters Joker sur PC et dans le navigateur",
    lead: "PlayDQMJ1 est un nouveau moteur qui lit votre propre ROM, sur un ordinateur ou dans un navigateur. C’est pour l’instant une visionneuse de modèles et de musique, sans combat jouable.",
    sections: [
      {
        title: "État",
        rows: [
          ["Fonctionne", "ouvrir votre ROM, voir les modèles, écouter la musique, changer les réglages."],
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
          "Le C décompilé suit le code du jeu, fonction par fonction. Le portage s’appuie sur une bibliothèque en Rust, [playdqmj1-core](core), qui écrit les mêmes règles avec sa propre structure. Un banc d’essai la compare au code d’origine.",
          "La plupart des règles du combat y sont déjà écrites. Le client attend que la [décompilation](decompilation) du combat soit prouvée pour s’en servir.",
        ],
      },
      {
        title: "Travail restant avant un premier combat",
        texts: ["Il manque au client la scène du combat, avec ses combattants, sa caméra et ses effets, et les menus qui prennent les ordres du joueur. Un combat sur un seul appareil viendra avant un match par le [réseau](multiplayer)."],
      },
      {
        title: "Navigateur ou programme installé",
        texts: ["[Ouvrez la visionneuse](viewer) dans le navigateur, ou installez le client depuis les [paquets signés](packages). Les deux demandent la ROM de votre propre exemplaire, et elle reste sur votre appareil.", "Pour signaler un défaut du moteur ou proposer un correctif, suivez son [guide de contribution](clientGuide), en anglais."],
      },
    ],
  },
  formats: {
    nav: "Formats",
    title: "Modding de DQMJ1, formats de fichiers et outils | PlayDQMJ1",
    description:
      "Modding de Dragon Quest Monsters Joker sur Nintendo DS. Ce qui se lit ou se modifie dans la ROM, ses formats de fichiers et les outils libres pour les ouvrir.",
    heading: "Formats de fichiers de Dragon Quest Monsters Joker",
    lead: "Tous les fichiers de votre propre ROM peuvent en être sortis, et les formats de cette page peuvent être lus. Les rencontres, les compétences et les événements se modifient avec les outils d’un autre fan. Ceux de PlayDQMJ1 lisent une ROM sans la modifier.",
    sections: [
      {
        title: "Modding",
        rows: [
          ["Fichiers de la ROM", "[dqmj1-extract](tools) les écrit tous dans un dossier"],
          ["Rencontres, compétences, événements", "Modifiables avec [DQMJ1 ROM Editor](romEditor), sur une ROM nord-américaine ou japonaise. L’édition des événements y est expérimentale"],
          ["Musique", "L’[éditeur de musique](music) exporte un morceau dans les formats du jeu, sans le mettre dans une ROM"],
          ["Modèles, textures", "PlayDQMJ1 les lit, mais n’a pas d’outil pour les remplacer"],
        ],
      },
      {
        title: "Formats pris en charge",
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
        texts: ["Ces formats sont lus par [playdqmj1-core](core), une bibliothèque en Rust, et chaque nom mène à son code. Les ROM européenne, nord-américaine et japonaise sont reconnues, mais la plupart des lecteurs de tables refusent la japonaise.", "Ce que sait la bibliothèque vient de la lecture de la ROM. Ses lecteurs de modèles, d’images et de sons sont essayés sur tous ceux de la version européenne, et chaque lecteur refuse une donnée abîmée au lieu de deviner. Un format absent ou mal lu peut être [proposé ou corrigé](coreGuide) (guide en anglais).", "Le code du jeu lui-même est l’objet de la [décompilation](decompilation)."],
      },
      {
        title: "Outils de PlayDQMJ1",
        rows: [
          ["dqmj1-extract", "Vérifie une ROM, écrit ses fichiers ou ses tables de combat"],
          ["dqmj1-inspect", "Liste les fichiers, les overlays et les archives d’une ROM, et compte les sections de son archive sonore"],
          ["playdqmj1-music", "Exporte un morceau en WAV, AIFF, FLAC, MP3 ou en fichiers Nintendo DS : [manuel, en anglais](cli)"],
        ],
        texts: ["Les deux premiers sont pour Linux, dans les [versions de playdqmj1-reverse](tools). Aucune ROM n’est fournie."],
        commands: COMMANDS,
      },
      {
        title: "Outils d’autres fans",
        rows: [
          ["DQMJ1 ROM Editor", "[L’éditeur d’ExcaliburZero](romEditor) permet de changer depuis une interface graphique les monstres de départ, les boss, les monstres offerts, les compétences et les cinématiques, puis d’exporter la ROM modifiée. Son guide illustré, en anglais, va d’un premier monstre de départ remplacé jusqu’aux scripts d’événements, encore expérimentaux. Pour Windows et Linux"],
          ["DQMJ1 Randomizer", "[Cet outil](randomizer), lui aussi d’ExcaliburZero, tire au hasard les monstres rencontrés et ce que rapportent les compétences. Il peut aussi retirer les dialogues, pour une partie plus rapide"],
          ["dqmj1_util", "[Une bibliothèque Python](pythonLibrary) du même auteur, qui ouvre une ROM, en change les données en quelques lignes et écrit le résultat"],
        ],
      },
    ],
  },
};
