# Headless Media SDK + Component Library

A small headless media SDK ecosystem built around the Pexels API. The project demonstrates strict dependency boundaries, a framework-agnostic TypeScript core, thin React/React Native adapters, independent headless UI packages, and a React web demo.

## Architecture

```text
                     apps/web
                    /        \
                   v          v
            media-react    media-ui-react
                   |
                   v
              media-core
                   |
                   v
                Pexels

media-native -> media-core
media-ui-native (independent)
```

Rules: core has no UI dependencies; wrappers adapt core; UI packages accept data/callbacks only and never import core or wrappers; the app is the integration layer.

## Run

1. Create a free Pexels API key.
2. Copy `.env.example` to `apps/web/.env` and set `VITE_PEXELS_API_KEY`.
3. `npm install`
4. `npm run dev`

## Packages

- `media-core`: typed Pexels client, auth, caching, dedupe, activity events.
- `media-react`: provider and hooks for React.
- `media-native`: thin React Native adapter with the same SDK contract.
- `media-ui-react`: headless Grid, Lightbox and Reel Swiper.
- `media-ui-native`: headless React Native component contracts.
- `apps/web`: only integration point between data and UI packages.

## AI-assisted development

AI coding tools were intentionally used. The developer supplied architecture constraints, reviewed generated code, tested behavior, and made the final integration/scoping decisions. The two skill documents in `skills/` were used as explicit instructions for the data-wiring and UI-consumption portions of the demo app.

See `senior-react-dev-task-headless-media-sdk.md` for the AI discussion record and engineering decisions.

## Scope decisions

Given the suggested 8–12 hour window, the implementation prioritizes dependency direction, typed contracts, working data flow, headless APIs, accessibility basics, and a functional demo. Advanced video lightbox behavior, sophisticated persistence, and extensive automated tests are intentionally out of scope.

## Security

The Pexels key is read from configuration and is not stored in source control. A browser app necessarily exposes a client-side API key at runtime; for production, a server-side proxy would be preferable.
