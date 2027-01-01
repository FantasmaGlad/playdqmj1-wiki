# Contributing

The rules are those of PlayDQMJ1: [FantasmaGlad/playdqmj1-client, CONTRIBUTING.md](https://github.com/FantasmaGlad/playdqmj1-client/blob/main/docs/CONTRIBUTING.md). Contributions are accepted under the [MIT license](../LICENSE). Vulnerabilities: [SECURITY.md](SECURITY.md).

The checks a pull request must pass here:

```bash
scripts/check-keys.sh
pnpm install --frozen-lockfile
pnpm run typecheck
pnpm run test
pnpm run build
```

The tests measure the pages in Chrome: `google-chrome`, or the program that the variable `CHROME` names.

`pnpm run build` takes the number of functions in C from `tests/progress.json`, a sample. The published site is built every day by `node src/build.ts`, which reads that number from [reverse.dqmj1.wiki/progress.json](https://reverse.dqmj1.wiki/progress.json). When it cannot, or when fewer functions are proven than the text of the pages says, the build fails and the published site stays as it is.

`src/styles/` has a sheet for each role: the elements, the frame of a page, its content, and what belongs to one page or to one language. A page carries in itself the sheets of its kind and no other, and a test refuses a selector that reaches no page.

A page says the same thing in every language: a change of one carries the others. Apart from the cover art of the readme, of the page of the project and of the share images, the icon that a browser shows beside the title of a page, and the video of the viewer on the home page with its still picture, no text, image or sound of the game enters this repository.

`pnpm run share` draws the images of `public/share/`, which a link to a page shows, from the texts of `src/locales/`. The files of `scripts/share/` are the same in each repository that has a site. Its font, under its own [license](../scripts/share/OFL.txt), holds the letters in use: `subset.py` adds one.
