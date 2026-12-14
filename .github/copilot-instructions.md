# Project instructions

## Project overview

- This is a single-page Indonesian portfolio built with React and Vite.
- Source application code is in `src/`; React mounts from `src/main.jsx` and `src/App.jsx`, reusable page content is in `src/data.js`, and all styles are in `src/style.css`.
- `src/portfolio.js` contains the existing GSAP/Lenis-driven portfolio runtime, mounted by the React app.
- `index.html` provides the React mount point and loads `/src/main.jsx`.
- Static assets are in `public/assets/images/` and `public/memories/`; reference them through absolute paths such as `/assets/images/name.jpg` and `/memories/name.jpg`.
- The main dependencies are GSAP (including `ScrollTrigger`), Lenis smooth scrolling, and Vite.

## Commands

- Install dependencies with `npm install`.
- Start the local development server with `npm run dev`.
- Create a production build with `npm run build`.
- Preview the production build with `npm run preview`.
- There is no automated test runner or lint configuration in the repository; use `npm run build` as the required verification for code changes.

## Code organization and conventions

- Keep content data (education entries, skills, projects, labels, links, and technologies) in `src/data.js`.
- Keep the React bootstrap in `src/main.jsx` and the app lifecycle in `src/App.jsx`. The existing portfolio runtime in `src/portfolio.js` builds its DOM inside the React-owned `#app` mount; preserve this integration unless a task explicitly calls for converting the page itself into React components.
- Keep visual rules in `src/style.css`. Reuse existing custom properties from `:root` instead of introducing duplicate color values.
- Use the existing visual language: sky blue, ink navy, cloud white, red accents, bold editorial typography, small mono labels, and strong section numbering.
- Preserve the existing Indonesian and Indonesian-English copy tone unless the user requests localization or copy changes.
- Use ES modules and semicolons consistently with the existing JavaScript style.
- Prefer small, focused changes and do not reformat unrelated code.

## Styling and layout

- Preserve the desktop, tablet, and mobile layouts. The responsive breakpoints are primarily `900px` and `600px`.
- Use existing utility patterns such as `clamp()`, CSS Grid, `.mono`, custom properties, and the section `.section-label` structure.
- Add styles in `src/style.css` rather than inline styles or separate stylesheets.
- Maintain the visual hierarchy and alternating project layout; account for it in both markup and responsive CSS.
- When changing an animation or interaction, preserve or improve the reduced-motion behavior:
  - Honor `prefers-reduced-motion: reduce`.
  - Avoid running GSAP entry/parallax animations when reduced motion is enabled.
  - Keep Lenis smooth scrolling disabled for reduced-motion users.
  - Ensure the CSS reduced-motion media rule remains effective.

## Accessibility

- Preserve semantic HTML and accessible names for controls and navigation.
- Keep mobile menu state synchronized between `.menu-toggle` (`aria-expanded`) and `#mobile-menu` (`aria-hidden`, `aria-controls`).
- Add visible `:focus-visible` states for interactive elements.
- Mark decorative visual elements as `aria-hidden="true"` when appropriate.
- Provide meaningful `alt` text for informative images.
- Add `rel="noreferrer"` to external links that use `target="_blank"`.
- Preserve keyboard usability when editing menu, anchor, or skill interactions.

## Libraries and runtime behavior

- Register GSAP plugins with `gsap.registerPlugin(...)` before creating animations.
- Keep Lenis scroll and GSAP `ScrollTrigger` synchronized through `lenis.on("scroll", ScrollTrigger.update)`.
- Refresh `ScrollTrigger` after layout-affecting resize changes.
- Use the existing Lenis `scrollTo` behavior for in-page navigation and the existing mobile menu open/close helpers for menu state.
- Do not introduce an additional animation or scrolling library when GSAP or Lenis already provides the behavior.

## Editing content and assets

- Add or edit project entries only in the `projects` array in `src/data.js`.
- Use the project fields `number`, `name`, `description`, `technologies`, `image`, `liveUrl`, and `repoUrl`.
- Use `null` for an unavailable project URL; the existing renderer will show an editable placeholder.
- Keep image names and paths consistent; place site images in `public/assets/images/` and memories in `public/memories/`.
- Verify that every local image path and external URL used in data or markup resolves correctly.

## Validation

- After any source change, run `npm run build`.
- For layout or interaction changes, also run `npm run dev` and inspect desktop and mobile widths.
- When changing accessibility or motion behavior, verify keyboard focus, menu ARIA state, and reduced-motion behavior.
