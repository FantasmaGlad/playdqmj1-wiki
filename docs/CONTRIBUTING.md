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

A page says the same thing in every language: a change of one carries the others. Apart from the cover art of the readme, no text, image or sound of the game enters this repository.
