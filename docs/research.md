# Phase 1 Research & Monetization Spec — Digital Product Fee & Reverse Price Calculator

- **Last Verified Date**: 2026-12-10
- **Target Project / Subdomain**: `digital-fee-calc` (`https://digital-fee-calc.pages.dev`) — trademark-free generic name
- **Target Audience**: English-speaking indie creators, digital product sellers (ebooks, templates, Notion packs, code, art, courses), and freelancers calculating net payouts and reverse pricing.

## 1. Verified Official Fee Schedules

| Platform / Mode | Official Fee Formula | Currency / Notes | Official Source URL (Annual Audit) |
|---|---|---|---|
| **Gumroad — Direct Sale** | 10% + $0.50 platform fee + 2.9% + $0.30 credit card processing | Direct links/profile. Drops to 5% + $0.50 once monthly paid sales exceed $20,000. | https://gumroad.com/pricing <br> https://gumroad.com/help/article/66-gumroads-fees |
| **Gumroad — Discover** | 30% flat | Includes payment processing for marketplace discovery sales. | https://gumroad.com/help/article/66-gumroads-fees |
| **Lemon Squeezy (MoR)** | 5% + $0.50 base | +1.5% international, +1.5% PayPal, +0.5% subscription surcharges stack on base rate. | https://www.lemonsqueezy.com/pricing |
| **Payhip — Free Forever** | 5% platform fee + 2.9% + $0.30 card processing | $0/mo plan. Plus ($29/mo) is 2%; Pro ($99/mo) is 0%. | https://payhip.com/pricing |
| **Stripe — US Card** | 2.9% + $0.30 domestic | +1.5% international cards; +1.0% currency conversion. | https://stripe.com/pricing |
| **PayPal — US Commercial / Invoice** | 3.49% + $0.49 standard | +1.50% international surcharge (additional currency conversion spread applies if currencies differ). | https://www.paypal.com/us/business/paypal-business-fees |

## 2. Selected Monetization Funnel (Zero-Cost / `*.pages.dev` Compatible)

### Primary Affiliate Candidate (#1): Payhip Partner Program
- **Signup URL**: https://payhip.com/partner-program
- **Approval Barrier**: Free and open to anyone; no existing Payhip store or minimum traffic required; compatible with free subdomains.
- **Commission**: **50% recurring lifetime commission** on Payhip transaction fees and paid subscriptions (Plus $29/mo, Pro $99/mo), paid monthly via PayPal.
- **Conversion Hook**: Placed immediately beneath calculated payout results, showing the exact per-sale and per-100-sale dollar savings of switching from Gumroad's 10% + $0.50 platform fee to Payhip's 5% Free plan.

### Alternative Affiliate Candidate (#2): Systeme.io Affiliate Program
- **Signup URL**: https://systeme.io/start
- **Approval Barrier**: Instant auto-approval upon free account creation (affiliate ID generated automatically).
- **Commission**: **60% recurring lifetime commission** on subscriptions and marketplace products; 0% platform fee on digital product sales.

### Secondary Monetization: Ko-fi
- **Signup URL**: https://ko-fi.com/
- **Placement**: Clean, ad-free footer support block (`No ads, no tracking — Support on Ko-fi`).
