# SEO domain activation

Do not guess the canonical public URL. First confirm the actual GitHub Pages (or approved custom-domain) URL in repository settings and verify that the site is published at that location over HTTPS.

The generator accepts an origin **with or without a project subdirectory**. For the current repository project-site URL, the expected form is:

```bash
python tools-build-seo.py https://greaterheight.github.io/DrFunmilolaOlabisi/
```

Replace this with the exact confirmed public URL if the Pages configuration differs. Do not run the script against an unapproved URL.

The script:
- Adds or replaces one canonical URL and one Open Graph URL on each HTML route.
- Uses the site root as the homepage canonical URL.
- Generates an XML sitemap using the correct project subdirectory.
- Excludes `offline.html`, `thank-you.html` and `search.html` from the sitemap and marks them `noindex,follow`.
- Writes an absolute sitemap URL into `robots.txt`.

After generation, validate the XML, inspect canonical tags on the deployed pages, verify the sitemap URL returns successfully, and submit it through the relevant search-engine webmaster tools. Re-run whenever public routes change.

**Important:** this generator does not verify that GitHub Pages is enabled, that the URL is live, or that DNS/HTTPS is configured. Those checks remain part of deployment acceptance.
