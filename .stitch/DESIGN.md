# Design System: 童话小镇方向家 · Pastel Storybook Town
**Project ID:** 1170880553784760708

## 1. Visual Theme & Atmosphere
A gentle, sun-dappled pastel storybook town designed specifically for 4 to 6-year-old children learning cardinal directions (East, South, West, North). The atmosphere feels like an illustrated wooden picture book combined with tactile paper-cut stickers: airy, joyful, uncluttered, and calming on young eyes. Every interactive object looks chunky, friendly, and touch-ready like a soft marshmallow or laminated sticker pasted onto a mint-cream meadow. Generous whitespace ensures zero visual overwhelm and effortless single-tap discovery on tall modern mobile screens.

## 2. Color Palette & Roles
* **Cloud Mint Meadow (#F3FBF7)** — Primary canvas background across all screens; soft, eye-friendly pastel mint-cream.
* **Storybook Paper White (#FFFFFF)** — Elevated card containers, map slots, and sticker white borders.
* **Soft Mint Mist (#E5F6EE)** — Secondary recessed panels, inactive pill toggles, and soft decorative halos.
* **Mint Meadow Green (#2EC492)** — Primary brand accent, main CTA buttons, completion badges, and positive feedback states.
* **Deep Meadow Press (#1FA67A)** — Bottom 3D lip border and active press tone for primary tactile buttons.
* **Sunrise Peach Coral (#FF8A65)** — Semantic accent exclusively for **East (东 · ☀)** badges, sunrise markers, and warm highlight ribbons.
* **Sunflower Buttercup (#FFB830)** — Semantic accent exclusively for **South (南 · 🌻)** badges, star rewards, and trophy counters.
* **Twilight Lavender (#B589F5)** — Semantic accent exclusively for **West (西 · 🌅)** badges and playful secondary stickers.
* **Polaris Sky Blue (#4DA6FF)** — Semantic accent exclusively for **North (北 · ⭐)** badges, voice speaker buttons, and compass pointers.
* **Deep Pine Ink (#1E3A34)** — Primary high-contrast typography for Chinese headings and oversized directional characters.
* **Soft Sage Slate (#5C7C74)** — Secondary helper copy, subtitles, and unselected navigation labels.
* **Pastel Border Mint (#D7EFE3)** — Subtle 2px card outlines that evoke hand-crafted storybook paper layers.

## 3. Typography Rules
* **Primary Typeface:** Rounded playful sans-serif (`Fredoka` / `Nunito` for numerals and decorative Latin labels paired with `Noto Sans SC` Bold/ExtraBold for Chinese characters).
* **Oversized Cardinal Legibility:** Cardinal characters (`东`, `南`, `西`, `北`) are rendered at extra-large display scale (28px–40px, weight 800) with generous spacing so pre-readers instantly recognize shapes and colors.
* **Parent/Child Hierarchy:** Short child-facing prompts use 18px–22px bold text paired with icon cues and audio speaker triggers; secondary parent hints use clean 13px–14px medium text in Soft Sage Slate (#5C7C74).

## 4. Component Stylings
* **Tactile Sticker Buttons:** Generously rounded pill-shaped (`rounded-full`) or very rounded pillow-like (`rounded-2xl`, 16px) buttons with a thick 4px bottom lip shadow (chunky toy press feel) and minimum 56px touch height for small fingers.
* **Storybook Cards & Map Slots:** Very rounded (`rounded-3xl`, 24px) pure white surfaces framed by 2px Pastel Border Mint (#D7EFE3) strokes and whisper-soft diffused mint-tinted shadows (`0 8px 24px rgba(46, 196, 146, 0.10)`).
* **Direction & Landmark Stickers:** Softly rounded tiles (`rounded-2xl`) framed in crisp 3px white sticker outlines with floating elevation and vibrant pastel fills matching each cardinal role.
* **Bottom Navigation Bar:** Floating pill-like dock pinned cleanly above the mobile gesture bar with 4 oversized icon+label tabs and a bubbly active pastel highlight capsule.
* **Audio Prompt Bubbles:** Speech-bubble cards pairing a circular Sky Blue (#4DA6FF) animated speaker button with short chunked Chinese phrases.

## 5. Layout Principles
* **Portrait Mobile-First (9:19.5 tall smartphone ratio):** Single-column stacked structure with safe-area breathing room at top (camera cutout) and bottom (gesture indicator).
* **Spatial Centerpiece First:** On learning screens, the interactive compass board, home map, or relative-view stage commands the visual center with generous padding (`16px–20px` outer margins) and uncluttered controls grouped cleanly at the bottom thumb zone.
* **One Action Focus per View:** Limit choices to 4 large tap targets at a time so 4–6 year old learners never face dense menus or tiny checkboxes.
