# Developer portfolio

The personal portfolio of Areesha Asif: a Next.js and TypeScript web application with a small API that reads repository data from GitHub.

**Status:** Stage 1 of 5, foundation. The app runs, but the pages are not built yet.

## Run it locally

You need [Node.js 24](https://nodejs.org).

```bash
npm ci        # install the exact versions in package-lock.json
npm run dev   # then open http://localhost:3000
```

Before each commit, run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`. GitHub runs the same four checks on every pull request.

## Documents

- [Specification](SPEC.md): what the site does and how we know it is done
- [Plan](tasks/plan.md): the stages, decisions and risks
- [Progress](tasks/todo.md): what is finished and what is next
- [Decisions](docs/decisions): why the main technical choices were made
