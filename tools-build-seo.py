#!/usr/bin/env python3
"""Generate canonical tags, Open Graph URLs, sitemap.xml and robots.txt.

Usage: python tools-build-seo.py https://approved-domain.example
Run only after the site owner confirms the production HTTPS domain.
"""
from pathlib import Path
from urllib.parse import urlparse
import sys
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent
if len(sys.argv) != 2:
    raise SystemExit('Usage: python tools-build-seo.py https://approved-domain.example')
base = sys.argv[1].rstrip('/')
u = urlparse(base)
if u.scheme != 'https' or not u.netloc or u.path not in ('', '/'):
    raise SystemExit('Provide the approved HTTPS origin only, e.g. https://example.com')

pages = sorted(p for p in ROOT.glob('*.html') if p.name != 'offline.html')
for page in pages:
    text = page.read_text(encoding='utf-8')
    canonical = f'{base}/{page.name}'
    import re
    text = re.sub(r'<link rel="canonical" href="[^"]*">\s*', '', text, flags=re.I)
    text = re.sub(r'<meta property="og:url" content="[^"]*">\s*', '', text, flags=re.I)
    additions = f'<link rel="canonical" href="{canonical}"><meta property="og:url" content="{canonical}">'
    text = re.sub(r'</head>', additions + '</head>', text, count=1, flags=re.I)
    page.write_text(text, encoding='utf-8')

urlset = ET.Element('urlset', xmlns='http://www.sitemaps.org/schemas/sitemap/0.9')
for page in pages:
    loc = ET.SubElement(urlset, 'url')
    ET.SubElement(loc, 'loc').text = f'{base}/{page.name}'
ET.indent(urlset, space='  ')
ET.ElementTree(urlset).write(ROOT / 'sitemap.xml', encoding='utf-8', xml_declaration=True)
(ROOT / 'robots.txt').write_text(f'User-agent: *\nAllow: /\nSitemap: {base}/sitemap.xml\n', encoding='utf-8')
print(f'Generated canonical URLs, Open Graph URLs, sitemap and robots.txt for {len(pages)} pages.')
