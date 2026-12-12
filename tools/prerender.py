"""Hajeela prerender (12 Dec 2026).

Writes each public page's content into its page file, so Google and link previews read the real
text (trip names, dates, prices, itinerary) without running the site's code. Also writes the
page's Google labels (structured data, <script id="ldjson">).

The content goes inside <main id="view" data-pre>, which the stylesheet keeps hidden; when the
site's code runs it draws the page as usual and removes data-pre in the same step, so visitors
see exactly what they saw before. Pages marked noindex (booking steps, sent, not found) get an
empty <main>.

Run AFTER tools/build-pages.js (which rebuilds the page files from index.html):
    node tools/build-pages.js && python3 tools/prerender.py
Needs: python3, playwright (pip), a Chrome at /usr/bin/google-chrome (or set CHROME).
"""
import functools, http.server, os, re, sys, threading
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PORT = 8793
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')
BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACw='
MAIN_RE = re.compile(r'<main id="view" tabindex="-1"(?: data-pre)?>.*?</main>(?:<!--/pre-->)?', re.S)
LD_RE = re.compile(r'\s*<script type="application/ld\+json" id="ldjson">.*?</script>', re.S)


def clean(html):
    # photos held back for later loading: give them their real address
    html = re.sub(r' src="' + re.escape(BLANK) + r'" data-dsrc="', ' src="', html)
    html = html.replace(' data-dsrcset="', ' srcset="').replace(' data-dsrc="', ' src="')
    # dev-only notes (hidden for visitors) are not for Google either
    html = re.sub(r'<(p|div|section|aside)\b[^>]*class="[^"]*\b(?:tx-ph|hero-lab|bk-proto|proto)\b[^"]*"[^>]*>.*?</\1>', '', html, flags=re.S)
    # embedded quiz frames would load in the background: leave them out
    html = re.sub(r'<iframe\b.*?</iframe>', '', html, flags=re.S)
    return html


def pages():
    with open(os.path.join(ROOT, 'tools', 'pages.txt')) as f:
        out = [l.strip() for l in f if l.strip().endswith('.html')]
    return ['index.html'] + [p for p in out if p != 'index.html']


def main():
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=ROOT)
    handler.log_message = lambda *a: None
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', PORT), handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    done = skipped = 0
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=CHROME)
        pg = b.new_page(viewport={'width': 1440, 'height': 900})
        pg.route(re.compile(r'^https?://(?!127\.0\.0\.1)'), lambda r: r.abort())
        for rel in pages():
            f = os.path.join(ROOT, rel)
            if not os.path.isfile(f):
                continue
            pg.goto(f'http://127.0.0.1:{PORT}/{rel}', wait_until='load')
            pg.wait_for_timeout(500)
            for _ in range(12):
                pg.mouse.wheel(0, 1600)
                pg.wait_for_timeout(40)
            pg.wait_for_timeout(300)
            info = pg.evaluate("""()=>({robots:(document.querySelector('meta[name=robots]')||{}).content||'',
                view:document.getElementById('view').innerHTML,
                ld:(document.getElementById('ldjson')||{}).textContent||''})""")
            s = open(f, encoding='utf-8').read()
            if 'noindex' in info['robots']:
                main_html = '<main id="view" tabindex="-1"></main>'
                skipped += 1
            else:
                main_html = '<main id="view" tabindex="-1" data-pre>' + clean(info['view']) + '</main><!--/pre-->'
                done += 1
            s = MAIN_RE.sub(lambda m: main_html, s, count=1)
            s = LD_RE.sub('', s)
            if info['ld'] and 'noindex' not in info['robots']:
                ld = info['ld'].replace('</', '<\\/')
                s = s.replace('</head>', f'<script type="application/ld+json" id="ldjson">{ld}</script>\n</head>', 1)
            open(f, 'w', encoding='utf-8').write(s)
        b.close()
    srv.shutdown()
    # 404.html is copied from index.html by build-pages.js: it gets no prewritten content and no labels
    f = os.path.join(ROOT, '404.html')
    if os.path.isfile(f):
        s = open(f, encoding='utf-8').read()
        s = LD_RE.sub('', MAIN_RE.sub(lambda m: '<main id="view" tabindex="-1"></main>', s, count=1))
        open(f, 'w', encoding='utf-8').write(s)
    print(f'prerendered {done} pages, {skipped} left empty (noindex)')


if __name__ == '__main__':
    sys.exit(main())
