import type { About } from "./text.ts";

export const ABOUT_FR: About = {
  title: "PlayDQMJ1 | Le projet autour de Dragon Quest Monsters Joker",
  description:
    "Ce qu’est PlayDQMJ1 et ce qui fonctionne, qui l’écrit, ses sites et ses dépôts, comment vérifier une version, et à qui appartiennent les droits du jeu.",
  heading: "À propos de PlayDQMJ1",
  lead: "PlayDQMJ1 est un projet de fans non officiel. Il décompile en C Dragon Quest Monsters Joker (DQMJ1), sorti sur Nintendo DS au Japon en 2006, et lui construit un nouveau moteur en Rust. Ce moteur tourne sur PC et dans le navigateur. Pour l’instant, c’est une visionneuse de modèles et de musique.",
  names: { game: "Dragon Quest Monsters Joker", others: ["ドラゴンクエストモンスターズ ジョーカー", "DQMJ", "DQMJ1"] },
  identity: {
    game: ["Jeu", "Dragon Quest Monsters Joker, en japonais ドラゴンクエストモンスターズ ジョーカー, souvent abrégé en DQMJ ou DQMJ1"],
    system: ["Console d’origine", "Nintendo DS"],
    publisher: ["Éditeur", "SQUARE ENIX"],
    kind: ["Type de programme", "Visionneuse pour les modèles et la musique du jeu"],
    runs: ["PlayDQMJ1 fonctionne sur", "Linux, Windows, macOS et dans le navigateur"],
    written: ["Écrit en", "Rust pour le moteur, C pour la décompilation, TypeScript pour les sites"],
    author: ["Auteur", "FantasmaGlad"],
    license: ["Licence du code", "MIT"],
  },
  cover: "Jaquette du boîtier Nintendo DS de Dragon Quest Monsters Joker. Le héros aux cheveux blancs se tient parmi des monstres du jeu, au-dessus d’un gluant vert.",
  state: "État du projet",
  sites: {
    title: "Sites",
    heads: ["Site", "Usage"],
    uses: {
      play: "Voir les modèles et écouter la musique du jeu depuis votre propre ROM.",
      music: "Composer avec les instruments du jeu, depuis votre propre ROM.",
      reverse: "Parcourir la carte de la ROM européenne, où chaque fonction repérée a son adresse, son état, ses appels et, quand il est publié, son code.",
      packages: "Installer le client sur Linux, macOS ou Windows, et le garder à jour.",
      security: "Signaler une faille, ou vérifier une version avec les clés publiques.",
    },
  },
  repositories: {
    title: "Dépôts",
    heads: ["Dépôt", "Contenu"],
    content: {
      "playdqmj1-client": "Le client, pour ordinateur et navigateur",
      "playdqmj1-core": "Formats, combats et protocole",
      "playdqmj1-server": "Serveur PvP et API publique",
      "playdqmj1-web": "Page de la visionneuse et portail public",
      "playdqmj1-music": "Éditeur de musique",
      "playdqmj1-reverse": "Outils de la ROM, carte des fonctions, banc de comparaison",
      "playdqmj1-decomp": "Le jeu en C, et le site qui en montre l’avancement",
      "playdqmj1-packages": "Dépôts signés APT, DNF, Zypper et pacman",
      "homebrew-playdqmj1": "Cask Homebrew, pour macOS",
      "playdqmj1-overlay": "Overlay Portage, pour Gentoo",
      "playdqmj1-security": "Signalement des failles et clés publiques",
      "playdqmj1-wiki": "Ce site",
      "playdqmj1-studio": "Atelier de création, prévu après le jeu complet, encore sans code",
    },
  },
  checks: {
    title: "Vérification des versions",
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
      "Le client est une visionneuse de modèles et de musique. Aucun combat n’est encore jouable.",
      "Aucune ROM n’est fournie. Vous ouvrez celle de votre propre exemplaire, et elle reste sur votre appareil.",
      "Au {day}, {written} des {functions} fonctions du jeu sont écrites en C, dont {proven} prouvées égales à l’original. Les autres sont une sortie brute de décompilateur, qui peut être fausse.",
    ],
  },
  rights: "Droits",
  mistake: "Signaler une erreur dans cette page",
};
