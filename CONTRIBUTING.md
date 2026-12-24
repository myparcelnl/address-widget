# Contributing

## Rules

- **Every pull request has a GitHub issue.** Search the existing issues first. When no
  issue exists, open one, and then link it in the pull request with `Fixes #123`. The issue
  is where we agree on the problem before somebody reviews a solution.
- **Create your branch from `main`.**
- **Keep your pull request small and about one subject.** That makes it easier to review.
- **The title of the pull request is a [conventional commit]**, such as
  `fix: fix the lookup of a house number suffix`. We squash a pull request into one commit.
  The release tooling reads the title to make the release and the changelog.
- **Write your commit messages as conventional commits too.** The `commitizen` package can
  help you with this.
- **Run the tests before you open the pull request.** A pull request with a failed test is
  not reviewed.
- **Report a security vulnerability in private.** Send an email to security@myparcel.nl, and do
  not open a public issue.
- **Please write in English**, so that everyone can understand it. An issue in Dutch is fine
  too.

## Set up the project

You need Node.js and pnpm. `engines` and `devEngines` in `package.json` set the versions.
Do not use Volta. Its `yarn` does not go through corepack, so the `packageManager` field
in `package.json` does not stop it.

```shell
pnpm install
```

We suggest an editor with ESLint and Prettier support. This helps you keep the code clean
and consistent.

## Run the demo

```shell
pnpm dev
```

The demo page has a field with the configuration of the widget as JSON. The widget needs a
MyParcel API key (`apiKey`) or the URL of a proxy (`apiUrl`) to look up an address. Do not
commit your key.

`pnpm preview` builds the project and serves the demo from that build. The demo of `main`
is at <https://myparcelnl.github.io/address-widget/>.

## Run the tests

```shell
pnpm run test:coverage
```

`vitest.config.ts` holds the coverage thresholds. A coverage run on your machine raises a
threshold when the coverage is higher. Commit that change too.

## Lint and build

```shell
pnpm run lint
pnpm run build
```

## Generated API client

`pnpm run api-sdk:generate` makes the files in `src/api-client/` from the OpenAPI definition
of the MyParcel Address API. `openapi-ts.config.ts` holds its settings. Do not edit these
files by hand.

## Translations

The texts of the widget are in `src/locales/`. The maintainers keep the source of these
texts in a spreadsheet. The build in CI runs `pnpm run translations:import`, which
downloads the texts and overwrites the files. A change to a file alone is therefore lost in
the release.

To change or add a text, write the key and the text for each language in your issue. When
your code needs a new key, add it to each file in `src/locales/` too.

## Using Claude

`.claude/settings.json` turns on the Claude Code plugin `external-integrations-basekit` for
MyParcel developers. Only they can read the repository that holds it. For everyone else,
Claude Code cannot load the plugin and works without it.

[conventional commit]: https://www.conventionalcommits.org/en/v1.0.0/#summary
