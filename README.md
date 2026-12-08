# SMB AI Magazine (smbaimagazine.com)

New static site for SMB AI Magazine, a CanadianSME Media Group publication. It replaces the hacked WordPress site. Only content (text, images, embeds) was migrated; no WordPress code, plugins or themes.

## Run it
```
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # builds to dist/ and builds the search index (Pagefind)
```
Node 20+.

## Where things are
- `src/content/articles/` – 367 articles (Markdown, one file per article; file name = URL slug)
- `src/content/pages/`, `authors/`, `events/` – pages, author bios, events (events is empty for now)
- `src/data/site.json` – site name, brand colour, menu, social links, forms, advertising email
- `src/data/categories.json`, `tags.json` – category and tag names
- `src/pages/` – page templates (homepage, article, category, tag, author, podcast, advertise, search…)
- `public/wp-content/uploads/` – all images, kept at their old WordPress paths so old image links still work
- `public/admin/` – Sveltia CMS editor (`/admin`). Set `repo` and `base_url` in `config.yml` (see sveltia-cms-auth)
- `public/_redirects` – Cloudflare Pages redirects for the few URLs that changed

## Deploy (Cloudflare Pages)
Framework preset Astro, build command `npm run build`, output folder `dist`.

## Still to do (developer)
- Newsletter signup: set `newsletterFormUrl` in `src/data/site.json` (the newsletter page shows a form when it is set).
- Events: add files in `src/content/events/` or via `/admin`.
- Editor sign-in: deploy sveltia-cms-auth and fill in `public/admin/config.yml`.
- Analytics: add the tracking snippet in `src/layouts/Base.astro`.
- Domain, SSL, Search Console: see the launch checklist in the project files.
