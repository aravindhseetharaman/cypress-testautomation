# Cypress BDD framework

A practice framework: Cypress + Cucumber (Given / When / Then) + TypeScript.
UI tests run against https://the-internet.herokuapp.com and API tests against https://jsonplaceholder.typicode.com. Both are public practice sites.

## Set up (once)

```
npm install
npm run typecheck
```

## Run

```
npm test                 # everything, headless
npm run test:headed      # watch it in Chrome
npm run test:smoke       # only @smoke scenarios
```

A report is written to `reports/cucumber-report.html`.

## How a test flows

```
login.feature  ->  login.steps.ts  ->  LoginPage.ts  ->  browser
 (English)         (glue)              (selectors)
```

Read `agent/skills.md` for the folder map and the rules.

## Java vs JavaScript in one table

| | Java | JavaScript / TypeScript |
|---|---|---|
| Where it runs | On the JVM (Java Virtual Machine) | In the browser and in Node.js |
| Types | You must label every value (`String name`) | JavaScript: no labels. TypeScript: optional labels (`name: string`) |
| Compile step | Always, to bytecode | JavaScript: none. TypeScript: compiled to JavaScript |
| Classes | Everything lives in a class | Classes are optional. Plain functions are common |
| Semicolons, braces | Required | Semicolons optional, braces like Java |
| Build tool | Maven or Gradle | npm |
| Typical test tools | JUnit, Selenium, REST Assured, Pact JVM | Cypress, Playwright, Jest |
| Name | Java is not "big JavaScript". The names are a marketing accident. | |

## A one-day plan

1. **Hour 1:** variables, strings, arrays, objects (`const`, `[]`, `{}`).
2. **Hour 2:** functions and arrow functions (`() => {}`), `if`, `forEach`.
3. **Hour 3:** read the three `.feature` files, then `login.steps.ts`. Change a message and watch a test fail.
4. **Hour 4:** read `LoginPage.ts` and `SecurePage.ts`. Add a "logout" method.
5. **Hour 5:** add a new scenario to `login.feature` and make it pass.
6. **Hour 6:** read `postsApi.ts` and add a scenario for post number 2.

A day gets you reading and changing this framework. It does not get you writing a framework from nothing. That takes weeks of practice.
# cypress-testautomation

updated the readme.md by someone....

added tests for api tests...
dddd


