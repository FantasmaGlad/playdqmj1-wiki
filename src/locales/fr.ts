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
    title: "Projet fan Dragon Quest Monsters Joker (DQMJ1) | PlayDQMJ1",
    description:
      "Projet de fans sur Dragon Quest Monsters Joker (DQMJ1, Nintendo DS) : décompilation en C, visionneuse pour PC et navigateur. Aucun combat n’est encore jouable.",
    heading: "Dragon Quest Monsters Joker, reconstruit fonction par fonction",
    lead: "PlayDQMJ1 est un projet de fans non officiel autour de Dragon Quest Monsters Joker (DQMJ1), le jeu Nintendo DS sorti au Japon en 2006 où l’on recrute des monstres pour les synthétiser. Le but est d’y jouer sur PC et dans le navigateur, en solo comme en ligne. Aucun combat n’est encore jouable.",
    parts: [
      ["Le jeu en C", "Le programme de la DS est réécrit en C à partir de son code machine. Le module de combat est écrit en entier. Les dégâts et les effets des compétences sont presque tous prouvés égaux à l’original, le reste du combat pas encore. L’exploration et les menus viendront ensuite."],
      ["Le moteur", "Un nouveau programme en Rust lit votre propre ROM, sur PC et dans le navigateur. Il montre les modèles et joue la musique."],
      ["Le jeu en ligne", "Le serveur de matchs tourne, mais la visionneuse ne sait pas s’y connecter."],
    ],
    video: "Vidéo de la visionneuse de PlayDQMJ1, 14 secondes sans son. Le gluant bleu du jeu tourne sur fond noir, avec le panneau de mesures F3 à gauche. Le menu des réglages s’ouvre, puis se ferme.",
    count: "Au {day}, {written} des {functions} fonctions du jeu sont écrites en C, soit {share} de son code.",
    decompilation: "Voir la décompilation",
    viewer: "Ouvrir la visionneuse",
    code: "Code source",
  },
  progress: [
    "Fonctionne : ouvrir votre ROM, voir les modèles, écouter la musique, changer les réglages.",
    "Pas encore : combats, exploration, sauvegardes.",
    "Prévu : combats, jeu en solo, matchs en ligne, rediffusions.",
  ],
  missing: "Cette page n’existe pas.",
  share: { title: "PlayDQMJ1", lines: ["Dragon Quest Monsters Joker", "Projet de fans non officiel"] },
  about: ABOUT_FR,
  topics: TOPICS_FR,
  footer: {
    label: "Plan du site",
    rights:
      "Projet de fans non officiel, sans lien avec SQUARE ENIX. Tous les droits sur Dragon Quest Monsters Joker et sa musique appartiennent à ARMOR PROJECT, BIRD STUDIO, SQUARE ENIX et SUGIYAMA KOBO.",
    game: { title: "Jeu", play: "Ouvrir la visionneuse", leaderboards: "Classements", replays: "Rediffusions", status: "État du serveur" },
    project: {
      title: "Projet",
      about: "À propos du projet",
      source: "Code source",
      copy: "Copie de secours sur Codeberg",
      decompilation: "Décompilation",
      music: "Éditeur de musique",
      packages: "Paquets",
      contribute: "Contribuer",
      report: "Signaler une faille",
    },
    languages: "Langues",
  },
};
