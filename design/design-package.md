# Palazzo Salon & Spa: Design Package

## 1. Brand premise
"Palazzo" means palace. The site is one walk through a small palace on East Main Street: you come in
off the street, pass through the salon, and arrive somewhere quiet. Every section serves one action:
**Book your visit** (Phorest online booking).

Build note: the 10k-websites default is plain HTML. The client asked for React, Tailwind, GSAP,
Three.js and React Bits, so the client's stack wins. All other skill standards apply.

## 2. Palette (sampled from the salon's oval sign, teal chairs and plaster; finalised after the film)
--canvas #0E2426 (deep teal night), --panel #153235, --accent #4FBFB8 (sign teal),
--accent-hover #6ED3CC, --accent-muted rgba(79,191,184,.22), --text-secondary #CFBB95 (champagne),
--text-primary #F3EADB (plaster)

## 3. Type
Display: Marcellus 400 (Roman inscription letters, fits a palazzo). Body: Raleway 400/600 (already
the brand's face). Labels: DM Mono 400. Logo: the real wordmark, inverted to plaster white.

## 4. Storyboard (Tier 2, three 6-second Kling 3.0 shots, one continuous forward glide)
Chapter 1, Arrival. Start frame: tall arched double doors of dark wood, ajar, warm light spilling
through, textured cream plaster wall, two stone columns, teal accents. Camera pushes steadily
forward, doors swing fully open, we cross the threshold into a colonnade. Ends still moving.
Chapter 2, Salon. The glide continues between plaster columns, past teal velvet chairs, arched
mirrors, a crystal drum chandelier. Ends approaching a heavy teal velvet curtain.
Chapter 3, Spa. The curtain parts around the lens. A lamp-lit treatment room: folded towels, black
basalt stones, one white orchid, drifting steam. Camera slows and comes to rest, centred, with calm
wall space above for the closing words.
No people, no lettering, no logos in any frame.

## 5. Band map (ranges are starting points)
| Band | Range | Footage | Copy (verbatim) | Entrance |
|---|---|---|---|---|
| 1 | 0.00-0.12 | doors ajar | "Palazzo means palace." / "Salon and spa on East Main Street, Welland." | words rise on load |
| 2 | 0.17-0.31 | doors opening | "Come in. Slow down." | halves part like doors |
| 3 | 0.38-0.56 | salon glide | "Cut. Colour. Hot towel shave." | approach from depth |
| 4 | 0.62-0.76 | curtain | "Past the curtain, the noise stops." | blur to sharp |
| 5 | 0.84-1.00 | spa at rest | "Treat yourself to Palazzo pampering." + "Book your visit" | staged word rise |

## 6. Static hero (phones, reduced motion)
"Palazzo means palace." / "Hair, barbering and spa on East Main Street, Welland." / "Book your visit"

## 7. Below the film (each with a different layout)
1. Welcome: "An hour or two. Maybe the whole day." with rating line "4.8 on Google, 572 reviews" (Birdeye, Nov 2026).
2. The Menu: tabbed price list with real prices (Hair, Colour, Barbering, Facials, Massage, Hands & Feet, Lashes & Brows, Kids).
3. Packages: horizontal film strip. Night On The Town $150, The Day Dream $264, Head To Toe Glow $201, Call Me Old Fashioned $177, Tinker Bell $80.
4. Interactive moment: "Hold to let the day go." Press and hold warms a basalt stone; the room's light rises.
5. Look around: the salon's real photos, shown as photos.
6. Weddings: "Your big day, in good hands." Book early; trial 1 to 2 weeks before.
7. Kind words: testimonials quoted exactly from palazzosalon.com.
8. Before you visit: hours, address, arrival, cancellation and no-show policy, referral credit.
9. Closing: "Your chair is waiting." + "Book your visit", gift cards, shop.
10. Footer: contact, social, "The opening film was made with AI. Salon photos are real."

Monthly specials from the current site are left out until confirmed current.

## 8. Vector layer
Self-drawing arch outlines as section dividers; a whisper of dust motes (Three.js) in the lamp light;
React Bits Silk as the slow background environment, tinted teal.

## 9. Engineering and copy gate
Blob fetch with loading ring, dt-normalised lerp, gated seeks, delta-gated writes, flick test,
four-layer legibility, five static-hero gates, complete without video, 1440px content width.
All viewer-facing copy: no em dashes, no stock words. Quoted menu text and testimonials keep their meaning.
