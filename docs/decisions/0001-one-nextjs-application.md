# 1. One Next.js application

Status: accepted by Areesha, 25 December 2026

## Context

The portfolio needs mostly static pages, good search results, and a small backend that reads GitHub. It should cost nothing to host and show both frontend and backend work.

## Decision

Build the pages and the API as one Next.js application in TypeScript, hosted on Vercel's Hobby plan.

## Alternatives

- **Astro with a small API:** lighter pages, but shows less React and backend work.
- **React with a separate Express server:** a clearer split, but two deployments and extra work for search results.

## Consequences

- One repository, one language and one deployment.
- We must be clear about which code runs on the server and which in the browser.
- Vercel limits the Hobby plan to personal or non-commercial use. Check this again if the site ever sells services.
