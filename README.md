# St. Cyr Event Co. — Website

Text, photos, logos and colours are edited in the **site admin** at **`/keystatic`** (for example `https://<your-domain>/keystatic`). No coding or file editing needed. After each save the site rebuilds automatically (about 1–2 minutes).

---

## Using the admin

1. Go to `/keystatic` and click **Sign in with GitHub**. Your GitHub account needs write access to the repository.
2. Pick a section from the left menu:

| Section | What you can edit |
|---|---|
| **Home, contact & site-wide** | Business name, site logo, email, location, footer tagline, main button label, menu and social links, homepage hero (including the rotating event words), logo wall heading, number and photo, About text and headshot, services preview, "How we'll work together" steps, testimonial headings, the closing prompt on every page, and the Get In Touch page (text, checklist, form link) |
| **Services page** | Heading and intro, each service (titles, colour, how hands-on, client quote, descriptions, bullet points), add-on services |
| **Questions (Services page)** | The questions and answers |
| **Work page & gallery** | Heading, intro, the three stats, and every gallery photo |
| **Testimonials** | Quotes (short and full), names, titles, companies |
| **Clients & logos** | Each client's name, code, sector and logo. The homepage logo wall follows this order |
| **Theme colours** | All site colours, with a colour picker |

3. Make your changes and click **Save**.

### Gallery photos

- **Add:** in *Work page & gallery*, click **Add** under *Gallery photos*. Give it a photo name (only shown in the admin, must be unique), upload the photo, write the caption, and pick the client and service. Client and service set the filters on the Work page.
- **Reorder:** drag photos up and down. The site shows them in this order.
- **Delete:** open the photo and remove it. The photo file is deleted too.

**Photo tips**
- Use **JPG, PNG or WebP**. iPhone **HEIC** photos won't show on the site. On a Mac, open the photo in Preview and choose *File → Export → JPEG*. On iPhone, set *Settings → Camera → Formats → Most Compatible*.
- Keep files under about **10 MB**. The site resizes and compresses photos automatically.
- A newly added client appears in the gallery's client list after the site rebuilds.

### Bold text in testimonials

In the short version, wrap the key phrase in `**` on both sides to make it bold: `**this part is bold**`. Card colours rotate automatically.

---

## Things still edited directly on GitHub

- **Favicon:** `public/images/favicon.ico`.
- **Fonts:** `src/styles/theme.css` (all free Google Fonts: Anton, Geist, Geist Mono).

---

## For developers

- Astro + Tailwind. All content lives in `src/data/*.yaml`; `keystatic.config.tsx` defines the admin forms. Pages read content through `src/lib/content.ts`.
- Colours come from `src/data/theme.yaml` and are written as CSS variables (`--ink`, `--paper`, `--yellow` …) in `src/layouts/Layout.astro`. Tailwind and `src/styles/global.css` use those variables.
- Uploaded images are stored under `src/assets/images/work/projects/<photo>/`, `src/assets/images/logos/clients/<client>/` and `src/assets/images/site/`, and resolved by `src/lib/images.ts`. The site logo is `public/images/logo.png`.
- Contact form posts to Formspree (`site.yaml → contact.formspree_url`).
- `npm install`, then `npm run dev` and open `http://localhost:4321/keystatic` to edit local files without signing in.

### One-time GitHub setup for the live admin

The live admin signs in with a GitHub App. To create it:

1. Run `PUBLIC_KEYSTATIC_STORAGE=github npm run dev` and open `http://localhost:4321/keystatic`.
2. Follow the prompts to create the GitHub App. Keystatic writes `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET` and `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` to `.env`.
3. Add those four variables to the Vercel project (Settings → Environment Variables) for Production and Preview.
4. In the GitHub App settings, add the production callback URL `https://<your-domain>/api/keystatic/github/oauth/callback`.
5. Install the GitHub App on the repository the admin saves to (`storage.repo` in `keystatic.config.tsx`).
6. Add the domain to `security.allowedDomains` in `astro.config.mjs`, then redeploy.
