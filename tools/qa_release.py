#!/usr/bin/env python3
"""Repeatable source-package QA for the Dr. Funmilola Olabisi website.
Requires Python 3 and beautifulsoup4. This is not a browser or WCAG certification.
"""
from pathlib import Path
from bs4 import BeautifulSoup
from collections import Counter
import json, re, subprocess, sys

ROOT = Path(__file__).resolve().parents[1]
errors, warnings, checks = [], [], []
def check(label, ok, detail=''):
    checks.append((label, bool(ok), detail))
    if not ok: errors.append(f'{label}: {detail or "failed"}')

html_files = sorted(ROOT.glob('*.html'))
check('Expected HTML route count', len(html_files) == 16, f'found {len(html_files)}')
newsletter_forms = enquiry_forms = 0
for path in html_files:
    soup = BeautifulSoup(path.read_text(encoding='utf-8'), 'html.parser')
    check(f'{path.name}: document title', bool(soup.title and soup.title.get_text(strip=True)))
    check(f'{path.name}: language attribute', bool(soup.html and soup.html.get('lang')))
    check(f'{path.name}: one H1', len(soup.find_all('h1')) == 1, f'found {len(soup.find_all("h1"))}')
    ids = [el.get('id') for el in soup.select('[id]')]
    duplicates = [k for k,v in Counter(ids).items() if v > 1]
    check(f'{path.name}: unique IDs', not duplicates, ', '.join(duplicates))
    for img in soup.find_all('img'):
        check(f'{path.name}: image alt ({img.get("src", "unknown")})', img.has_attr('alt'))
    for tag, attr in [('script','src'),('link','href'),('img','src'),('source','src'),('video','poster')]:
        for el in soup.find_all(tag):
            value = (el.get(attr) or '').strip()
            if not value or re.match(r'^(https?:|//|data:|mailto:|tel:|#)', value):
                continue
            target = (ROOT / value.split('?',1)[0].split('#',1)[0]).resolve()
            check(f'{path.name}: local {tag} reference', target.exists(), value)
    for a in soup.select('a[href]'):
        href = a['href'].strip()
        if not href or re.match(r'^(https?:|//|mailto:|tel:|javascript:|#)', href):
            continue
        local = href.split('?',1)[0].split('#',1)[0]
        if local:
            check(f'{path.name}: local link', (ROOT/local).exists(), href)
    for block in soup.select('script[type="application/ld+json"]'):
        try: json.loads(block.string or block.get_text())
        except Exception as exc: check(f'{path.name}: JSON-LD syntax', False, str(exc))
    for form in soup.select('form[data-netlify="true"]'):
        name = form.get('name')
        if name == 'newsletter-subscription':
            newsletter_forms += 1
            consent = form.select_one('input[type="checkbox"][name="newsletter-consent"]')
            check(f'{path.name}: newsletter consent required', bool(consent and consent.has_attr('required') and not consent.has_attr('checked')))
        elif name == 'professional-enquiry':
            enquiry_forms += 1
            consent = form.select_one('input[type="checkbox"][name="consent"]')
            check(f'{path.name}: enquiry consent required', bool(consent and consent.has_attr('required')))
check('Newsletter form count', newsletter_forms == 14, f'found {newsletter_forms}')
check('Professional enquiry form count', enquiry_forms == 1, f'found {enquiry_forms}')

try:
    manifest = json.loads((ROOT/'manifest.webmanifest').read_text(encoding='utf-8'))
    check('Manifest JSON', True)
    for icon in manifest.get('icons', []):
        check('Manifest icon exists', (ROOT/icon['src']).exists(), icon['src'])
except Exception as exc:
    check('Manifest JSON', False, str(exc))

sw = (ROOT/'sw.js').read_text(encoding='utf-8')
check('Service worker cache version v3.1', "CACHE_VERSION = 'v3.1'" in sw)
paths = re.findall(r"'((?:\./)[^']+)'", sw)
missing = [p for p in paths if not (ROOT/p).exists()]
check('Service worker precache paths exist', not missing, ', '.join(missing))
check('Service worker restricts writes', "request.method !== 'GET'" in sw)
check('Service worker restricts cross-origin', 'url.origin !== self.location.origin' in sw)
site_js = (ROOT/'js/site.js').read_text(encoding='utf-8')
check('Update prompt activates waiting worker', "worker.postMessage({type:'SKIP_WAITING'})" in site_js)
check('Reduced-motion stylesheet rule', 'prefers-reduced-motion:reduce' in (ROOT/'css/site.css').read_text(encoding='utf-8'))

for script in [ROOT/'js/site.js', ROOT/'js/search.js', ROOT/'sw.js']:
    result = subprocess.run(['node','--check',str(script)], capture_output=True, text=True)
    check(f'JavaScript syntax: {script.name}', result.returncode == 0, result.stderr.strip())

print('DR. FUNMILOLA OLABISI WEBSITE — SOURCE QA')
print(f'Package: {ROOT.name}')
print(f'Checks: {len(checks)} | Passed: {sum(ok for _,ok,_ in checks)} | Failed: {sum(not ok for _,ok,_ in checks)}')
for label, ok, detail in checks:
    if not ok: print(f'FAIL  {label} — {detail}')
if warnings:
    for item in warnings: print('WARN ', item)
if errors:
    sys.exit(1)
print('RESULT: PASS (source-level checks only; browser, accessibility, hosting and production checks remain separate)')
