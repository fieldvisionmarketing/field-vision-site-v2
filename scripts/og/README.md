# Share images (og:image)

Every page's link preview (LinkedIn, iMessage, Slack, X) uses a 1200x630 JPEG card in
the brutalist "B" style: white card, dark Field Vision header bar, Anton headline with
one cream highlight chip, short result line underneath.

- Site default: `public/og-default.jpg` (BaseLayout falls back to it)
- About: `public/og-about.jpg`
- Teardown offer: `public/og-teardown.jpg`
- Case studies: `public/og/case-studies/<slug>.jpg`
- Blog posts without their own hero image: `public/og/blog/<slug>.jpg`

## Add or change a card

1. Add an entry to `cards.json`: `out`, `headline` (wrap the chip words in
   `[brackets]`, keep trailing punctuation inside them), and `sub` (or `creds` + `photo`).
   No eyebrows (R22): only case study cards carry an `eyebrow` line, matching the case
   study pages. Leave it out of every other card.
2. Render it (needs Playwright with Chromium, not part of the Netlify build):
   `node scripts/og/render.mjs <part-of-out-path>`
3. Point the page at it with an absolute URL: `ogImage="https://fieldvisiongroup.com/og/..."`
   plus `ogImageAlt` (BaseLayout prop), or `ogImage:` in a blog post's frontmatter.

Copy rules still apply: no em or en dashes, no price positioning, no "not X, but Y",
and describe David only with press kit wording.
