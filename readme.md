# MatchLab Media — Design System

MatchLab Media is Murphy Kyle's social media content business for amateur sports
teams — turning club activity into professional, consistent content (team lists,
matchday posts, results, sponsor messages, player video/highlights, and
photography) so players, members, fans, and the local community stay locked in
every week. Core values: **quality, professionalism, loyalty**.

**Offers**
- **Starter** — team lists and results each week.
- **Semi-Professional** — team lists, matchday posts, results, sponsor messages.
- **Professional** — all of the above plus interactive player videos and
  highlight reels built around current media trends.
- Every tier includes photography.

**Audience:** club players, members, fans, the local community and surrounding area.

## Sources reviewed

- `Portfolio/` (mounted folder) — Murphy Kyle's design portfolio PDFs
  (`Murphy Kyle Portfolio.pdf`, `Portfolio.pdf`, etc.) and a `Portfolio Images/`
  folder of software-tool logos (Adobe, Figma, Fusion360) used in the portfolio
  layout itself. The portfolio documents Murphy's industrial + graphic design
  work, including a **Linwood Rugby Club** branding/graphics project and a
  **Weston Design** contract doing "team lists + match-day graphics" — the
  closest prior art to MatchLab Media's own offer, and the basis for this
  system's matchday/results visual language.
- `Photoshop/` (mounted folder) — a working folder of unrelated freelance
  client projects (John Deere, KiwiRail, Ryan Fox/golf, Titleist, Moroso
  furniture, Tip Top). These are **not MatchLab assets** and are not reused
  here; they were skimmed only for general craft/tone context.
  Also contains font trial packs (Cocogoose Pro, PODIUM Sharp, Race Sport,
  Lato) and a `Design Principals/` moodboard of design-education graphics
  (color theory, layout types, rebrand process) used as generic craft
  reference, not brand source material.
- No MatchLab Media brand assets (logo, existing site, deck, or brand
  guideline doc) were provided. Everything in this system — palette, type
  pairing, component set, and the homepage recreation — was originated from
  the brand brief above, not copied from an existing MatchLab artifact.

**No logo exists for MatchLab Media.** Per design-system guidelines, none was
invented — every mark position uses the plain wordmark "MatchLab." in the
display type instead. Send over a logo file if/when one exists.

## Content fundamentals

**Voice:** energetic and punchy — hyping the game and the club — but never
loud or boastful. Confidence is quiet, not chest-thumping. Professional tone
throughout; this is a business communication as much as a fan one.

**Signature pattern — short declarative sentences ending in a period,**
often a single word: *"Win."* *"Full Time."* *"Results."* *"Kick Off."*
The full stop is doing the work — it lands the sentence like a final whistle.
Use it for headlines, post captions, and section openers. Longer supporting
copy stays plain and factual (see body examples below) rather than hypey —
the punch lives in the short lines, not the paragraphs.

- Headline/caption register: *"Win."* / *"Full Time."* / *"Results."* /
  *"Kick Off."* / *"Home."* / *"Away."* / *"Squad Named."*
- Supporting-copy register (Inter, sentence case): "Full time. Three points
  banked, ground held." / "Sponsor thanks to Riverside Builders for backing
  the club this season."
- No emoji. No exclamation-point hype-stacking. No bragging superlatives
  ("best," "unbeatable") — let the result speak; the confidence is in the
  restraint.
- Sponsor messages are warm and specific (name the sponsor, name the
  contribution) rather than generic thank-yous.

## Visual foundations

**Palette & mood:** dark, moody base (near-black `#0a0b0d` → charcoal
`#16181c` → slate `#212429`) on every surface, regardless of client. A single
team-color accent carries all the contrast and depth per project — this
system ships example accents (crimson, cobalt, emerald) plus MatchLab's own
house accent, a trophy gold, for MatchLab's *own* brand surfaces (this
homepage, this design system) where no client team color applies. In
practice: pick one accent per client and let it do all the work against the
dark base — never mix two accents in one piece.

**Type:** two-voice system. Display headlines are bold, condensed, and
ALL-CAPS (Anton, standing in for the trialed-but-non-commercial Cocogoose
Pro) for the punchy one-word/short-sentence register. A condensed label face
(Barlow Condensed) carries eyebrows, nav, and scoreline numerals — closer to
a scoreboard/broadcast feel. Body copy is a plain, warm sans (Inter) kept
small and quiet so it never competes with the headline.

**Backgrounds:** solid dark surfaces, not photo-heavy templates — photography
(real matchday shots, once supplied) sits inside cards/frames rather than as
full-bleed background wash. Where no photography exists yet, a soft radial
glow in the team accent color (bottom-left, low opacity) stands in for
stadium-light atmosphere — see `guidelines/colors/contrast-in-use.html` and
the homepage hero.

**Animation:** minimal — this is a broadcast-adjacent, confidence-first
brand, not a playful one. Where used: quick opacity/color transitions on
hover only (`--dur-fast` 140ms, `--ease-out`), no bounce, no looping
decoration.

**Hover / press states:** solid buttons lighten toward the "hi" accent step
(e.g. `--ml-gold` → `--ml-gold-hi`) on hover; outline buttons pick up the
accent as their border; ghost buttons/text lighten the same way. No
press/shrink treatment is defined yet — flag if you want one.

**Borders & shadows:** thin 1px hairline borders (`--border-subtle`) define
raised surfaces rather than heavy drop shadows; where a shadow is used it's a
soft, low-spread `--shadow-card` for real depth, not a glow. Featured/CTA
elements get a single accent-colored top edge or full border instead of a
background fill change — see `guidelines/brand/shadow-border.html`.

**Corner radii:** small and restrained — 3–10px (`--radius-sm/md/lg`), plus a
pill radius for badges/tags only. Nothing rounds aggressively; this keeps the
broadcast/scoreboard feel rather than a soft consumer-app one.

**Cards:** dark charcoal fill, hairline border (or accent border if
featured), soft card shadow, small radius. No colored left-border accent
strip — depth comes from the top edge or full border treatment instead (see
Avoid list in the platform's own guidance).

**Transparency/blur:** used sparingly — a translucent, blurred nav bar
(`backdrop-filter: blur`) on the homepage is the one instance; not used
decoratively elsewhere.

**Imagery color vibe:** none supplied yet for MatchLab itself. Target vibe
per the brand brief: natural matchday light, not over-saturated — let the
team-color accent (graphic elements, badges) carry the punch so real
photography can stay true-to-life. Flag if a grain/warm or cool grade should
be defined once real photography arrives.

## Iconography

No icon system, sprite, or icon font was found in any attached source — this
is a graphics/photography-led brand, not an app UI, so no icon inventory
exists yet. This system does not currently use icons anywhere (not even in
the homepage recreation); when one is needed, use a CDN icon set with a
similar clean/geometric weight (e.g. Lucide) rather than hand-drawn SVGs, and
document the addition here. No emoji or Unicode glyphs are used as icons —
consistent with the "no emoji" voice rule above.

## Fonts — substitution flagged

The attached `Photoshop/Fonts (3)/` folder contains **Cocogoose Pro**
(Zetafonts trial, CC BY-NC — non-commercial), **PODIUM Sharp**, and
**Race Sport** (both explicitly "personal use only, no commercial use") —
none are cleared for MatchLab's paid client work, so none are bundled here.
This system substitutes free, commercial-safe Google Fonts with a similar
weight and attitude:

| Local trial font found | Used for | Substituted with |
|---|---|---|
| Cocogoose Pro | Bold display headlines | **Anton** |
| Race Sport / PODIUM Sharp | Stat/scoreline numerals, labels | **Barlow Condensed** (600/700) |
| — (none found) | Body copy | **Inter** |

**Ask:** if you own (or want to buy) a commercial license for Cocogoose Pro
or a similar face, send the licensed webfont files and this system will swap
`tokens/fonts.css` over to them directly — the rest of the system (spacing,
color, components) won't need to change.

## Index

- `styles.css` — root stylesheet; imports every token file below.
- `tokens/` — `colors.css`, `fonts.css`, `typography.css`, `spacing.css`.
- `guidelines/` — foundation specimen cards (Colors, Type, Spacing, Brand),
  shown in the Design System tab.
- `components/core/` — reusable primitives:
  - **Button** — solid/outline/ghost CTA button.
  - **Badge** — status/category pill (accent, live, win, info, neutral tones).
  - **OfferCard** — one service-tier card with feature list + CTA.
  - **StatBlock** — big numeral + label (scorelines, stats).
  - **SectionHeading** — eyebrow + display heading + supporting line.
- `ui_kits/website/` — MatchLab Media marketing homepage recreation:
  - **Hero**, **ProofBand**, **OffersSection**, **ContentGallery**, **Footer**
    sections, composed together in `index.html`.
- `SKILL.md` — portable skill file for using this system in Claude Code.

## Caveats & ask

- **No MatchLab Media logo, existing site, or brand doc was provided** — this
  entire visual system (palette, type pairing, layout) was originated from
  the brief, not recreated from an existing asset. If a logo or brand guide
  exists, send it over and this system should be rebuilt around it, not the
  other way around.
- **Display/label fonts are Google Font substitutes**, not the exact trial
  faces found locally (which aren't commercially licensed) — see the Fonts
  section above for the swap-in path if you want the exact Cocogoose Pro look.
- **No real matchday photography is used anywhere** — every "post preview"
  in the homepage's content gallery is a graphic placeholder. Send real shots
  and this system should swap them in for a true content preview.
- **Team-accent colors (crimson/cobalt/emerald) are examples only** — pick
  or confirm the specific colors for a live client before shipping real work.
- I have a clear, bold ask: tell me which of these gaps to close first —
  real photography, a confirmed logo/wordmark treatment, or a second UI kit
  (e.g. the actual Instagram post templates at 1080×1080) — and I'll iterate
  until this is exactly right.
