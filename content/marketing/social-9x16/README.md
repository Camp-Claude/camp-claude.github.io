# Camp Claude — 9:16 Social Graphics

Vertical (1080×1920) graphic templates designed as **green-screen backdrops** for TikTok, Reels, and Shorts. Built on the Camp Claude brand system: paper / ink / rust / sage palette, Instrument Serif + Inter Tight + JetBrains Mono.

## The five templates

| File | Layout | Use it for | Person sits |
|---|---|---|---|
| `01-hook-stat.svg` | Big rust numeral, hook headline above | Cold opens, stat-driven scroll-stoppers ("200K tokens you're wasting") | Lower 40%, anywhere |
| `02-framework-pyramid.svg` | Readiness Pyramid on left, ink bg | Framework explainers — talk through tiers top-down | Right side, gesturing at pyramid |
| `03-vs-myth-bust.svg` | Myth card over Actually card | Hot-take rebuttals, "what people get wrong" | Middle/lower, pointing up |
| `04-three-step.svg` | Three numbered steps, cream bg | Process explainers — Chat / Cowork / Code | Lower third |
| `05-quote-callout.svg` | Oversized italic quote, rust emphasis word | Manifesto moments, signature framework drops | Lower-right |

## How to use these for green-screen

**In CapCut / TikTok native editor:**
1. Export the SVG to PNG (any vector app — Figma, Affinity, Inkscape, or `rsvg-convert`).
2. Import the PNG as your background layer.
3. Record your green-screen / chroma footage on top.
4. Position yourself in the open zone noted in each SVG's header comment.

**In Figma (fastest editing path):**
1. Drag the SVG into a Figma frame.
2. Edit text directly — fonts will substitute to system fallbacks; install Instrument Serif + Inter Tight + JetBrains Mono for exact brand match.
3. Export PNG 2x for highest quality.

**Quick CLI export to PNG:**
```bash
# Requires librsvg (brew install librsvg)
for f in *.svg; do rsvg-convert -w 1080 -h 1920 "$f" -o "${f%.svg}.png"; done
```

## Safe zones (TikTok)

Each template respects the platform safe zones:
- **Top 280px** — username, follow button, profile pic
- **Right 150px** — like / comment / share / sound buttons
- **Bottom 400px** — caption, music attribution, action buttons

Critical text never lives in those bands.

## Brand rules (don't break these)

From `program/brand-system.md`:
- **Backgrounds:** `#F4EEE3` (paper), `#FBF7EE` (cream), or `#1F1C17` (ink). Nothing else.
- **Accent:** `#B5532A` (rust) is the ONE accent. `#6B7A5A` (sage) only for "positive" framings.
- **Fonts:** Instrument Serif (italic display), Inter Tight (body), JetBrains Mono (uppercase labels). Three fonts, three jobs.
- **Numerals:** Use tabular-nums when stats appear.

## Editing tips

- Each SVG has a header comment explaining the layout intent and where the person should stand.
- Swap text by editing `<text>` elements — they're unflattened so any vector editor handles them.
- The rust accent bar (the short orange line under the eyebrow label) is the visual signature — keep it.
- For a series, change the eyebrow label only (e.g., `CAMP CLAUDE / EP 05`, `CAMP CLAUDE / DAY 02`). Everything else stays the same so episodes stack visually.

## Next templates to consider

If these work, easy adds:
- **Lower-third name card** — for talking-head intros
- **Skill spotlight** — featuring one Skill / Connector / Plugin from the curriculum
- **Day-in-the-life timeline** — vertical timeline of a Camp Claude workday
- **Before/After split** — full-bleed split, your old workflow vs. your Camp Claude workflow
