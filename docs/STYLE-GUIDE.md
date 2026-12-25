# Style Guide

The look, the voice, and the rules that keep both consistent. The page is a wall of generated
azulejos: Brasília's modernist tile panels, laid by code.

## Principles

- One idea. The square tile sets the hero, the skills band, the horizon, and the mark.
- The tiles are loud, so everything around them is quiet: flat color, square corners, no shadows.
- No tiles and no screenshots in the projects section. The text carries it.
- Motion belongs to the tiles. Nothing else on the page moves for show.
- Let the projects and the writing carry the page.

## Color tokens

Defined as CSS variables in `globals.css` and exposed to Tailwind through `@theme`. The page goes
from sky to ground: cobalt at the top, red cerrado earth at the bottom.

| Role         | Use                                               |
| ------------ | ------------------------------------------------- |
| `background` | Page canvas, and the light half of every tile     |
| `foreground` | Body text                                         |
| `muted`      | Secondary text                                    |
| `border`     | Rules and quiet outlines                          |
| `surface`    | Placeholder behind images while they load         |
| `accent`     | Links, focus, and primary buttons                 |
| `cobalt`     | Tile ground and the skills band. Holds white text |
| `sky`        | Pale tile ground, for relief                      |
| `earth`      | Contact band and the horizon. Never in the hero   |

Light is the default theme. Dark is the same wall at night. Both are defined with the same tokens
so components never hardcode a hex value. The share image is the exception, since its renderer has
no CSS variables.

## Tiles

- The motifs live in `components/tile.tsx`, the generator in `lib/tiles.ts`.
- There are four motifs: `arc`, `disc`, `pipe`, and `half`.
- Walls are seeded, so the server and the browser draw the same one.
- Edges meet at the same thirds. Any new motif has to keep to that.
- Clicking a tile on a wall turns the rest by breadth-first search, going around the photo and the
  name plate.

## Layout

- Bands run the full width. Content sits in `.wrap`, up to 84rem.
- The hero is a grid of whole tiles. The photo and the name plate cover whole cells.
- Projects are framed text cards, two per row, résumé projects first: name, link, description,
  tags. No screenshots.

## Type

- Special Gothic Expanded One for the name, section titles, and project names (`.display`).
- Special Gothic for everything else.
- Sentence case. No monospace, no tracked capitals.

## Motion

- Allowed: the hero wall being laid once on load, and tiles turning on hover and click.
- Not allowed: autoplaying loops, scroll reveals, parallax.
- Everything respects `prefers-reduced-motion`. Tiles still turn, but instantly.

## Voice and tone

- First person, plain, and warm. Write the way you would explain a project to a colleague.
- Portuguese is the primary voice. English and Italian follow the same tone.
- Say what was done and leave it there. Nothing that reads as bragging.
- Avoid marketing words. No robust, seamless, cutting edge, leverage, or synergy.
- Short sentences. Concrete over clever.

## Banned patterns

Not used here:

- Purple to blue hero gradients
- Glassmorphism cards
- Stock 3D blobs or floating shapes
- Emoji as section headers
- Walls of skill logos with no context
- Terminal prompts and blinking cursors

## Accessibility baseline

- Text contrast meets WCAG AA.
- Every interactive element is reachable and visible with the keyboard. The tile walls are
  decoration, and hidden from screen readers.
- Focus states are never removed, only styled.
- Touch targets are at least 44 by 44 pixels.
