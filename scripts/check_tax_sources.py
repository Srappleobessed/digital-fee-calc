#!/usr/bin/env python3
"""
Automated Official Tax, Social Insurance & Platform Fee Website Monitor.
Fetches official government & payment provider pages, normalizes visible text,
computes SHA-256 digests, and flags any changed sources for review.
"""
import hashlib
import json
import pathlib
import re
import ssl
import sys
import urllib.request
from datetime import datetime, timezone

ROOT = pathlib.Path(__file__).resolve().parent.parent
SNAPSHOT_FILE = ROOT / "tax-monitor-snapshot.json"

SOURCES = [
    {"id": "US_IRS_2026", "country": "US", "name": "IRS Federal Income Tax Adjustments", "url": "https://www.irs.gov/newsroom/irs-provides-tax-inflation-adjustments-for-tax-year-2026"},
    {"id": "US_IRS_SE", "country": "US", "name": "IRS Self-Employment Tax", "url": "https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes"},
    {"id": "JP_NTA_2260", "country": "JP", "name": "国税庁 No.2260 所得税の税率", "url": "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm"},
    {"id": "JP_NENKIN", "country": "JP", "name": "日本年金機構 国民年金保険料", "url": "https://www.nenkin.go.jp/service/kokunen/hokenryo/hokenryo.html"},
    {"id": "DE_BMF", "country": "DE", "name": "BMF Steuerrechner", "url": "https://www.bmf-steuerrechner.de/"},
    {"id": "KR_NTS", "country": "KR", "name": "국세청 종합소득세 세율", "url": "https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?mi=2227&cntntsId=7667"},
    {"id": "ES_AEAT", "country": "ES", "name": "Agencia Tributaria (AEAT)", "url": "https://sede.agenciatributaria.gob.es/"},
    {"id": "IT_ADE", "country": "IT", "name": "Agenzia delle Entrate", "url": "https://www.agenziaentrate.gov.it/"},
    {"id": "FR_IMPOTS", "country": "FR", "name": "impots.gouv.fr", "url": "https://www.impots.gouv.fr/"},
    {"id": "FR_URSSAF", "country": "FR", "name": "URSSAF Auto-entrepreneur", "url": "https://www.autoentrepreneur.urssaf.fr/"},
    {"id": "AE_FTA", "country": "AE", "name": "UAE Federal Tax Authority", "url": "https://tax.gov.ae/"},
    {"id": "SG_IRAS", "country": "SG", "name": "Singapore IRAS Tax Rates", "url": "https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/tax-residency-and-tax-rates/individual-income-tax-rates"},
    {"id": "GB_GOV", "country": "GB", "name": "UK GOV.UK Income Tax Rates", "url": "https://www.gov.uk/income-tax-rates"},
    {"id": "AU_ATO", "country": "AU", "name": "Australia ATO Tax Rates", "url": "https://www.ato.gov.au/tax-rates-and-codes/tax-rates-australian-residents"},
    {"id": "NZ_IRD", "country": "NZ", "name": "New Zealand IRD Tax Rates", "url": "https://www.ird.govt.nz/income-tax/income-tax-for-individuals/tax-codes-and-tax-rates-for-individuals/tax-rates-for-individuals"},
    {"id": "TH_RD", "country": "TH", "name": "Thailand Revenue Department", "url": "https://www.rd.go.th/english/"},
    {"id": "CH_ESTV", "country": "CH", "name": "Switzerland ESTV Tax", "url": "https://swisstaxcalculator.estv.admin.ch/"},
    {"id": "PT_PF", "country": "PT", "name": "Portugal Portal das Finanças", "url": "https://info.portaldasfinancas.gov.pt/"},
    {"id": "CA_CRA", "country": "CA", "name": "Canada CRA Federal Tax Rates", "url": "https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/canadian-income-tax-rates-individuals-current-previous-years.html"},
    {"id": "FEE_GUMROAD", "country": "GLOBAL", "name": "Gumroad Pricing", "url": "https://gumroad.com/pricing"},
    {"id": "FEE_PAYHIP", "country": "GLOBAL", "name": "Payhip Pricing", "url": "https://payhip.com/pricing"},
    {"id": "FEE_STRIPE", "country": "GLOBAL", "name": "Stripe Pricing", "url": "https://stripe.com/pricing"},
    {"id": "FEE_PAYPAL", "country": "GLOBAL", "name": "PayPal US Business Fees", "url": "https://www.paypal.com/us/business/paypal-business-fees"},
    {"id": "FEE_BOOTH_JP", "country": "JP", "name": "BOOTH Fees (Japan)", "url": "https://booth.pm/"},
    {"id": "FEE_BASE_JP", "country": "JP", "name": "BASE Pricing (Japan)", "url": "https://thebase.com/"},
    {"id": "FEE_DIGISTORE_DE", "country": "DE", "name": "Digistore24 Pricing (DE/EU)", "url": "https://www.digistore24.com/"},
    {"id": "FEE_TOSS_KR", "country": "KR", "name": "Toss Payments (Korea)", "url": "https://www.tosspayments.com/"},
    {"id": "FEE_SATISPAY_IT", "country": "IT", "name": "Satispay Business (Italy)", "url": "https://www.satispay.com/"},
]

def normalize_html(raw: str) -> str:
    text = re.sub(r"<(script|style|noscript)[^>]*>.*?</\1>", " ", raw, flags=re.S | re.I)
    text = re.sub(r"<[^>]+>", " ", text)
    # Strip volatile numbers like timestamps/nonces while keeping tax rates & currency numbers
    text = re.sub(r"\s+", " ", text).strip()
    return text

def fetch_digest(url: str) -> dict:
    ctx = ssl.create_default_context()
    req = urllib.request.Request(
        url,
        headers={"User-Agent": "Mozilla/5.0 (compatible; 100tools-TaxMonitor/1.0; +https://payout-net-calc.100tools.workers.dev/)"}
    )
    try:
        with urllib.request.urlopen(req, context=ctx, timeout=15) as resp:
            body = resp.read().decode("utf-8", errors="replace")
            norm = normalize_html(body)
            # Extract percentage and numeric tax-rate tokens for low-noise change detection
            rate_tokens = " ".join(re.findall(r"\b\d{1,3}(?:[.,]\d{1,3})?%", norm)[:120])
            return {
                "status": resp.status,
                "last_modified": resp.headers.get("Last-Modified", ""),
                "etag": resp.headers.get("ETag", ""),
                "rates_hash": hashlib.sha256(rate_tokens.encode("utf-8")).hexdigest()[:16],
                "content_len": len(norm),
                "error": None,
            }
    except Exception as exc:
        return {"status": 0, "error": str(exc)[:140]}

def main():
    update_mode = "--update" in sys.argv
    prev = {}
    if SNAPSHOT_FILE.exists():
        prev = json.loads(SNAPSHOT_FILE.read_text(encoding="utf-8")).get("sources", {})

    current = {}
    changes = []
    checked_at = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

    for src in SOURCES:
        res = fetch_digest(src["url"])
        current[src["id"]] = {**src, **res}
        old = prev.get(src["id"])
        if old and res.get("status") == 200 and old.get("status") == 200:
            if res.get("rates_hash") != old.get("rates_hash"):
                changes.append({
                    "id": src["id"],
                    "country": src["country"],
                    "name": src["name"],
                    "url": src["url"],
                    "old_hash": old.get("rates_hash"),
                    "new_hash": res.get("rates_hash"),
                })

    if update_mode or not SNAPSHOT_FILE.exists():
        SNAPSHOT_FILE.write_text(
            json.dumps({"checked_at": checked_at, "sources": current}, ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8",
        )

    ok_count = sum(1 for v in current.values() if v.get("status") == 200)
    print(f"Checked {len(SOURCES)} official sources ({ok_count} HTTP 200) at {checked_at}")
    if changes:
        print("CHANGES_DETECTED=" + str(len(changes)))
        for ch in changes:
            print(f"- [{ch['country']}] {ch['name']}: {ch['url']} ({ch['old_hash']} -> {ch['new_hash']})")
        if not update_mode:
            sys.exit(2)
    else:
        print("NO_RATE_CHANGES_DETECTED")

if __name__ == "__main__":
    main()
