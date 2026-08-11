# Media Data Wiring Skill

When building an app with this SDK:

1. Put `MediaProvider` at the application integration boundary.
2. Use `media-react` hooks for fetching and activity tracking; never call Pexels directly from UI components.
3. Treat `media-core` as framework-agnostic. Do not import it into `media-ui-react`.
4. Keep API keys in runtime configuration/environment variables and never hard-code secrets.
5. Handle loading and error states explicitly.
6. Use the SDK activity API for `view` and `download` rather than inventing a second event system.
7. Keep business/data logic in the wrapper/core layer and presentation in UI components.
8. Prefer typed data and narrow component props.
