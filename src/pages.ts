import { HOME, renderHome } from "./home.ts";
import type { Locale } from "./locales/text.ts";
import type { Progress } from "./progress.ts";
import { PROJECT, renderProject } from "./project.ts";

export type View = {
  readonly path: string;
  readonly changed: string;
  readonly digest: string;
  readonly counted: boolean;
  readonly render: (locale: Locale, progress: Progress) => string;
};

export const VIEWS: readonly View[] = [
  { ...HOME, render: renderHome },
  { ...PROJECT, render: renderProject },
];

export const dayOf = ({ changed, counted }: View, { date }: Progress): string => (counted && date > changed ? date : changed);
