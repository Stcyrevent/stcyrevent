# Redesign-Dec-2026 vs Redesign-Nov-2026

`Redesign-Dec-2026` is `Redesign-Nov-2026` (the new design, up to commit `eeae492`) with the latest `main` merged in (up to `8f728b0`, Nov 16 2026). The pages and design are unchanged from November. What's new is the four changes from `main`, adapted to the redesign.

## The four changes from `main`

| # | Change on `main` | How it works in Dec |
|---|---|---|
| 1 | **Keystatic admin** (`a65ebd1`): editing screen at `/keystatic` for text, colours and photos | Rebuilt around the redesign's content. See "What the admin edits" below. |
| 2 | **Live admin sign-in fix** (`6472953`): GitHub login no longer redirects to localhost | Included as is (`astro.config.mjs`). |
| 3 | **Vercel `.gitignore`** (`71b6ff6`): ignores `.vercel` and `.env` files | Included as is. |
| 4 | **`site.yaml` edit** (`8f728b0`): copyright year 2025 → 2026, file reformatted by the admin | The redesign footer already shows the current year automatically, so nothing else was needed. The reformatting was for the old design's fields and isn't carried over. |

## What the admin edits (Dec)

- **Home, contact & site-wide:** every field in `site.yaml`, plus three photos that used to be fixed files: the **site logo**, the **headshot** and the **photo beside the logo wall**.
- **Services page:** heading, intro, each service (code, titles, colour, how-hands-on meter, client quote, descriptions, bullets) and add-ons.
- **Questions:** the Services page FAQ. *(New; not in `main`'s admin.)*
- **Work page & gallery:** heading, intro, stats, and the gallery. Photos are added, captioned, tagged with a client and service, reordered and deleted here.
- **Testimonials:** name, title, company, short excerpt (with **bold**) and full quote.
- **Clients & logos:** name, code, sector and logo for each client. The logo wall follows this order. *(New; not in `main`'s admin.)*
- **Theme colours:** the redesign's nine colours (ink, paper, white, muted, line, yellow, lime, pink, sky) with a colour picker. `main`'s admin edited the *old* palette (salmon, green, cream, teal), which the redesign doesn't use.

## Other differences from Nov

- **Gallery is now a list, not file names.** In Nov, photos were read from `src/assets/images/work/` and their file names (`CLIENT_Title_SERVICE_n.jpg`) set the caption and filters. In Dec, each photo lives in its own folder (`src/assets/images/work/projects/<name>/image.jpg`) and is listed in `src/data/work.yaml` with its caption, client and service. The admin needs this so it can upload, reorder and delete photos.
- **Gallery order is set by hand.** Nov shuffled photos so clients alternated. Dec starts in exactly that same order, but after that the order is whatever's set in the admin.
- **One photo added:** the Elizabeth Fry AGM photo that was HEIC (unviewable) in `work-unsorted/` was converted to JPG on `main`. It's now in the gallery as *Annual General Meeting* (Elizabeth Fry, Full Service). Delete it in the admin if it shouldn't be there.
- **Colours moved** from `src/styles/theme.css` to `src/data/theme.yaml` (same values). `theme.css` now only holds fonts.
- **Logos moved** to `src/assets/images/logos/clients/<client>/logo.png`. In `clients.yaml`, each client's `name` is now stored as `{ name, slug }` (an admin requirement).
- **Site photos moved** to `src/assets/images/site/` (headshot, logo-wall photo; also the old contact photo, which the redesign doesn't use).
- **New packages** from `main`: Keystatic, React and the Vercel adapter.
- **README** rewritten for the admin.

## Not changed

- All page layouts, styles, components and copy from `Redesign-Nov-2026`.
- `main` and `Redesign-Nov-2026` themselves.

## Before going live

- The admin saves to the GitHub repo named in `keystatic.config.tsx` (`tarunraja1/stcyrevent`, carried over from `main`). Check that's still where the live site builds from.
- Sign-in on the live admin only works on domains listed in `astro.config.mjs` (`stcyrevent.vercel.app` today). Add the real domain, as described in the README.
