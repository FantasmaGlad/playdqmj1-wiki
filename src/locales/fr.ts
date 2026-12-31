import { ABOUT_FR } from "./about/fr.ts";
import type { Locale } from "./text.ts";
import { TOPICS_FR } from "./topics/fr.ts";

export const FR: Locale = {
  lang: "fr",
  territory: "fr_FR",
  dates: "fr-FR",
  name: "Français",
  skip: "Aller au contenu",
  nav: { label: "Pages", project: "Projet" },
  home: {
    title: "PlayDQMJ1 | Dragon Quest Monsters: Joker en C et en Rust",
    description:
      "Décompilation de Dragon Quest Monsters: Joker (DQMJ1) en C, moteur en Rust pour PC et navigateur, serveur multijoueur. Aucun combat n’est encore jouable.",
    heading: "Rouvrir Dragon Quest Monsters: Joker, fonction par fonction",
    steps: [
      ["Décompiler.", "Le code du jeu DS est réécrit en C, puis comparé à l’original."],
      ["Recompiler.", "Un moteur en Rust doit reprendre ces règles, sur ordinateur et dans le navigateur. Pour l’instant, il montre les modèles et joue la musique."],
      ["Jouer ensemble.", "Un serveur au code ouvert, pour les combats en ligne, est écrit et tourne, mais le client ne s’y connecte pas. Aucun match n’est encore jouable."],
    ],
    count: "En C au {day} : {written} des {functions} fonctions du jeu.",
    decompilation: "Voir la décompilation",
    viewer: "Ouvrir la visionneuse",
    follow: "Suivre le projet sur GitHub",
  },
  progress: [
    "Marche : ouvre votre ROM, montre ses modèles, joue sa musique, réglages.",
    "Pas encore : combats, exploration, sauvegardes.",
    "Prévu : combats, jeu en solo, matchs en ligne, rediffusions.",
  ],
  missing: "Cette page n’existe pas.",
  share: { title: "PlayDQMJ1", lines: ["Dragon Quest Monsters: Joker", "Projet de fans non officiel"] },
  about: ABOUT_FR,
  topics: TOPICS_FR,
  footer: {
    label: "Plan du site",
    rights:
      "Projet de fans non officiel, sans lien avec SQUARE ENIX. Tous les droits sur Dragon Quest Monsters: Joker et sa musique appartiennent à ARMOR PROJECT, BIRD STUDIO, SQUARE ENIX et SUGIYAMA KOBO.",
    game: { title: "Jeu", play: "Ouvrir la visionneuse", leaderboards: "Classements", replays: "Rediffusions", status: "État du serveur" },
    project: {
      title: "Projet",
      about: "À propos du projet",
      source: "Code source",
      copy: "Copie de secours sur Codeberg",
      decompilation: "Décompilation",
      music: "Atelier de musique",
      packages: "Paquets",
      contribute: "Contribuer",
      report: "Signaler une faille",
    },
    languages: "Langues",
  },
};
