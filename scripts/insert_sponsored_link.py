#!/usr/bin/env python3
"""Add one paid link to an existing article, labelled and disclosed.

Usage:
    python3 scripts/insert_sponsored_link.py <slug> --phrase "exact words in the article" \
        --url https://client.example/page --sponsor "Client Name" [--check-only]

- Wraps the first occurrence of --phrase (must appear exactly once in the
  article body, outside existing links and headings) in
  <a href="URL" rel="sponsored noopener" target="_blank">.
- Adds a disclosure note under the article's meta line (once per article).
- Refuses payroll/tax articles, sponsored articles, and articles that already
  carry a paid link.
- Updates dateModified and the sitemap lastmod, and logs the placement in
  content/sponsored-log.md.
"""
import argparse, datetime as dt, html, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BLOG = ROOT / "site" / "blog"
LOG = ROOT / "content" / "sponsored-log.md"
NO_INSERT_CATEGORIES = ("Payroll &amp; HR", "Payroll & HR", "Rosta Guides")

def fail(msg):
    print("ERROR:", msg); sys.exit(1)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("slug"); ap.add_argument("--phrase", required=True)
    ap.add_argument("--url", required=True); ap.add_argument("--sponsor", required=True)
    ap.add_argument("--check-only", action="store_true")
    a = ap.parse_args()
    if not a.url.startswith("https://"):
        fail("--url must start with https://")
    path = BLOG / f"{a.slug}.html"
    if not path.exists():
        fail(f"no article site/blog/{a.slug}.html")
    s = path.read_text(encoding="utf-8")
    if 'rel="sponsored' in s or "sponsored-note" in s:
        fail("this article already has sponsored content; one paid link per article")
    meta = re.search(r'<p class="article-meta">(.*?)</p>', s, re.S)
    if not meta:
        fail("could not find the article meta line")
    if any(c in meta.group(1) for c in NO_INSERT_CATEGORIES):
        fail("paid links are not placed in payroll, tax or Rosta articles")
    start = s.index('<p class="lead">'); end = s.index("<h2>Related articles</h2>")
    body = s[start:end]
    # Only match text outside tags, links and headings.
    plain_regions = re.split(r"(<a\b.*?</a>|<h[1-6]\b.*?</h[1-6]>|<[^>]+>)", body, flags=re.S)
    hits = [i for i, part in enumerate(plain_regions) if not part.startswith("<") and a.phrase in part]
    count = sum(plain_regions[i].count(a.phrase) for i in hits)
    if count != 1:
        fail(f"phrase must appear exactly once in plain article text; found {count}")
    i = hits[0]
    link = f'<a href="{html.escape(a.url, quote=True)}" rel="sponsored noopener" target="_blank">{a.phrase}</a>'
    plain_regions[i] = plain_regions[i].replace(a.phrase, link, 1)
    new_body = "".join(plain_regions)
    note = (f'<p class="sponsored-note"><strong>Disclosure:</strong> This article contains a sponsored link '
            f'from {html.escape(a.sponsor)}, marked as sponsored. It did not influence the rest of the article. '
            f'See <a href="../write-for-us.html">how we handle sponsored content</a>.</p>\n')
    today = (dt.datetime.now(dt.timezone(dt.timedelta(hours=1)))).date().isoformat()
    out = s[:start] + note + new_body + s[end:]
    out = re.sub(r'"dateModified": "[0-9-]+"', f'"dateModified": "{today}"', out)
    if a.check_only:
        print("OK: link can be inserted"); return
    path.write_text(out, encoding="utf-8")
    sm = ROOT / "site" / "sitemap.xml"; t = sm.read_text(encoding="utf-8")
    t = re.sub(rf"(<loc>https://blazonshots.com/blog/{re.escape(a.slug)}\.html</loc><lastmod>)[0-9-]+", rf"\g<1>{today}", t)
    sm.write_text(t, encoding="utf-8")
    if not LOG.exists():
        LOG.write_text("# Sponsored placements\n\n| Date | Type | Article | Sponsor | URL |\n|---|---|---|---|---|\n", encoding="utf-8")
    with LOG.open("a", encoding="utf-8") as f:
        f.write(f"| {today} | link insertion | {a.slug} | {a.sponsor} | {a.url} |\n")
    print(f"INSERTED: https://blazonshots.com/blog/{a.slug}.html")

if __name__ == "__main__":
    main()
