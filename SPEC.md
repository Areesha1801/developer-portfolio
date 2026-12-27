# Spec: Developer portfolio, V1

Approved 25 December 2026. Change this file first when a decision changes.

## Objective

A recruiter can see who Areesha is, what they built and how to reach them within a minute, on any device. The project also shows that Areesha can build, test, deploy and maintain a complete web application with AI assistance.

The [approved design](https://claude.ai/artifact/BC6exHaXJXyEs6ST2eNKZy) is the visual source of truth, with one exception: the large name stops growing at 135 px instead of 168 px, so that zooming in can still double its size (WCAG 2.2, 1.4.4).

## Success criteria

| Part | Done when |
| --- | --- |
| Home page | Introduction, projects, skills, experience, education and contact match the design at 390, 834 and 1440 px |
| Project pages | Each has its own address and shows facts, a visual, problem, solution, implementation, technologies and learnings |
| Links | Repository and demo links appear only when they exist, and each opens the right page |
| CV | The button downloads the current PDF |
| Contact | Email opens a mail app; LinkedIn and GitHub open the profiles |
| GitHub facts | Project pages show repository languages; if GitHub fails, the page stays complete and shows a short message |
| Accessibility | Everything works by keyboard, and automated checks find no WCAG 2.2 AA violations |
| Performance | Largest Contentful Paint is 2.5 s or less on a mobile test, and Lighthouse performance is 90 or more |
| Search and sharing | Every page has a title, description and sharing image; the site has a sitemap |
| Honesty | The published site has no bracketed placeholder or unconfirmed claim; a test rejects placeholders |

The produce ordering system and this portfolio get project pages first. Other projects start as cards.

## Tech stack

Next.js 16 (App Router), React 19, TypeScript 6.0, Tailwind CSS 4, Zod, Vitest, Playwright, GitHub Actions, Vercel Hobby. Exact versions are pinned in `package-lock.json`.

## API

| Request | Answer |
| --- | --- |
| `GET /api/projects/[slug]/repository` | 200 with the languages of the project's repositories |
| Same, unknown project | 404 with an error code |
| Same, GitHub slow, down, rate limited or returning bad data | 502 with an error code |
| `GET /api/health` | 200 when the site is running |

Errors have one shape: `{ "error": { "code": "...", "message": "..." } }`. Only repositories listed in the content files can be requested. Requests to GitHub stop after 3 seconds, and answers are cached for 1 hour. The GitHub token stays on the server.

## Commands

Available from task 2, except `test`, which arrives with task 3a, and `test:e2e`, which arrives with task 3b.

```
npm run dev         run the site locally
npm run lint        find code problems
npm run typecheck   check types
npm test            unit, component and API tests
npm run test:e2e    browser and accessibility tests
npm run build       make the production version
```

## Project structure

```
src/app/          pages and API routes
src/components/   components, named as in the design
src/content/      profile, experience, skills and one file per project
src/lib/          GitHub client and content checks
public/           CV and images
tests/e2e/        browser tests
docs/             architecture and decision records
tasks/            plan and progress tracker
```

## Code style

Small functions with explicit return types, and component names taken from the design.

```ts
export function findProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
```

## Testing strategy

- Logic and API routes are written test first with Vitest, using fake GitHub answers for success, timeout, rate limit, outage and bad data.
- Playwright covers the main visitor journey, the phone menu, the CV download and accessibility.
- Every check runs on every pull request.

## Boundaries

- **Always:** work on a branch, run the checks before a commit, explain each decision.
- **Ask first:** new dependencies, design changes, architecture changes, anything paid, production deployment.
- **Never:** commit secrets, invent facts about Areesha, skip a failing test.

## Out of scope for V1

Contact form (needs an email service and spam protection), blog, dark mode, content editor, database, sign-in, analytics and a second language.

## Open questions

- CV PDF, public email address and LinkedIn link
- Confirmation of the COMSATS degree and that Make to Live was the final-year project
- Role on the produce ordering system, solo or team
- A second web project, or remove that slot
- Free `vercel.app` address or a custom domain
