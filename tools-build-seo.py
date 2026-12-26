#!/usr/bin/env python3
"""Generate canonical tags, Open Graph URLs, sitemap.xml and robots.txt.

Accepts an approved HTTPS site base, including a GitHub Pages project path:
  python tools-build-seo.py https://greaterheight.github.io/DrFunmilolaOlabisi/

Run only after the site owner confirms the public URL.
"""
from html import escape
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit
import re
import sys
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent
EXCLUDED_FROM_INDEX = {"offline.html", "thank-you.html", "search.html"}
SITEMAP_NS = "http://www.sitemaps.org/schemas/sitemap/0.9"
ET.register_namespace("", SITEMAP_NS)


def fail(message):
    raise SystemExit(message)


if len(sys.argv) != 2:
    fail("Usage: python tools-build-seo.py https://approved-site.example[/project-path/]")
raw = sys.argv[1].strip()
parts = urlsplit(raw)
if parts.scheme != "https" or not parts.netloc or parts.username or parts.password:
    fail("Provide an approved HTTPS URL, including any hosting subdirectory.")
if parts.query or parts.fragment:
    fail("The site base URL must not contain a query string or fragment.")
if parts.path and not parts.path.startswith("/"):
    fail("The optional base path must start with '/'.")
base = urlunsplit(("https", parts.netloc, parts.path.rstrip("/") + "/", "", ""))

pages = sorted(p for p in ROOT.glob("*.html"))
if not pages:
    fail("No HTML routes found.")

for page in pages:
    source = page.read_text(encoding="utf-8")
    if not re.search(r"</head\s*>", source, flags=re.I):
        fail(f"{page.name}: missing closing </head>; no files written.")
    page_url = base if page.name == "index.html" else base + page.name
    canonical = escape(page_url, quote=True)

    source = re.sub(r'<link\s+rel=["\']canonical["\']\s+href=["\'][^"\']*["\']\s*/?>\s*', "", source, flags=re.I)
    source = re.sub(r'<meta\s+property=["\']og:url["\']\s+content=["\'][^"\']*["\']\s*/?>\s*', "", source, flags=re.I)
    source = re.sub(r'<meta\s+name=["\']robots["\']\s+content=["\'][^"\']*["\']\s*/?>\s*', "", source, flags=re.I)
    tags = f'<link rel="canonical" href="{canonical}"><meta property="og:url" content="{canonical}">'
    if page.name in EXCLUDED_FROM_INDEX:
        tags += '<meta name="robots" content="noindex,follow">'
    source = re.sub(r"</head\s*>", tags + "</head>", source, count=1, flags=re.I)
    page.write_text(source, encoding="utf-8")

urlset = ET.Element(f"{{{SITEMAP_NS}}}urlset")
indexable_pages = [p for p in pages if p.name not in EXCLUDED_FROM_INDEX]
for page in indexable_pages:
    url = ET.SubElement(urlset, f"{{{SITEMAP_NS}}}url")
    loc = ET.SubElement(url, f"{{{SITEMAP_NS}}}loc")
    loc.text = base if page.name == "index.html" else base + page.name
ET.indent(urlset, space="  ")
ET.ElementTree(urlset).write(ROOT / "sitemap.xml", encoding="utf-8", xml_declaration=True)

(ROOT / "robots.txt").write_text(
    f"User-agent: *\nAllow: /\nSitemap: {base}sitemap.xml\n",
    encoding="utf-8",
)
print(
    f"Generated canonical and Open Graph URLs for {len(pages)} HTML routes; "
    f"sitemap contains {len(indexable_pages)} indexable routes. Base: {base}"
)
