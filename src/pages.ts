import { HOME, renderHome } from "./home.ts";
import type { Locale } from "./locales/text.ts";
import type { Progress } from "./progress.ts";
import { PROJECT, renderProject } from "./project.ts";
import { renderTopic, TOPICS } from "./topics.ts";

export type View = {
  readonly path: string;
  readonly changed: string;
  readonly digest: string;
  readonly counted: boolean;
  readonly render: (locale: Locale, progress: Progress) => string;
};

export const VIEWS: readonly View[] = [
  { ...HOME, render: renderHome },
  ...TOPICS.map((topic) => ({ ...topic, render: renderTopic(topic) })),
  { ...PROJECT, render: renderProject },
];

export const dayOf = ({ changed, counted }: View, { date }: Progress): string => (counted && date > changed ? date : changed);
