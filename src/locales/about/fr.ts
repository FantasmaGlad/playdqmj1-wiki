import type { About } from "./text.ts";

export const ABOUT_FR: About = {
  title: "PlayDQMJ1 | Le projet autour de Dragon Quest Monsters: Joker",
  description:
    "Ce qu’est PlayDQMJ1, ce qui marche aujourd’hui, ses sites et ses dépôts, comment vérifier une version, et à qui appartiennent les droits du jeu.",
  heading: "À propos de PlayDQMJ1",
  lead: "PlayDQMJ1 est un projet de fans non officiel qui écrit un nouveau moteur pour Dragon Quest Monsters: Joker, lit votre propre ROM et documente le code d’origine.",
  names: { game: "Dragon Quest Monsters: Joker", others: ["ドラゴンクエストモンスターズ ジョーカー", "DQMJ"] },
  identity: {
    game: ["Jeu", "Dragon Quest Monsters: Joker, en japonais ドラゴンクエストモンスターズ ジョーカー, souvent abrégé en DQMJ"],
    system: ["Console d’origine", "Nintendo DS"],
    publisher: ["Éditeur", "SQUARE ENIX"],
    runs: ["PlayDQMJ1 fonctionne sur", "Linux, Windows, macOS et dans le navigateur"],
    written: ["Écrit en", "Rust pour le moteur, C pour la décompilation, TypeScript pour les sites"],
    license: ["Licence du code", "MIT"],
  },
  state: "Où en est le projet",
  sites: {
    title: "Ce que vous pouvez faire",
    heads: ["Site", "Usage"],
    uses: {
      play: "Voir les modèles et écouter la musique du jeu depuis votre propre ROM.",
      music: "Composer avec les instruments du jeu, depuis votre propre ROM.",
      reverse: "Lire la carte de la ROM européenne : adresse, statut et appels de chaque fonction repérée, et son code quand il est publié.",
      packages: "Installer le client sur Linux, macOS ou Windows, et le garder à jour.",
      security: "Signaler une faille, ou vérifier une version avec les clés publiques.",
    },
  },
  built: {
    title: "Comment il est construit",
    texts: [
      "Le client est un seul moteur. Sur ordinateur, c’est un programme natif ; dans le navigateur, le même code s’exécute en WebAssembly, avec WebGPU ou WebGL 2.",
      "Les formats de fichiers, les règles de combat et le protocole réseau sont dans playdqmj1-core. Le client, le serveur et les outils de la ROM emploient cette bibliothèque : une règle n’est écrite qu’une fois.",
      "La décompilation part de la ROM européenne. playdqmj1-reverse dresse la carte de ses fonctions et exécute le code d’origine à côté du nouveau pour comparer leurs résultats, et playdqmj1-decomp réécrit en C celles du jeu.",
    ],
  },
  repositories: {
    title: "Dépôts",
    heads: ["Dépôt", "Contenu"],
    content: {
      "playdqmj1-client": "Le client, pour ordinateur et navigateur",
      "playdqmj1-core": "Formats, combats et protocole",
      "playdqmj1-server": "Serveur PvP et API publique",
      "playdqmj1-web": "Page de la visionneuse et portail public",
      "playdqmj1-music": "Atelier de musique",
      "playdqmj1-reverse": "Outils de la ROM, carte des fonctions, banc de comparaison",
      "playdqmj1-decomp": "La décompilation en C, en pause, et le site qui montre la carte",
      "playdqmj1-packages": "Dépôts signés APT, DNF, Zypper et pacman",
      "homebrew-playdqmj1": "Cask Homebrew, pour macOS",
      "playdqmj1-overlay": "Overlay Portage, pour Gentoo",
      "playdqmj1-security": "Signalement des failles et clés publiques",
      "playdqmj1-wiki": "Ce site",
      "playdqmj1-studio": "Atelier de création, prévu après le jeu complet, encore sans code",
    },
  },
  checks: {
    title: "Ce que vous pouvez vérifier",
    texts: [
      "Chaque version du client contient les sommes de contrôle de ses fichiers, signées par la clé de version, et une attestation qui relie chaque fichier à sa source et à la chaîne qui l’a construit.",
      "Les dépôts de paquets ont leur propre clé. Un fichier n’y entre qu’une fois sa signature, sa somme et son attestation vérifiées.",
      "Des essais envoient des données abîmées au code qui lit les ROM, les sauvegardes et les messages du réseau.",
    ],
    keys: "Clés publiques et commandes",
    packages: "Dépôts de paquets",
  },
  limits: {
    title: "Limites",
    texts: [
      "Le client est aujourd’hui une visionneuse, pas un moyen de jouer au jeu.",
      "Aucune ROM n’est fournie. Vous ouvrez celle de votre propre exemplaire, et elle reste sur votre appareil.",
      "La plupart des fonctions décompilées sont encore des brouillons de décompilateur, et aucune n’est prouvée égale à l’originale.",
    ],
  },
  rights: "Droits",
  mistake: "Signaler une erreur dans cette page",
};
