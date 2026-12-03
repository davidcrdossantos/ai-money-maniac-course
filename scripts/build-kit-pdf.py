#!/usr/bin/env python3
"""Builds public/free-kit/build-and-pitch-your-first-ai-website.pdf from the Markdown source.

Usage (from the repo root):
    pip install markdown playwright && python -m playwright install chromium
    python scripts/build-kit-pdf.py

Lines starting with "[DAVID:" are writing notes and are left out of the PDF.
Fill them in as normal text in the Markdown if you want them in the kit.
"""
import re
import sys
from pathlib import Path

import markdown
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "content/free-kit/build-and-pitch-your-first-ai-website.md"
OUT = ROOT / "public/free-kit/build-and-pitch-your-first-ai-website.pdf"
COVER_PNG = ROOT / "public/free-kit/kit-cover.png"

raw = SRC.read_text(encoding="utf-8")
# Drop YAML front matter and writing notes
raw = re.sub(r"\A---\n.*?\n---\n", "", raw, flags=re.S)
raw = "\n".join(l for l in raw.splitlines() if not l.strip().startswith("[DAVID:"))
# Turn "- [ ]" checklist items into boxes
raw = raw.replace("- [ ] ", "- ☐ ")

# The first H1 + italic subtitle become the cover page
raw = re.sub(r"\A\s*# .*?\n+\*.*?\*\n+", "", raw, count=1)
body = markdown.markdown(raw, extensions=["tables", "fenced_code", "sane_lists"])
# Each "Section N" starts on a new page; short intro sections flow together
body = re.sub(r"<h2>(Section \d|What's next)", r"<h2 class='newpage'>\1", body)

CSS = """
@page { size: A4; margin: 22mm 18mm 20mm 18mm; }
@page :first { margin: 0; }
* { box-sizing: border-box; }
body { font-family: 'Helvetica Neue', Arial, sans-serif; color: #1f2937; font-size: 10.5pt; line-height: 1.55; }
.cover { height: 297mm; width: 210mm; background: #030712; color: #f9fafb; padding: 34mm 22mm; display: flex; flex-direction: column; page-break-after: always; }
.cover .eyebrow { color: #22c55e; font-weight: 700; letter-spacing: .18em; font-size: 11pt; text-transform: uppercase; }
.cover h1 { font-size: 40pt; line-height: 1.08; margin: 14mm 0 8mm; color: #fff; }
.cover h1 span { color: #22c55e; }
.cover .sub { font-size: 14pt; color: #d1d5db; max-width: 150mm; }
.cover ul { list-style: none; padding: 0; margin: 14mm 0 0; font-size: 12pt; color: #e5e7eb; }
.cover li { margin: 3mm 0; }
.cover li:before { content: '✓  '; color: #22c55e; font-weight: 700; }
.cover .foot { margin-top: auto; color: #9ca3af; font-size: 10pt; border-top: 1px solid #374151; padding-top: 6mm; }
h1 { font-size: 20pt; color: #030712; margin: 0 0 4mm; }
h2 { font-size: 16pt; color: #030712; border-bottom: 3px solid #22c55e; padding-bottom: 2mm; margin: 10mm 0 4mm; page-break-after: avoid; }
h2.newpage { page-break-before: always; }
h3 { font-size: 12pt; color: #111827; margin: 6mm 0 2mm; page-break-after: avoid; }
p, li { orphans: 3; widows: 3; }
a { color: #15803d; }
hr { display: none; }
blockquote { margin: 3mm 0; padding: 3mm 5mm; background: #f0fdf4; border-left: 4px solid #22c55e; color: #14532d; }
blockquote p { margin: 1mm 0; }
pre { background: #0b1220; color: #e5e7eb; padding: 4mm 5mm; border-radius: 3mm; font-size: 8.8pt; line-height: 1.45; white-space: pre-wrap; page-break-inside: avoid; }
code { font-family: 'DejaVu Sans Mono', Menlo, monospace; }
p code, li code { background: #f3f4f6; padding: 0 1mm; border-radius: 1mm; font-size: 9pt; }
table { width: 100%; border-collapse: collapse; margin: 3mm 0 5mm; font-size: 9.5pt; page-break-inside: avoid; }
th { background: #030712; color: #fff; text-align: left; padding: 2mm 3mm; }
td { border-bottom: 1px solid #e5e7eb; padding: 2mm 3mm; vertical-align: top; }
tr:nth-child(even) td { background: #f9fafb; }
em:last-child { color: #6b7280; }
"""

COVER = """
<section class="cover">
  <div class="eyebrow">AI Money Maniac · Free kit</div>
  <h1>Build and Pitch Your First <span>AI Website</span></h1>
  <div class="sub">The process I'd follow to land a first paying website client: from brief to build to pitch.</div>
  <ul>
    <li>A worked example for a local café</li>
    <li>Client brief template</li>
    <li>7 copy-paste prompts, step by step</li>
    <li>Time and tool cost estimates</li>
    <li>Pricing ranges</li>
    <li>Cold pitch and proposal</li>
    <li>Objection handling</li>
    <li>Delivery checklist</li>
  </ul>
  <div class="foot">David dos Santos · aimoneymaniac.com · youtube.com/@AI-MoneyManiac<br/>
  For education. Figures are estimates and typical ranges, not guarantees of income or results.</div>
</section>
"""

html = f"<!doctype html><html><head><meta charset='utf-8'><title>Build and Pitch Your First AI Website</title><style>{CSS}</style></head><body>{COVER}<main>{body}</main></body></html>"

OUT.parent.mkdir(parents=True, exist_ok=True)
with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page()
    page.set_content(html, wait_until="load")
    page.pdf(
        path=str(OUT),
        format="A4",
        print_background=True,
        display_header_footer=True,
        header_template="<span></span>",
        footer_template="<div style='width:100%;font-size:8px;color:#9ca3af;padding:0 18mm;display:flex;justify-content:space-between;font-family:Arial'><span>Build and Pitch Your First AI Website · AI Money Maniac</span><span class='pageNumber'></span></div>",
    )
    # Cover image for the website (kit preview)
    page.set_viewport_size({"width": 794, "height": 1123})
    page.set_content(f"<!doctype html><html><head><meta charset='utf-8'><style>{CSS} body{{margin:0}}</style></head><body>{COVER}</body></html>")
    page.screenshot(path=str(COVER_PNG), clip={"x": 0, "y": 0, "width": 794, "height": 1123})
    browser.close()

print(f"Wrote {OUT.relative_to(ROOT)} and {COVER_PNG.relative_to(ROOT)}")
