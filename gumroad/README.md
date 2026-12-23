# Gumroad storefront

Source for the custom Gumroad profile page and the pattern listing copy.
This folder is a separate surface from the Next.js site: nothing here is
built into `out/` or deployed by the site workflow.

## Files

- `profile.html` — the custom Gumroad profile page. Self-contained: hand-written
  CSS, no JS, no Tailwind CDN. Google Fonts (Fraunces + Schibsted Grotesk) with
  system fallbacks.
- `pattern-listing-template.md` — fill-in checklist for each product listing.
- `bio.txt` — the short Gumroad bio.
- `SETUP.md` — account, theme and CLI publishing notes.

## Preview locally

```bash
python3 -m http.server 4174 --directory gumroad
# open http://localhost:4174/profile.html
```

It is one static file; a browser opening it directly also works.

## Publish

The `gumroad` CLI is not installed on this machine. Once it is available and
you are logged in:

```bash
gumroad auth login                 # device flow
gumroad user page preview ./gumroad/profile.html
gumroad user page publish ./gumroad/profile.html
```

Do not embed buy buttons in the profile HTML. Link to the Gumroad product page
instead (Gumroad sandbox rules, and the product page is the source of truth for
price and checkout).

## Updating the shelf

When a pattern is published:

1. Fill in `pattern-listing-template.md` and publish the product on Gumroad.
2. In `profile.html`, duplicate the `.pattern` block inside `#patterns`.
3. Point its title link at the product URL; update `first drop` / `in progress`
   to the real name and status.
4. Keep one pattern per block. Never invent a price, a review, or a sales count.
5. Re-publish the page with the CLI.

## Design notes

- Warm paper and ink, berry accent, Fraunces display + Schibsted Grotesk body.
- The stitch divider and dashed pattern card echo the `/craft/` page.
- Square corners, hairline rules, no shadows or gradients.
- Light and dark follow `prefers-color-scheme`; no theme script.
- Zero JS. If you add any, it must work without it.
