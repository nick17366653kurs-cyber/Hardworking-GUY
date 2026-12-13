"""Audit copied question wording against known official PDF text layers. Needs PyMuPDF and source checkouts in the private workspace (never part of deploy)."""
import json
from pathlib import Path
import re
import unicodedata
import fitz

SITE = Path(__file__).resolve().parent.parent
ROOT = SITE.parent
file_text = (SITE / "dist/exam-bank.js").read_text()
questions = json.loads(file_text.removeprefix("const BANK_EXAMS = ").strip().removesuffix(";"))["questions"]
sources = {
    "trust": ROOT / "original-trust/.sites-checkout/dist/sources",
    "control": ROOT / "original-control/.sites-checkout/sources",
}
control_codes = {45: "576567", 46: "605629", 47: "617841", 48: "647394", 49: "663412"}

def norm(s):
    return re.sub(r"[^0-9A-Za-z\u3400-\u9fff]", "", unicodedata.normalize("NFKC", s)).lower()

cache = {}
totals = dict.fromkeys(sources, 0)
failures = []
for q in questions:
    track = q["chapter"]
    if track not in sources:
        continue  # The credit source checkout contains text data, not published exam PDFs.
    slot = int(q["sourceId"].split("-")[-1])
    period = q["period"]
    key = (track, period, slot)
    if key not in cache:
        source = sources[track]
        if track == "trust":
            src = source / f"{period}-{'law' if slot == 1 else 'practice'}.pdf"
        else:
            src = next(source.glob(f"*-{control_codes[period]}-{slot}.pdf"))
        with fitz.open(src) as pdf:
            cache[key] = [norm(page.get_text(sort=False)) for page in pdf]
    text = "".join(cache[key][number - 1] for number in q["sourcePages"])
    fields = [q["prompt"], *q["options"]]
    missing = [index for index,field in enumerate(fields) if not norm(field) or norm(field) not in text]
    if missing:
        failures.append((q["id"], missing))
    totals[track] += 1
assert totals == {"trust": 650, "control": 650}, totals
assert not failures, failures[:30]
print("PASS: all 650 trust and 650 control questions match their source PDF text for question and 4 options after whitespace/punctuation normalization.")

