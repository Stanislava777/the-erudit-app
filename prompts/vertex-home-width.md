# Widen the Vertex homepage

## Goal
Let the homepage's main frame grow to about 1440px on wide desktops, instead of stopping at 1280px. Keep the existing side rails, inner padding, and centered hero.

## Inspection and implementation
- Apply the already-read `frontend-design` and `ui-ux-pro-max` guidance and the installed Next.js CSS guide.
- The width limit is scoped to `.frame` in `app/home.module.css`. Change that limit to 1440px. The search field and `/design-system` keep their existing widths.
- Treat 1440px as a maximum, not a fixed width. Smaller viewports retain their inset and responsive card layout. No data, security, or routing changes.

## Acceptance and checks
- On a wide viewport, the main frame measures approximately 1440px and is centered.
- At 1440px and 390px viewports, the layout still fits without horizontal scrolling.
- Run TypeScript and lint, then verify the widths in Chrome against the dev homepage.

## Manual test
1. Open `/` in a viewport at least 1600px wide and inspect the centered frame.
2. Resize to 1440px and 390px. Confirm the search field stays centered and the cards stack on mobile.
