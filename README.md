# Developer portfolio

The personal portfolio of Areesha Asif: a Next.js and TypeScript web application with a small API that reads repository data from GitHub.

**Status:** Stage 2 of 5, pages. The header, phone menu and contact footer work, and the sections between them are still empty.

## Run it locally

You need [Node.js 24](https://nodejs.org).

```bash
npm ci        # install the exact versions in package-lock.json
npm run dev   # then open http://localhost:3000
```

Before each commit, run `npm run lint`, `npm run typecheck`, `npm test` and `npm run test:e2e`. The last one builds the site and opens it in a real browser. GitHub runs the same checks on every pull request.

The browser tests need Chromium. Download it once with `npx playwright install chromium`. To read the report of the last run, use `npx playwright show-report`.

## Documents

- [Specification](SPEC.md): what the site does and how we know it is done
- [Plan](tasks/plan.md): the stages, decisions and risks
- [Progress](tasks/todo.md): what is finished and what is next
- [Decisions](docs/decisions): why the main technical choices were made
