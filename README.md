# Azure Systems — Official Website

Where Vision Meets Tech.

Static conversion of the latest Google Stitch export of the Azure Systems
website. The site is plain HTML, CSS and JavaScript, so Cloudflare Pages can
serve it without a build step.

* Production URL: https://azure-systems-web.azuresystems.workers.dev/
* Source: latest Stitch export (`azure_systems_*` screen folders)
* Made with: `convert_azure_systems.py`

## 1. Project overview

Azure Systems is a student-led engineering initiative that works on aerospace,
robotics, artificial intelligence and embedded systems. The website presents the
team, the projects, the research notes, the news and the contact channels.

The conversion keeps the Stitch designs as they are: colours, typography,
gradients, animations, SVG logos, images and page structure. Only the file
structure, links, asset paths and page metadata were changed.

## 2. Directory structure

```
azure-systems-cloudflare/
|-- index.html                  Home
|-- 404.html                    Custom 404 page
|-- robots.txt
|-- sitemap.xml
|-- site.webmanifest
|-- _headers                   Cloudflare cache and security headers
    |-- _redirects                 Canonical URL redirects
|-- wrangler.jsonc             Workers static assets config (custom 404, clean URLs)
|-- README.md
|-- DESIGN_SYSTEM_SOURCE.md
|-- conversion-manifest.json
|-- conversion-audit.txt
|-- about/index.html
|-- team/index.html
|-- projects/index.html
|-- projects/cubesat/index.html
|-- research-innovation/index.html
|-- news-updates/index.html
|-- contact/index.html
|-- surge/index.html
|-- panda/index.html
|-- avride/index.html
|-- falcon-x/index.html
|-- assets/
    |-- azure-systems-symbol.svg   Favicon / brand symbol
    |-- css/base.css               Shared base styles
    |-- css/tailwind.css           Locally compiled Tailwind stylesheet
    |-- css/fonts.css              Self-hosted @font-face rules
    |-- fonts/*.woff2              Outfit, Ubuntu, Spline Sans Mono and Material Symbols subset
    |-- js/tailwind-config.js      Shared Tailwind theme (from Stitch, build time only)
    |-- js/pages/*.js              Page scripts (nav, filters, 3D explorer, form)
    |-- imported-media/            20 images lifted out of the export,
    |                               plus WebP and responsive variants
```

## 3. Public routes

| Page | URL |
|---|---|
| Home | `/` |
| About | `/about/` |
| Team | `/team/` |
| Projects | `/projects/` |
| CubeSat | `/projects/cubesat/` |
| Research & Innovation | `/research-innovation/` |
| News & Updates | `/news-updates/` |
| Contact | `/contact/` |
| Surge | `/surge/` |
| Panda | `/panda/` |
| Avride | `/avride/` |
| Falcon X | `/falcon-x/` |
| 404 | any unknown path (served by `404.html`) |

## 4. Asset locations

* `assets/imported-media/` — every inline `data:image` picture from the export,
  decoded without recompression, plus the original project photos that replace
  the Google-hosted Stitch images, their WebP variants, and `image-pending.svg`
  (placeholder for the 4 images whose originals are not in the project).
* `assets/azure-systems-symbol.svg` — the symbol taken from the inline SVG. It is
  the favicon and the mark in the navigation.
* `assets/css/base.css` — the icon-font reset and `[hidden]` rule that all pages
  share.
* `assets/css/tailwind.css` — the compiled Tailwind stylesheet. It is built from
  `tailwind.config.cjs` and `tailwind.input.css` with `node build_tailwind.cjs`.
  `convert_azure_systems.py` runs that build automatically. The site needs no
  CDN request and no build step at deploy time.
* `assets/css/fonts.css` and `assets/fonts/*.woff2` — self-hosted latin font
  subsets (Outfit, Ubuntu, Spline Sans Mono) and a 16-icon Material Symbols
  Outlined subset. The source files live in `site-fonts/` next to the converter.
  The pages make no request to Google Fonts.
* `assets/js/tailwind-config.js` — the single Tailwind theme used by all pages
  at build time.
* `assets/js/pages/` — one script per page.

## 5. Contact form configuration

The contact form posts to Formspree at https://formspree.io/f/xljnbada.

The endpoint sits in `assets/js/pages/contact.js`:

```js
var FORMSPREE_ENDPOINT = 'https://formspree.io/f/xljnbada';
```

The browser sends the form fields to Formspree and shows a success message only
after Formspree answers with a success code. If the request fails, the page shows
the error and asks the visitor to email azuresystems2@gmail.com.

The form also has a hidden `website` field (a honeypot). A visitor who fills it
is ignored. The `email` field is required by Formspree.

## 6. Cloudflare Workers deployment

The site is served as Cloudflare Workers static assets from the GitHub
repository. The build settings are:

| Setting | Value |
|---|---|
| Framework preset | None |
| Build command | *(blank)* |
| Build output directory | `.` |
| Production branch | `main` |
| Production URL | `https://azure-systems-web.azuresystems.workers.dev/` |

The root `index.html` is present, so no build is needed. Directory routes
(`/about/` etc.) work because every route has its own `index.html`. Cloudflare
serves `404.html` with a 404 status for unknown paths because `wrangler.jsonc`
sets `not_found_handling` to `404-page`. `_headers` sets caching for `/assets/*`
and security headers for all pages. `_redirects` sends duplicate URL forms
(`/about`, `/about/index.html`) to the canonical `/about/` with a 301.

## 7. GitHub repository upload

The existing repository `https://github.com/Trishan-Dey/azure_systems_web` was
not touched during conversion. To publish this package:

1. Review `conversion-audit.txt` and `conversion-manifest.json`.
2. Copy the contents of `azure-systems-cloudflare/` into a clone of the repository
   (replace the old files).
3. Commit and push to `main`.
4. Cloudflare Pages deploys the new commit automatically.

## 8. SEO and Google Search Console

Every page has a unique title, meta description, canonical URL, Open Graph and
Twitter Card tags, and JSON-LD structured data (Organization, WebSite, WebPage,
BreadcrumbList, and SoftwareApplication for SURGE). The 404 page is `noindex`.
`sitemap.xml` lists the 12 indexable routes with trailing slashes. `robots.txt`
allows crawling and points to the sitemap.

To finish the Google Search Console setup (manual, needs the owner's Google
account):

1. Open Google Search Console and add a URL-prefix property for `https://azure-systems-web.azuresystems.workers.dev/`.
2. Verify ownership with the HTML file method (upload the Google file to the
   repository root) or with a DNS record after a custom domain is connected.
3. Open Sitemaps and submit `sitemap.xml`.
4. Use URL Inspection on the homepage, then click Request Indexing.
5. Repeat URL Inspection for the main pages (About, Projects, CubeSat, Team,
   Research & Innovation, Contact) and request indexing.
6. Check Pages, Sitemaps and URL Inspection over the next days for indexing
   errors and fix anything reported.
7. After indexing, use the Performance report to watch impressions, clicks,
   CTR and average position for branded and technology queries.

When a custom domain is connected, change `PRODUCTION_URL` in `convert_azure_systems.py`
and rebuild, so canonicals, sitemap, robots.txt and JSON-LD all use the new
domain.

## 9. Social sharing previews

Every indexable page ships a full Open Graph set (og:site_name, og:title,
og:description, og:type, og:url, og:locale, og:image, og:image:secure_url,
og:image:type, og:image:width, og:image:height, og:image:alt) and a matching
Twitter Card (summary_large_image with twitter:title, twitter:description,
twitter:image and twitter:image:alt). A dedicated 1200x630 social sharing image
lives at `assets/imported-media/azure-systems-social-share.png` and is the
default card for every page; the CubeSat detail, SURGE and Falcon X pages use
genuine project artwork instead.

## 10. Future updates

1. Get the new Stitch export ZIP.
2. Run `python convert_azure_systems.py --zip path/to/export.zip`.
3. Check the new `azure-systems-cloudflare/conversion-audit.txt`.
4. Review the site, then copy it into the repository as in step 7.

`convert_azure_systems.py` needs Python 3.8 or newer. WebP conversion uses Pillow when it
is installed; without Pillow the pages keep the original PNG files. The local
Tailwind build needs Node.js and `npm install` in the project folder; if Node or
Tailwind is missing, the script falls back to the Tailwind CDN.
