# Support Desk Widget (review target)

A small React 18 + TypeScript app used for the frontend code review assessment.
Read the code first. Running it is optional and is there to help you explore behaviour.

## Requirements

- Node.js 18 or later (tested with Node 26)
- npm

## Run locally

```bash
cd candidate/code-under-review
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

## Other scripts

```bash
npm run typecheck   # TypeScript check only (tsc --noEmit)
npm run build       # type check, then production build into dist/
npm run preview     # serve the production build locally
```

## What to expect when you run it

- The sign-in page renders at `/login`. Any email and password signs in, because `npm run dev` serves a local mock API.
- Mock tickets are `T-1001` and `T-1002`. Open one at http://localhost:5173/tickets/T-1001.
- The mock lives in `vite.config.ts` and is never part of the production build. The real API domain (`api.supportdesk.example.com`) does not exist, so `npm run build` output will not work against a live API. Do not try to contact any real service.
- `Modal.tsx` is part of the code but the app does not currently render it. To see it, mount it temporarily from a component of your choice.

## Notes

- Keys and tokens in the code are placeholders.
- `dist/` and `node_modules/` are generated. Do not review them.
