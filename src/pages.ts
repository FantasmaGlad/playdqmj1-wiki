import { HOME, renderHome } from "./home.ts";
import { PROJECT, renderProject } from "./project.ts";

export const VIEWS = [
  { ...HOME, render: renderHome },
  { ...PROJECT, render: renderProject },
] as const;
