# SEO domain activation

The source package deliberately does not guess the public domain. Once the owner approves the production HTTPS origin, run:

```bash
python tools-build-seo.py https://approved-domain.example
```

The script adds page-specific canonical and Open Graph URL tags and regenerates `sitemap.xml` and `robots.txt` from the actual HTML routes. Do not deploy the current empty sitemap as a finished sitemap. Re-run the script whenever public routes change, then validate the generated XML and submit the sitemap through the relevant search-engine webmaster tools.
