# Working on Chorale

The shared component library and theme for Sacred Music Fellowship apps. These rules are for people and Claude alike.

## Working rules

- **The repo is public.** No Asana links or ids (refer to a task by its Task ID, such as `ENG-306`), no people's names, no secrets, and fake data only in stories, tests and screenshots
- Never commit to `main`. Branch as `type/short-description` and open a PR
- **Only a person merges a PR.** Claude opens it and keeps it green, and never merges it, including by pushing one PR's branch into another's
- Commit messages start with `feat:`, `fix:`, `chore:`, `refactor:` or `docs:`, and end with the Task ID in brackets. Dependabot's PRs don't need a Task ID, an Asana task or the PR template
- A new dependency needs approval first
- **Show a short plan and wait for an OK** before starting. Only typos and wording fixes can skip it. A change to a theme value or a component's options always needs an OK, even when it's one line
- **Stay in scope.** Don't make changes the task didn't ask for. If something else needs fixing, say so and suggest a follow-up task
- **A code review lists every finding**, minor and existing ones included, each with its severity
- Every piece of work has a task in the SMF Engineering project in Asana. Follow [SingJam's Asana rules](https://github.com/SacredMusicFellowship/singjam-connect/blob/main/docs/ASANA.md). Chorale tasks use Phase `Engineering: Architecture` and Type `Task` (or `Bug`), with App Module left blank. A task moves to Done only after its work reaches `main`, not when a stacked PR merges into the branch below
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

## Merging

A person does every merge of a PR, stacked or not.

- **A PR into `main`** is merged with "Squash and merge", never "Rebase and merge"
- After a merge into `main`, the hosted Storybook updates once the checks pass there. If the page doesn't change, look at the Storybook run in GitHub Actions

**Stacked PRs** (a PR based on another PR's branch) are merged from the top down:
1. Merge each PR into the branch below it with "Create a merge commit". If the PR page shows GitHub's stack map, don't use its merge button, because it also merges every PR below, `main` included. Run `git merge --no-ff` of each branch into the one below and push instead
2. Copy the screenshots and any `Parity exception` lines from the merged PRs into the bottom PR's description. The parity check reads only that one
3. Squash the bottom PR into `main`

**If the bottom PR was squashed first**, the next PR conflicts, because git no longer sees that they share the same work. Claude can do this fix, since it only changes the PR's own branch:
1. Merge the bottom branch's last commit into the next PR's branch, if it isn't there yet
2. Check that `git diff <bottom branch's last commit> <squash commit>` prints nothing. If it prints something, stop and resolve the conflicts by hand
3. Run `git merge -s ours <squash commit>`, which keeps the next PR's version of every file
4. Merge `main` as usual, to pick up anything newer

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

## Punctuation in text people see

For components, stories and docs pages. These are SingJam's rules, and the full version with more examples is under "Punctuation in UI text" in [SingJam's CLAUDE.md](https://github.com/SacredMusicFellowship/singjam-connect/blob/main/CLAUDE.md). If the two differ, follow SingJam's.

- **Middle dot ` · `** (spaced) separates facts on one line: `3 songs · 2 jams`
- **Em dash ` — `** (spaced) is for a break inside a sentence, or a name with a subtitle. A lone `—` marks an empty table cell
- **En dash `–`** is for ranges: no spaces between numbers or letters (`3–20 characters`, `A–Z`), spaced between times (`7:00 PM – 9:00 PM`)
- **Hyphen `-`** is only for inside words and codes, never a separator
- **Curly double quotes `“ ”`** go around quoted titles or words. Apostrophes stay straight: `you'll`
- **No typed bullets `•`.** Use list markup or rows. `••••` is only for a password placeholder
