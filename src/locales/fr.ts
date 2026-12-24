import { ABOUT_FR } from "./about/fr.ts";
import type { Locale } from "./text.ts";

export const FR: Locale = {
  lang: "fr",
  territory: "fr_FR",
  name: "Français",
  title: "PlayDQMJ1 | Projet de fans de Dragon Quest Monsters: Joker",
  description:
    "Visionneuse des modèles et de la musique de Dragon Quest Monsters: Joker. Aucun combat n’est encore jouable. Projet de fans non officiel.",
  lead: "Les monstres et la musique de Dragon Quest Monsters: Joker, dans votre navigateur, depuis votre propre ROM.",
  progress: [
    "Marche : ouvre votre ROM, montre ses modèles, joue sa musique, réglages.",
    "Pas encore : combats, exploration, sauvegardes.",
    "Prévu : combats, jeu en solo, matchs en ligne, rediffusions.",
  ],
  play: "Ouvrir la visionneuse",
  code: "Code source",
  missing: "Cette page n’existe pas.",
  share: { title: "PlayDQMJ1", lines: ["Dragon Quest Monsters: Joker", "Projet de fans non officiel"] },
  about: ABOUT_FR,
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
