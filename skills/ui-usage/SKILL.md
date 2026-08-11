# Media UI Usage Skill

When consuming `media-ui-react`:

1. Components are headless: the consumer owns visual styling/markup decisions.
2. Pass media data and callbacks through props; never make Pexels/API calls from UI components.
3. Use `MediaGrid` for collections and supply a `renderItem` function.
4. Use `MediaLightbox` for focused previews and preserve Escape-to-close behavior.
5. Use `MediaReelSwiper` for vertical/reel-style media presentation and report active-item changes through callbacks.
6. Keep accessibility labels meaningful and preserve keyboard interaction on web.
7. Do not import `media-core` or `media-react` from this component layer.
8. Keep UI components reusable: avoid app-specific API names, URLs, or global state.
