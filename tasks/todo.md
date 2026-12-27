# Progress

Tick a task only after its check has passed and the [shared rules](plan.md#how-we-work) are met. Sizes: S is 1 to 2 files, M is 3 to 5 files.

## Stage 1: Foundation

- [x] **1. Repository, spec and tracker**
- [x] **2. Next.js, TypeScript and linting**
- [x] **3a. Checks on every pull request** (M, after 2)
  - A GitHub Actions workflow runs lint, type check, unit tests and build on Node.js 24
  - `npm test` runs one real Vitest test
  - Check: a pull request with a deliberate type error turns red, then green when fixed
  - Files: `.github/workflows/ci.yml`, `vitest.config.mts`, `package.json`, one test
- [x] **3b. Browser tests** (S, after 3a)
  - `npm run test:e2e` opens the built home page in Chromium and finds the heading
  - The same test runs in the workflow, and a failed run keeps its report
  - Check: renaming the heading makes the test fail
  - Files: `playwright.config.ts`, `tests/e2e/home.spec.ts`, `ci.yml`
- [x] **4. Design tokens and fonts** (S, after 3b)
  - Colours, type sizes, spacing, corners and motion from the Foundations board exist as named Tailwind tokens
  - Schibsted Grotesk and IBM Plex Mono are served from our own site, not from Google
  - Links and buttons show the design's focus ring, and Reduce Motion stops all movement
  - Check: compared with the Foundations board at 390, 834 and 1440 px
  - Files: `src/app/globals.css`, `src/app/layout.tsx`
- [x] **Checkpoint:** all checks are green, and Areesha approves stage 1

## Stage 2: Pages

- [x] **5. Header, phone menu and contact footer** (M, after 4)
  - Header links go to Projects, Skills, Experience, About and Contact
  - Up to 680 px, Menu opens the list, reports its state to screen readers, and closes on a choice or Escape
  - The footer shows only contact details that exist
  - Check: browser test at 390 and 1440 px, including keyboard use
  - Files: `SiteHeader.tsx`, `ContactFooter.tsx`, `src/content/profile.ts`, one browser test
- [x] **6. Content files and their rules** (M, after 5)
  - Zod describes a profile and a project, and the ordering system is the first project file
  - Tests reject a bracketed placeholder, a bad link, a repeated address and an image without alt text
  - Check: a deliberate placeholder fails `npm test`
  - Files: `src/content/schema.ts`, `src/content/projects/`, `src/content/profile.ts`, tests
- [x] **7a. Introduction and project list** (S, after 6)
  - Name, introduction and both buttons match the design; Download CV stays out until the PDF exists
  - Each row of the project list jumps to its card
  - Check: compared with the design at 390, 834 and 1440 px
  - Files: `Introduction.tsx`, `ProjectIndex.tsx`, `page.tsx`
- [ ] **7b. Featured project with the two phones** (M, after 7a)
  - The ordering system appears first, with chips, both repository links and the order moving between phones
  - The movement runs 3 times, and not at all with Reduce Motion on
  - Screen readers hear one short description instead of every label in the drawing
  - Check: browser test with Reduce Motion on, and a comparison with the design
  - Files: `ProjectFeature.tsx`, `OrderFlow.tsx`, `page.tsx`, one browser test
- [ ] **7c. Other project cards** (M, after 7b)
  - This portfolio, the neural network, Make to Live and the GPA calculator show as cards
  - A link that does not exist is left out, not disabled
  - Check: component test for missing links, and a comparison with the design at three widths
  - Files: `ProjectCard.tsx`, project content files, `page.tsx`, one test
- [ ] **Checkpoint:** Areesha reviews the home page on a phone and a computer
- [ ] **8. Skills, experience, about and education** (M, after 6 and the CV)
  - Skills have no ratings, and jobs are listed newest first
  - Every fact comes from the CV or from Areesha
  - Download CV downloads the PDF, which holds no home address
  - Check: Areesha proofreads the facts; browser test for the download
  - Files: `SkillRow.tsx`, `TimelineItem.tsx`, content files, `page.tsx`, `public/`
- [ ] **9. Project page for the ordering system** (M, after 7b)
  - `/projects/[slug]` shows facts, visual, problem, solution, implementation, technologies, learnings and next project
  - An unknown address answers with a real 404 and a way back to the projects
  - Check: browser test for the page and for the 404 status
  - Files: `src/app/projects/[slug]/page.tsx`, `CaseStudy.tsx`, `not-found.tsx`, content file, one browser test
- [ ] **10. This portfolio's project page** (S, after 9 and 7c)
  - It says which decisions were Areesha's, what AI did and how each step was checked
  - Every technology and result named is really in this repository
  - Check: Areesha writes the learnings
  - Files: one content file, one image
- [ ] **Checkpoint:** a visitor can go from home to a project and back by keyboard, and Areesha approves stage 2

## Stage 3: API

- [ ] **11. GitHub client** (S, after 3a and 6)
  - It returns a repository's languages, or a clear failure, and never throws
  - It stops after 3 seconds and checks the shape of GitHub's answer
  - Check: tests written first for success, timeout, rate limit, outage and bad data
  - Files: `src/lib/github.ts`, `src/lib/github.test.ts`
- [ ] **12. Repository and health routes** (M, after 11)
  - Answers and errors match the API table in the spec, and only listed repositories can be requested
  - A 200 is cached for 1 hour, and errors are not cached
  - The health route runs on each request instead of being saved at build time
  - Check: API tests, then a real request to the built app
  - Files: two `route.ts` files, their tests, `.env.example`
- [ ] **13. Repository facts on project pages** (M, after 9 and 12)
  - Languages appear without moving the rest of the page
  - If GitHub fails, a short message appears and the page stays complete
  - Check: browser test with GitHub switched off
  - Files: `RepositoryFacts.tsx`, `CaseStudy.tsx`, tests
- [ ] **Checkpoint:** the token never appears in the browser files, and Areesha approves stage 3

## Stage 4: Quality

- [ ] **14. Accessibility** (S, after 13)
  - The "Skip to content" link, added early after the task 5 review, works on every page
  - Automated scans of every page find no WCAG 2.2 AA violations, with the phone menu open and closed
  - Adds one development package, `@axe-core/playwright`
  - Check: the scan in the workflow, and a keyboard pass by Areesha
- [ ] **15a. Search and sharing** (M, after 10)
  - Every page has its own title, description and sharing image, and the site has a sitemap
  - Check: browser test reads them from the built pages
- [ ] **15b. Performance** (S, after 15a)
  - On a mobile test, Lighthouse performance is 90 or more and Largest Contentful Paint is 2.5 s or less
  - Check: the Lighthouse report is linked in the pull request
- [ ] **16a. Security** (S, after 13)
  - Security headers are set, no secret is in the history, and the dependency audit has no high finding left unexplained
  - Check: a real request shows the headers; audit result in the pull request
- [ ] **16b. Code review** (S, after 14, 15b and 16a)
  - The whole codebase is reviewed for correctness, clarity, structure, security and speed
  - Check: a written review, with every serious finding fixed
- [ ] **Checkpoint:** Areesha approves stage 4

## Stage 5: Launch and care

- [ ] **17a. Launch rehearsal** (S, after 16b)
  - The production build passes the main journey, with the settings the live site will use
  - A short launch list covers settings, the address, how to undo a release, and private details in linked repositories
  - Check: Areesha reads the list and gives a separate yes to production
- [ ] **17b. Production** (S, after 17a and that yes)
  - The live address passes the main journey and answers on `/api/health`
  - A release is undone once for practice, then restored
  - If the repository becomes public, GitHub blocks merges while a check is red
  - Check: main journey on the live address
- [ ] **18. Documentation and monitoring** (M, after 17b)
  - The README lets a stranger run the site, and a short architecture page explains how the parts connect
  - An automatic check of the live site tells Areesha when it is down
  - Check: a test failure reaches Areesha
- [ ] **Checkpoint:** V1 is live
