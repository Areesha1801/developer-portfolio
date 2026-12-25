# Implementation plan: Developer portfolio

Source spec: [SPEC.md](../SPEC.md). Tasks, with their acceptance criteria and status, live in [todo.md](todo.md).

## How we work

Each task is one branch and one pull request. Claude explains and builds it, and Areesha reviews and merges. Work stops at the end of each stage until Areesha says go.

A task is finished when its own criteria are met and all of these are true:

- Lint, type check, tests and build pass.
- New behaviour has a test that fails without the change.
- The result was seen working in a browser or a real request.
- The pull request holds only that task, and its box in `todo.md` is ticked.
- Areesha has reviewed it and can explain it.

## Decisions

- One Next.js application holds the pages and the API. See [decision 1](../docs/decisions/0001-one-nextjs-application.md).
- Pages are built ahead of time from typed content files, so they never wait for GitHub.
- Repository facts load in the browser through our own API.
- Basic automated checks arrive in stage 1, so every later change is tested.
- Successful GitHub answers are kept for 1 hour by the host's network, using a `Cache-Control` header. Next.js keeps its own cache in memory by default, and on serverless hosting that is usually lost between requests. Errors are never cached.
- An unknown project address must be rejected before the page starts loading in parts. Once Next.js has started sending a page, it can no longer answer 404.

## Order

```
3 checks ── 4 design tokens ── 5 header and footer ── 6 content files
                                                          │
                     ┌────────────────────────────────────┤
                     7 introduction and projects          8 skills, experience, education
                     │
                     9 project pages ── 10 portfolio page
                     │
11 GitHub client ── 12 API routes ── 13 facts on project pages
                                          │
                              14 to 16 quality ── 17 launch ── 18 care
```

Task 8 waits for CV facts, and nothing in stage 3 waits for task 8. Task 11 needs only tasks 3 and 6.

## Risks

| Risk | Impact | Answer |
| --- | --- | --- |
| CV facts arrive late | High | Build continues; affected sections stay out until confirmed |
| Older coursework looks thin beside the job title | Medium | Lead with this portfolio and the ordering system |
| Generated code Areesha cannot explain | High | Areesha reviews every pull request and writes the learnings |
| A failing pull request gets merged | Medium | GitHub cannot block merges on a private repository on the free plan. Until the repository is public, merge only when the check is green |
| Hosting problems appear only at launch | Medium | Task 17 rehearses the production build before the first deployment |
| The first Vercel deployment is a public production site | Medium | Connect Vercel only after Areesha's separate yes |
| GitHub is slow or down | Low | Pages are complete without it |

## Needed from Areesha

| What | Needed by |
| --- | --- |
| Public email address and LinkedIn link | Task 5 (rows stay out until then) |
| A second web project, or remove that slot | Task 7c (the slot stays out until then) |
| CV PDF, jobs, dates, degree and final-year project confirmed | Task 8 |
| Role on the ordering system, solo or team, and one learning | Task 9 |
| What AI did well, what you had to fix, what you would change | Task 10 |
| Free `vercel.app` address or a custom domain, and whether the repository becomes public | Task 17 |
