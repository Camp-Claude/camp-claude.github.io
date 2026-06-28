# Stanford Playbook — 6-Card Story

A six-card visual narrative pulled from [`enterprise-ai-playbook-labor-problem.html`](../../../../../learnrudi/public/insights/enterprise-ai-playbook-labor-problem.html). Each card is a single beat. Read in order, they reconstruct the argument.

Designed for:
- **LinkedIn carousel** (native swipe, B2B audience — this is the home for the piece)
- **Instagram carousel** (same deal)
- **Reels / TikTok backdrop** — record talking-head over each card, one card per beat
- **Substack inline** — drop them into the email version of the piece

## The story arc

| # | File | Beat | Stat |
|---|---|---|---|
| 01 | [`01-the-frame-flip.svg`](01-the-frame-flip.svg) | Everyone quotes the failure rate. Stanford studied the success cases. | 95% → 5% |
| 02 | [`02-the-bottleneck-moved.svg`](02-the-bottleneck-moved.svg) | The hard part isn't the tech anymore. | 77% |
| 03 | [`03-redeployment-split.svg`](03-redeployment-split.svg) | Today: redeployment-heavy. Tomorrow: not. | 45% / 55% |
| 04 | [`04-the-gap.svg`](04-the-gap.svg) | Productivity gains depend on the task profile. | 71% vs 22% |
| 05 | [`05-the-bifurcation.svg`](05-the-bifurcation.svg) | The variable Stanford didn't measure: worker capability. | — |
| 06 | [`06-the-diagnostic.svg`](06-the-diagnostic.svg) | Three audit questions before you pick a strategy. | CTA |

## The structural logic (so you can riff)

This carousel uses a **claim → reframe → consequence → choice** structure:

1. **Cards 01–02** set up the reframe. They take the most-cited stat in enterprise AI (95% failure) and flip the lens. Then they redirect the diagnosis (it's not the tech).
2. **Cards 03–04** quantify the consequences of the reframe. The redeployment story is real but expiring; the productivity story depends on what work you do.
3. **Cards 05–06** are RUDI's thesis layered on top of Stanford. Worker capability is the variable. The closing card hands the reader a tool: three diagnostic questions.

If you want to spin sibling carousels off the same piece, use the same structure but different stat anchors:
- A **resistance carousel** (anchor on 70% / 46% — middle management resistance vs frontline)
- A **model-doesn't-matter carousel** (anchor on 42% / 71% — when foundation model choice is irrelevant)
- A **escalation vs approval carousel** (anchor on 71% / 30% — agency unlocks productivity)

## How to ship it

**LinkedIn carousel:** Export all 6 to PDF in order, upload as a single document post. Caption should hit beat 01 and tease beat 06.

**Instagram carousel:** Export to PNG, upload all 6 as a single post. Cover = 01.

**Reels / TikTok:** Pick one card. Record 15-30s talking through it. Use the next card as the hook for "part 2."

**Quick export from this folder:**
```bash
# SVG → PNG (1080×1920, retina-ready)
for f in *.svg; do rsvg-convert -w 1080 -h 1920 "$f" -o "${f%.svg}.png"; done

# SVG → PDF (for LinkedIn document post)
for f in *.svg; do rsvg-convert -f pdf "$f" -o "${f%.svg}.pdf"; done
# then merge:
pdfunite 01-*.pdf 02-*.pdf 03-*.pdf 04-*.pdf 05-*.pdf 06-*.pdf playbook-labor-carousel.pdf
```

## Brand discipline

Same rules as the parent folder ([`../README.md`](../README.md)) — paper / ink / cream backgrounds, rust as the one accent, sage for positive content (Path A on card 05), Instrument Serif + Inter Tight + JetBrains Mono. The eyebrow `STANFORD PLAYBOOK / 0N` is the series signature. Future carousels riffing on other RUDI insight pieces should use the same eyebrow pattern: `PIECE NAME / 0N`.
