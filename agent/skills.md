# Skills and rules for this framework

This file is for people and AI assistants who add tests. Read it before changing anything.
Add new skills at the bottom, one section each.

## Folder map

| Folder | What goes in it |
|---|---|
| `bdd/features/` | `.feature` files written in plain English (Given / When / Then). Sub-folders `ui/` and `api/`. |
| `bdd/step_definitions/` | One `.steps.ts` file per feature area. Each step is one line of code that calls a page or command. |
| `commands/pages/` | Page objects. One class per page. All selectors live here. |
| `commands/api/` | Functions that call an API (`cy.request`). |
| `commands/assertions/` | Reusable checks (`should`, `expect`). |
| `constants/` | Fixed values: URL paths, expected messages. |
| `fixtures/` | JSON files loaded with `cy.fixture()`. |
| `testdata/` | Test users and other data written in TypeScript. |
| `types/` | TypeScript shapes (`interface`) for data. |
| `support/` | Code that runs before every test (`e2e.ts`). |
| `scripts/` | Helper shell scripts (run one tag, clean reports). |
| `agent/` | This file and any other notes for AI assistants. |

## Rules

1. **Feature files describe behaviour, not clicks.** Write "I log in with valid credentials", not "I click the button".
2. **No selectors in step files.** Selectors live in `commands/pages/` only.
3. **No raw text in tests.** Messages and paths come from `constants/`.
4. **Every check goes through `commands/assertions/`** when it will be used more than once.
5. **One scenario tests one thing.** Scenarios must work alone, in any order.
6. **No fixed waits.** Never use `cy.wait(5000)`. Cypress retries `get` and `should` by itself.
7. **Tag every scenario:** `@ui` or `@api` on the feature, plus `@smoke` for the few most important scenarios.
8. **Do not put real passwords in the repo.** Only public demo credentials.

## Skill: add a new UI scenario

1. Add the scenario to a `.feature` file in `bdd/features/ui/`.
2. Run `npm test`. Cypress prints the missing step definitions.
3. Add selectors and methods to the right page class in `commands/pages/`.
4. Add the steps to `bdd/step_definitions/<name>.steps.ts`.
5. Put any new text or path in `constants/`.
6. Run `npm run typecheck`, then `npm test`.

## Skill: add a new API scenario

1. Add the scenario to `bdd/features/api/`.
2. Add a function that calls the endpoint in `commands/api/`.
3. Add the response shape in `types/`.
4. Add steps in `bdd/step_definitions/api.steps.ts`. Save the response with `.as("response")` and read it in later steps.

## Skill: run a subset

- Smoke only: `npm run test:smoke`
- UI only: `npm run test:ui`
- API only: `npm run test:api`
- Any tag: `./scripts/run-tag.sh @tagname`
- Watch it in a browser: `npm run test:headed`
