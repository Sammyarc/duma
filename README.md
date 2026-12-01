# Duma: Day 15, luxury travel and safari

A landing page for Duma, a fictional company that plans private safaris in East and Southern Africa. The page is laid out as an editorial travel magazine, one issue long.

## Design

- **Structure:** the page reads in this order:
  1. a cover with a masthead, dateline and cover lines
  2. an editor's note
  3. a long-read feature
  4. a photo essay
  5. a month-by-month calendar
  6. three itineraries set in newspaper columns
  7. an interview
  8. letters from guests
  9. a letter you write back
- **Type:** Newsreader for display (upright only, set with the optical size that suits each size) and Inter Tight for text. Both are self-hosted.
- **Colour:** paper `#f6f4ef`, ink, olive-black `#1b1d17` and one rust accent `#b4441e`. Everything is flat, with hairline rules, small radii and photo captions.
- **Logo:** concept D, "Acacia", a flat-topped tree against a rust sun. On the cover the masthead carries the name, so the header shows only the mark until you scroll.
- **Footer:** a full-width serif "duma", dimmed to a darker rust (`#7d3b20`) and cut off at the bottom so only the top half shows.
- **Rules:** headings are one colour, there are no eyebrow labels, and nothing is italic.

## What works

- **Cover lines:** they act as the contents and jump to each story.
- **Calendar:** twelve months, opening on the current one. Each month shows the three places we'd send you, with a note for that season and whether each place is at its best or just good, plus a summary line.
- **Itineraries:** "Read it" opens the night-by-night plan with an enquiry form.
- **The letter:** "Dear Amara, We're *two of us*…". The blanks are real dropdowns and text fields that price the trip live, per person and for the group. Quiet months (April, May and November) cost a fifth less. The month list always starts two months from today. Sending checks for an email and a name, then shows a reply. Nothing is sent.
- **Also:** the "Plan a safari" dialog, the field notes sign-up, the mobile menu, a header that turns to paper on scroll, and a dynamic footer year and season year.

## Motion

Motion is subtle and turns off under reduced motion:
- the cover's intro and slow photo settle
- sections rising into view
- gentle photo zooms on hover
- the calendar's picks arriving
- the price easing in
- the footer wordmark rising

## Run

```
npm start          # http://127.0.0.1:4418
npm run verify     # overflow, cover fit, reduced motion, text/targets, axe, motion, dialog, menu, interactions
npm run icons      # favicon, app icons and og-image from the running page
```

The scripts reuse Playwright from Day-06 when this folder has no `node_modules`.

Photo credits are in `assets/PHOTOS.md`. Font licences are in `assets/fonts/`.
