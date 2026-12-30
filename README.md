# Chorale

The shared component library and theme for Sacred Music Fellowship apps, on web and native.

| Package | What it holds |
|---|---|
| `@sacredmusicfellowship/ui` | Components. Web and native apps import the same name, and each gets its own version |
| `@sacredmusicfellowship/theme` | Colors, fonts, corners and spacing |

Neither package has been published yet.

## Getting started

Needs Node 22.13 or newer.

```bash
nvm use
npm install
npm run storybook
```

Storybook opens at http://localhost:6006 and shows the web and native version of every component. Native ones are drawn with React Native for Web, so check the final look on a phone too.

## Checks

| Command | What it does |
|---|---|
| `npm run typecheck` | Checks types |
| `npm test` | Tests the theme and the theming pages |
| `npm run build-storybook` | Builds the hosted component page |
| `npm run check:parity` | Checks every component has matching web and native versions |
| `npm run check:security` | Checks nothing internal is about to be published |
| `npm run test:scripts` | Tests the parity check |

See [CLAUDE.md](CLAUDE.md) for the rules on adding and changing components.
