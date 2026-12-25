# Implementation plan: Developer portfolio

Source spec: [SPEC.md](../SPEC.md). Task status lives in [todo.md](todo.md).

## How we work

Each task is one branch and one pull request. Claude explains and builds it, and Areesha reviews and merges. Work stops at the end of each stage until Areesha says go.

## Decisions

- One Next.js application holds the pages and the API. See [decision 1](../docs/decisions/0001-one-nextjs-application.md).
- Pages are built ahead of time from typed content files, so they never wait for GitHub.
- Repository facts load in the browser through our own API.
- Basic automated checks arrive in stage 1, so every later change is tested.

## Order

Foundation, then pages, then API, then quality, then launch. Pages need the design tokens and content files. Repository facts need a project page and the API.

## Risks

| Risk | Impact | Answer |
| --- | --- | --- |
| CV facts arrive late | High | Build continues; affected sections stay out until confirmed |
| Older coursework looks thin beside the job title | Medium | Lead with this portfolio and the ordering system |
| Generated code Areesha cannot explain | High | Areesha reviews every pull request and writes the learnings |
| GitHub is slow or down | Low | Pages are complete without it |
