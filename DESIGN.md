# DESIGN.md - Noah Santoni, Supper Club

## Context (from discovery)

- **Artifact:** portfolio / brand site for a speaker.
- **Primary action:** book Noah to speak (mailto noah.santoni@gmail.com). Secondary: general enquiries (noah@bornandbrand.com), LinkedIn, Born & Brand.
- **Audience:** event organisers first, then founders and enterprise buyers.
- **Who Noah is (his words):** a connector and networker. On a train, plane or bus he'll find someone to talk to and maybe get an intro out of it. Cooking since 13, loves good food spots, loves tech. Not a space brand: GroundCtrl was an agency he worked at.
- **Adjectives:** convivial, generous, sharp, worldly, unhurried.
- **Aesthetic essence:** "dinner party, sharp suit".
- **Single-minded proposition:** Noah is the host who puts the right people at the same table. Book him, and the room leaves connected.

## Aesthetic

- **Borrowed system:** the printed supper-club menu card and the dinner-party seating plan. The page is one evening: invitation, menu, the host, the seating plan, the kitchens he has cooked in, specials, à la carte, where he eats, then the reservation at night.
- **Category default it refuses:** the dark "AI founder" hero with gradient glow, numbered section kickers, a metric triptych and a card grid.
- **Signature move (one):** **the seating plan.** A round table with Noah as host in the centre and the people he has worked with around it. Focus or hover a guest and the line between them and the host draws in, with the real relationship captioned.
- **Candidates considered:** supper club (chosen by Noah), departure board, pocket food guide.

## Typography

- **Display:** Fraunces at weight 560, SOFT 60, optical size on. A sturdy old-style serif that keeps the menu-card feel and stays readable at every size (it replaced Bodoni Moda, whose hairlines were hard to read). Roman only, never an italic hero.
- **Body:** Schibsted Grotesk (a newspaper grotesk: sharp, readable, not the Inter median).
- **Tickets:** Courier Prime, for kitchen-ticket labels, prices and periods. Interactive ticket text is never below 14px.
- **Scale:** ratio 1.333 (perfect fourth), base 17px: 17 / 22.7 / 30.2 / 40.3 / 53.7 / 71.6. The hero name uses a fluid display size outside the scale.
- **Tracking:** display caps +0.06em (menu style). Large lowercase display no tighter than -0.02em.

## Color

OKLCH, 60-30-10: tablecloth white (60), char ink (30), tomato (10). The evening (wine) is the dark surface used for the reservation and footer.

| Role | Token | Value |
| --- | --- | --- |
| bg | `--color-cloth` | oklch(0.985 0.004 95) |
| surface | `--color-linen` | oklch(0.955 0.008 75) |
| fg | `--color-char` | oklch(0.21 0.012 30) |
| muted | `--color-smoke` | oklch(0.44 0.012 30) |
| border | `--color-rule` | oklch(0.82 0.01 60) |
| accent | `--color-tomato` | oklch(0.53 0.19 31) |
| accent-fg | `--color-cloth` | oklch(0.985 0.004 95) |
| evening surface | `--color-wine` | oklch(0.24 0.06 18) |
| evening fg | `--color-candle` | oklch(0.95 0.015 80) |
| accent on evening | `--color-ember` | oklch(0.76 0.13 45) |
| success / warning / error | `--color-basil` / `--color-saffron` / `--color-tomato` | oklch(0.5 0.11 145) / oklch(0.78 0.14 80) / tomato |

No indigo or violet. No gradients. Tomato is never the only signal.

## Spacing, radius, shadow

- Base unit 8px. Tight inside groups (8-16), generous between courses (96-160).
- Radius: two values only, `2px` (cards, photos, menu card) and `999px` (buttons, pills).
- Shadow approach: **defined edge only**, 1px rules in `--color-rule` or char. No drop shadows.

## Layout and composition

- The hero is an asymmetric invitation (7/5 split): invitation text left, a printed stage photo right.
- The menu is a centred, bordered card because real menu cards are centred. It is the only centred block.
- Dotted leaders (menu style) connect item to value in the menu, the bill, à la carte and the spots list.
- The host section pairs the story with the bill (a receipt that prints out as you scroll).
- The seating plan is the full-width centrepiece. Under 768px it becomes a guest list with relationships.

## Components and states

- Buttons: primary (tomato fill, cloth text), secondary (1px char outline), tertiary (underlined text). States: hover (darken 6% / fill swap), active (scale 0.98), focus-visible (2px tomato outline, 3px offset), disabled (40% opacity, no pointer).
- Career rows: buttons with `aria-expanded`, a 220ms grid-rows expand, one open by default.
- Guests: buttons with an accessible name and caption. Focus and hover share the same state.
- Mobile menu: rendered only when open (no hidden focusable links), Escape closes, focus moves into it.

## Motion

- Tokens: fast 140ms, base 220ms, slow 420ms; ease-out `cubic-bezier(0.23, 1, 0.32, 1)`.
- Anime.js only where motion explains something:
  1. Seating lines draw once when the table enters, then the hovered or focused guest's line draws in tomato.
  2. The bill prints out of its slot as you scroll (scroll-linked).
  3. Hero load (timeline "Hero intro", about 2s): the ticket prints, the name rises letter by letter from clip masks, a tomato rule draws under it, the photo is pulled up like a print, then the details follow. This is the one load animation on the page.
- No fade-up on every section, no bounce, no marquee, no pulsing dots. Content is visible at rest.
- `prefers-reduced-motion`: Anime.js motion is skipped and lines and the bill show in their final state.
- Lenis and Anime.js share one frame loop (`engine.update`).

## Iconography

- Lucide, 1.5 stroke, used sparingly (arrow, mail, map pin). Icons never carry meaning alone.

## Imagery and illustration

- Guest logos in the seating plan are CSS masks filled with `currentColor`, so every brand is in one ink and flips on the active seat. Files are in `public/logos`. Guests without a logo show their name.
- Real stage photography from Noah's events only, printed with a 1px border and a ticket caption. No stock, no illustrations, no portrait in the hero (by request).

## Dark mode (if in scope)

- Not a theme switch. The "evening" sections (reservation, footer) are a designed dark surface: wine, not black; candle, not white; ember accent.

## Accessibility

- WCAG 2.2 AA: body contrast 4.5:1+, focus-visible on everything, keyboard-operable guests and accordions, targets 24px+ (buttons 44px), no meaning by colour alone, reduced-motion honoured.

## Tokens (source of truth)

Defined in `app/globals.css` under "Supper club tokens" as Tailwind v4 `@theme` variables.

## Cards and surfaces

- The menu card and the bill are the only bordered "cards". Nothing nests inside another card.

## Slop audit

**2026-12-17, v1: 8.5/10** (rendered at 1440px and 390px in a headless browser).

- **Pass:** no indigo, gradients, glass, glows or marquees. Display face is Fraunces (roman), not an italic-serif hero or a banned face. Two radii, no shadows. One signature move. Template structure refused (wireframe check: invitation split, bordered menu card, story and bill, radial seating plan, accordion, specials board, two-column carte, spots list, evening footer).
- **Accessibility gate (pass):** every text pair AA or better (tomato on linen is the lowest at 5.09:1; body 6.85:1 to 17:1). 2px tomato focus ring, ember on evening sections. Skip link. 44px targets. The mobile menu renders only when open, takes focus and closes on Escape. Accordion panels are `inert` when closed. Reduced motion skips Anime.js.
- **Known minor:** ticket kicker labels sit above every heading (a consistent menu device, but it is still the kicker pattern). Section headers share one layout. The seating base lines take 900ms to draw on first view (above the 300ms UI target, kept because it is the signature). The bill is partly inside its slot until it is scrolled to (scroll-linked by design).

## Changelog

- 2026-12-17: v1.1. Display face changed from Bodoni Moda to Fraunces for legibility. Added the hero load timeline. Added guest logos to the seating plan (RAION SAIF and GroundCtrl still show their names).
- 2026-12-17: v1 audit 8.5/10. Fixed: CSS layer order (buttons now in `@layer components`), seat-geometry hydration mismatch, evening primary button contrast (ember on wine), career toggle icon, heading widths.
- 2026-12-17: v1. Supper club direction from discovery (convivial, generous, sharp, worldly, unhurried). Replaces the flight-log design (branch `rethink-animejs`).

## Notes

- New copy written from Noah's own description, to be confirmed by him: the hero line ("Connector · Cook · AI & growth speaker"), the connector sentence, and course names.
