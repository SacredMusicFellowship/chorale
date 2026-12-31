# Working on Chorale

The shared component library and theme for Sacred Music Fellowship apps. These rules are for people and Claude alike.

## Working rules

- **The repo is public.** No Asana links or ids (refer to a task by its Task ID, such as `ENG-306`), no people's names, no secrets, and fake data only in stories, tests and screenshots
- Never commit to `main`. Branch as `type/short-description` and open a PR. A person merges it
- Commit messages start with `feat:`, `fix:`, `chore:`, `refactor:` or `docs:`, and end with the Task ID in brackets
- A new dependency needs approval first
- **The Security check** (`scripts/check-security.mjs`) fails when a file, a commit or the PR's text contains something internal. Deleting it in a later commit isn't enough, because the history is public too: rewrite the commit. When something else turns up that shouldn't be public, add it to `RULES`

## Pull requests

Fill in every section of the PR template, and keep the description current when the PR changes.

**Before and after screenshots are required for every page and component the PR adds or changes**, not just the main one:
- Give each its own heading. Show a component on web and native, in every variant that changed
- For something new, write "New" under Before. For something removed, write "Removed" under After
- When the layout changes with width, add a pair at phone width (375px)
- A shared change, such as a theme value, needs a pair for each page and component that looks different because of it
- When nothing visible changed, write "No visible change" and why
- Retake them when a later commit changes how something looks
- Put images on the `pr-assets` branch under `<branch name>/`, and link to them by commit so they never change. Never add them to the PR's own branch, and never merge or delete `pr-assets`

## Components

Each component has its own folder, `packages/ui/src/components/<Name>/`:

| File | What it holds |
|---|---|
| `<Name>.tsx` | The web version |
| `<Name>.native.tsx` | The native version |
| `<Name>.schema.ts` | A Zod schema for the options. The source of truth |
| `<Name>.types.ts` | `<Name>Props`, inferred from the schema. Never written by hand |
| `<Name>.stories.tsx` | A `Web` and a `Native` story |
| `<Name>.test.tsx`, `<Name>.native.test.tsx` | Tests for each version |
| `<Name>.css` | Optional, only for styles that don't fit as Tailwind classes |

Export it from both `packages/ui/src/index.ts` and `packages/ui/src/index.native.ts`, as `./components/<Name>/<Name>`.

One component imports another without the `.native` part (`../Icon/Icon`). Apps, Storybook and the type check each pick the right version.

CI checks the files, the shared options, both stories and both exports. It also checks every Storybook page for accessibility problems.

## Web and native stay in step

- **A change to one version updates the other in the same PR.** CI fails otherwise
- Both versions take the same options, imported from `<Name>.types.ts`
- The options (`.schema.ts`, `.types.ts`), tests, stories and plain `.ts` helpers belong to both versions, so changing only those is fine
- When a change truly applies to one side only, add a line to the PR description: `Parity exception (Button): hover style only exists on web`
- CI can't tell whether the two look alike. Compare them in Storybook when reviewing

## Theme

- `packages/theme/src/theme.data.json` is the only place theme values live. `theme.schema.ts` checks it
- It holds what SingJam uses today, for review. No app imports it yet
- `docs/theming/usage/usage.data.json` records how often SingJam used each value on the day it was counted. Update it only from a new count
- A test compares the theme with Tailwind's defaults, which is what SingJam uses today. When a change is agreed, add its name to `AGREED_CHANGES` in `theme.test.ts`

## Styling

- Tailwind classes, with NativeWind on native. No other UI library
- Set text sizes explicitly. React Native's default text is smaller than the web's, so the two versions drift without it
- Components hold no app logic: no data fetching, no Supabase, no Next.js or Expo Router
