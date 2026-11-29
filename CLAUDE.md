# sorry-not-sorry

Static single-page app. Vanilla HTML/CSS/JS, no build step, no dependencies.

## Structure
- `index.html` — entry point
- `style.css` — all styles, dark-mode-first with CSS custom properties
- `app.js` — UI logic, event handlers, animations
- `analyzer.js` — text analysis engine, highlight builder
- `patterns.js` — pattern dictionary and example texts

## Patterns
Phrases are matched case-insensitively, longest first to avoid partial overlaps.
Each pattern has: phrase, decoded translation, category.
Categories: deflector, passive, minimizer, future, nonapology, vague.

## Testing
Open index.html and click example buttons. Verify highlights appear in both panels.
