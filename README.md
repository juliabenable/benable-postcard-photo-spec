# Benable — Postcard photo treatment (engineer spec)

Visual spec + handoff for how the **post photo(s)** render inside the polaroid on the
Say-thanks postcard.

**Live spec:** https://juliabenable.github.io/benable-postcard-photo-spec/

## TL;DR
The square photo window keeps its shape. A heavily blurred, zoomed copy of the first
photo fills it as a backdrop, and the real photo(s) sit on top at their **true aspect
ratio** (never cropped). Layout adapts to post count:

| Posts | Layout |
|------|--------|
| 1 | Single photo, `object-fit: contain`, no crop, **no foreground shadow** |
| 2 | **Offset peek** — back print left/tilt-left (−5°), front print right/tilt-right (+4°) |
| 3+ | **Pile** — up to 4 tilted prints (no count badge) |

The **"▶ Reel" platform tag shows on a single post only** (hidden for 2+).

## Files
- [`index.html`](./index.html) — the visual spec + full engineer-handoff section (open the live URL).
- [`src/Postcards.snippet.jsx`](./src/Postcards.snippet.jsx) — the React component (`PolaroidPostcard` + `PhotoLayout`), copy-paste ready.
- [`src/postcard.snippet.css`](./src/postcard.snippet.css) — the CSS, with exact values + comments.

## Data wiring
Pass an array of image URLs:
```jsx
<PolaroidPostcard photos={posts.map(p => p.thumbnailUrl).filter(Boolean)} … />
```
A single `thumbnailUrl` string is still accepted as a fallback. The first photo drives
both the backdrop and the front-most print.

## Key values
- Backdrop: `filter: blur(22px) saturate(1.15) brightness(.9)`, `transform: scale(1.25)`, + `rgba(0,0,0,.06)` scrim
- Print: `3px solid #fff` border, radius `2px`, shadow `0 6px 16px rgba(0,0,0,.34)`, `img { object-fit: cover }`
- Peek back: 60%×78%, top 42% / left 42%, rotate −5°, z1
- Peek front: 62%×82%, top 54% / left 58%, rotate +4°, z2
- Pile (60%×78% each): offsets/rotations (−26,6,−7°) (24,−4,+6°) (8,18,−4°) (−14,−16,+9°)
