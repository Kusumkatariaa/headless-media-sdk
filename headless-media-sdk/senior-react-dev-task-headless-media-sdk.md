# Senior React Developer Task — AI Discussion Record

## Goal
Build a Pexels-based headless media SDK ecosystem with strict package boundaries and a React web demo.

## Architecture discussion
The key decision was to separate the system into `media-core`, platform wrappers, independent UI packages, and the integration app. The dependency direction is `app -> wrappers -> core` and separately `app -> components`.

## AI-assisted workflow
AI was used for scaffolding, implementation suggestions, type definitions, React hook patterns, documentation drafting, and review prompts. The developer supplied the architecture constraints, reviewed generated code, tested the integration, and made scope decisions.

## Skill-driven app build
Two explicit skills were created:
- `skills/data-wiring/SKILL.md`: provider, hooks, auth, events, error handling, dependency rules.
- `skills/ui-usage/SKILL.md`: headless component consumption, render props, accessibility, styling ownership, dependency rules.

These skills were intended to steer an AI coding assistant while building the web app so the app would consume the SDK and components without bypassing the architecture.

## Example prompts used

### Architecture
"Design a monorepo where media-core is framework-agnostic TypeScript; media-react and media-native are thin adapters; media-ui-react and media-ui-native never import core or wrappers; the app is the only integration layer."

### Data wiring
"Implement the React demo using MediaProvider and media-react hooks. Do not call Pexels from UI components. Keep API/data concerns in the SDK layer."

### UI consumption
"Build the search results using the headless MediaGrid, with renderItem supplied by the app. Keep styling in the app and preserve accessible labels and Escape-to-close behavior in the lightbox."

## Human review
Generated code was reviewed for dependency direction, TypeScript contracts, runtime configuration, loading/error handling, and whether UI components remained independent of the SDK.
