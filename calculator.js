(function (root) {
  "use strict";

  var CURRENCIES = {
    USD: { symbol: "$", code: "USD", decimals: 2, fxFromUsd: 1, coffeePrice: 5, defaultAmount: 50, sliderMin: 1, sliderMax: 500, sliderStep: 1, quickAmounts: [10, 29, 49, 99, 250], defaultGoal: 1000, goalPresets: [500, 1000, 3000, 5000] },
    JPY: { symbol: "¥", code: "JPY", decimals: 0, fxFromUsd: 150, coffeePrice: 600, defaultAmount: 5000, sliderMin: 500, sliderMax: 50000, sliderStep: 500, quickAmounts: [1000, 3000, 5000, 10000, 30000], defaultGoal: 150000, goalPresets: [100000, 300000, 500000, 1000000] },
    EUR: { symbol: "€", code: "EUR", decimals: 2, fxFromUsd: 0.92, coffeePrice: 4.5, defaultAmount: 49, sliderMin: 1, sliderMax: 500, sliderStep: 1, quickAmounts: [10, 29, 49, 99, 250], defaultGoal: 1000, goalPresets: [500, 1000, 3000, 5000] },
    GBP: { symbol: "£", code: "GBP", decimals: 2, fxFromUsd: 0.79, coffeePrice: 4, defaultAmount: 39, sliderMin: 1, sliderMax: 500, sliderStep: 1, quickAmounts: [10, 25, 49, 99, 250], defaultGoal: 1000, goalPresets: [500, 1000, 3000, 5000] },
    AUD: { symbol: "A$", code: "AUD", decimals: 2, fxFromUsd: 1.54, coffeePrice: 6, defaultAmount: 59, sliderMin: 1, sliderMax: 500, sliderStep: 1, quickAmounts: [15, 39, 59, 129, 300], defaultGoal: 1500, goalPresets: [500, 1500, 4000, 7000] },
    NZD: { symbol: "NZ$", code: "NZD", decimals: 2, fxFromUsd: 1.68, coffeePrice: 6, defaultAmount: 59, sliderMin: 1, sliderMax: 500, sliderStep: 1, quickAmounts: [15, 39, 59, 129, 300], defaultGoal: 1500, goalPresets: [500, 1500, 4000, 7000] },
    CAD: { symbol: "CA$", code: "CAD", decimals: 2, fxFromUsd: 1.38, coffeePrice: 6, defaultAmount: 59, sliderMin: 1, sliderMax: 500, sliderStep: 1, quickAmounts: [15, 39, 59, 129, 300], defaultGoal: 1500, goalPresets: [500, 1500, 4000, 7000] },
    CHF: { symbol: "CHF ", code: "CHF", decimals: 2, fxFromUsd: 0.88, coffeePrice: 5.5, defaultAmount: 49, sliderMin: 1, sliderMax: 500, sliderStep: 1, quickAmounts: [10, 29, 49, 99, 250], defaultGoal: 1000, goalPresets: [500, 1000, 3000, 5000] },
    SGD: { symbol: "S$", code: "SGD", decimals: 2, fxFromUsd: 1.34, coffeePrice: 6, defaultAmount: 59, sliderMin: 1, sliderMax: 500, sliderStep: 1, quickAmounts: [15, 39, 59, 129, 300], defaultGoal: 1500, goalPresets: [500, 1500, 4000, 7000] },
    AED: { symbol: "AED ", code: "AED", decimals: 2, fxFromUsd: 3.67, coffeePrice: 20, defaultAmount: 199, sliderMin: 10, sliderMax: 2000, sliderStep: 10, quickAmounts: [50, 99, 199, 499, 999], defaultGoal: 5000, goalPresets: [2000, 5000, 15000, 30000] },
    THB: { symbol: "฿", code: "THB", decimals: 0, fxFromUsd: 35, coffeePrice: 90, defaultAmount: 1500, sliderMin: 100, sliderMax: 20000, sliderStep: 100, quickAmounts: [300, 990, 1500, 3500, 9900], defaultGoal: 40000, goalPresets: [20000, 50000, 100000, 200000] },
    KRW: { symbol: "₩", code: "KRW", decimals: 0, fxFromUsd: 1400, coffeePrice: 5500, defaultAmount: 50000, sliderMin: 5000, sliderMax: 500000, sliderStep: 5000, quickAmounts: [10000, 30000, 50000, 100000, 300000], defaultGoal: 1500000, goalPresets: [1000000, 3000000, 5000000, 10000000] }
  };

  var LANG_TO_CURRENCY = {
    en: "USD",
    ja: "JPY",
    de: "EUR",
    ko: "KRW",
    es: "EUR",
    it: "EUR",
    fr: "EUR",
    pt: "EUR",
    th: "THB",
    ar: "AED"
  };

  var TAX_SLIDER_CFG = {
    US: { max: 300000, step: 2500 },
    JP: { max: 25000000, step: 200000 },
    GB: { max: 200000, step: 2000 },
    AU: { max: 300000, step: 2500 },
    NZ: { max: 250000, step: 2000 },
    CA: { max: 300000, step: 2500 },
    SG: { max: 500000, step: 5000 },
    AE: { max: 1500000, step: 15000 },
    CH: { max: 300000, step: 2500 },
    DE: { max: 200000, step: 2000 },
    FR: { max: 200000, step: 2000 },
    ES: { max: 180000, step: 2000 },
    IT: { max: 180000, step: 2000 },
    PT: { max: 150000, step: 2000 },
    KR: { max: 250000000, step: 2000000 },
    TH: { max: 6000000, step: 50000 }
  };

  var MARKET_ALIASES = {
    US: ["us", "usa", "united states", "america", "アメリカ", "米国", "미국", "estados unidos", "stati uniti", "etats-unis", "états-unis", "vereinigte staaten"],
    JP: ["jp", "japan", "nihon", "日本", "일본", "japon", "japón", "giappone"],
    GB: ["gb", "uk", "united kingdom", "britain", "england", "scotland", "london", "イギリス", "英国", "영국", "reino unido", "regno unito", "royaume-uni", "großbritannien"],
    AU: ["au", "australia", "sydney", "melbourne", "cairns", "オーストラリア", "豪州", "호주", "australie", "australien"],
    NZ: ["nz", "new zealand", "auckland", "ニュージーランド", "뉴질랜드", "nueva zelanda", "nuova zelanda", "nouvelle-zélande", "neuseeland"],
    CA: ["ca", "canada", "toronto", "vancouver", "quebec", "カナダ", "캐나다", "canadá", "kanada"],
    SG: ["sg", "singapore", "シンガポール", "싱가포르", "singapur", "singapour"],
    AE: ["ae", "uae", "dubai", "abu dhabi", "ドバイ", "アラブ", "두바이", "dubái", "dubaï", "vae"],
    CH: ["ch", "switzerland", "swiss", "schweiz", "suisse", "svizzera", "zug", "zurich", "zürich", "geneva", "スイス", "스위스", "suiza"],
    DE: ["de", "germany", "deutschland", "berlin", "munich", "ドイツ", "독일", "alemania", "germania", "allemagne", "dach"],
    FR: ["fr", "france", "paris", "フランス", "프랑스", "francia", "frankreich"],
    ES: ["es", "spain", "espana", "españa", "madrid", "barcelona", "スペイン", "스페인", "spagna", "espagne", "spanien"],
    IT: ["it", "italy", "italia", "milano", "roma", "イタリア", "이탈리아", "italie", "italien"],
    PT: ["pt", "portugal", "lisbon", "lisboa", "madeira", "ポルトガル", "포르투갈", "portogallo"],
    KR: ["kr", "korea", "south korea", "seoul", "韓国", "한국", "대한민국", "corea", "coree", "corée", "südkorea", "suedkorea"],
    TH: ["th", "thailand", "bangkok", "タイ", "태국", "tailandia", "thaïlande"]
  };

  var COUNTRY_TO_CURRENCY = {
    US: "USD", JP: "JPY", GB: "GBP", AU: "AUD", NZ: "NZD", CA: "CAD",
    SG: "SGD", AE: "AED", CH: "CHF", DE: "EUR", FR: "EUR", ES: "EUR",
    IT: "EUR", PT: "EUR", KR: "KRW", TH: "THB"
  };

  var ALL_COUNTRIES = ["GLOBAL", "US", "JP", "GB", "AU", "NZ", "CA", "SG", "AE", "CH", "DE", "FR", "ES", "IT", "PT", "KR", "TH"];

  var PRESETS = {
    gumroad_direct: {
      id: "gumroad_direct",
      shortName: "Gumroad Direct",
      badge: "Global",
      nativeCurrency: "USD",
      countries: ALL_COUNTRIES,
      formulaText: "10% + $0.50 + 2.9% + $0.30",
      name: "Gumroad Direct (10% + $0.50 + card)",
      platformLabel: "Gumroad (10% + $0.50)",
      procLabel: "Card processing (2.9% + $0.30)",
      platformPct: 0.10,
      platformFixed: 0.50,
      procPct: 0.029,
      procFixed: 0.30,
      addons: [
        { id: "intl_card", label: "International card / PayPal (+1.5% est.)", target: "proc", pct: 0.015 }
      ],
      note: "10% + $0.50 platform cut plus standard card processing (~2.9% + $0.30)."
    },
    gumroad_discover: {
      id: "gumroad_discover",
      shortName: "Gumroad Discover",
      badge: "Global",
      nativeCurrency: "USD",
      countries: ALL_COUNTRIES,
      formulaText: "30% flat",
      name: "Gumroad Discover (30% flat)",
      platformLabel: "Gumroad Discover (30% all-in)",
      procLabel: "Card processing (included)",
      platformPct: 0.30,
      platformFixed: 0.00,
      procPct: 0.00,
      procFixed: 0.00,
      addons: [],
      note: "Flat 30% all-in when buyers find you through Gumroad Discover."
    },
    gumroad_volume: {
      id: "gumroad_volume",
      shortName: "Gumroad >$20k",
      badge: "Global",
      nativeCurrency: "USD",
      countries: ALL_COUNTRIES,
      formulaText: "5% + $0.50 + 2.9% + $0.30",
      name: "Gumroad >$20k/mo (5% + $0.50 + card)",
      platformLabel: "Gumroad volume tier (5% + $0.50)",
      procLabel: "Card processing (2.9% + $0.30)",
      platformPct: 0.05,
      platformFixed: 0.50,
      procPct: 0.029,
      procFixed: 0.30,
      addons: [
        { id: "intl_card", label: "International card / PayPal (+1.5% est.)", target: "proc", pct: 0.015 }
      ],
      note: "Unlocks once your monthly paid sales cross $20,000."
    },
    lemonsqueezy: {
      id: "lemonsqueezy",
      shortName: "Lemon Squeezy",
      badge: "Global",
      nativeCurrency: "USD",
      countries: ALL_COUNTRIES,
      formulaText: "5% + $0.50 (MoR)",
      name: "Lemon Squeezy (5% + $0.50)",
      platformLabel: "Lemon Squeezy MoR",
      procLabel: "Processing (included)",
      platformPct: 0.05,
      platformFixed: 0.50,
      procPct: 0.00,
      procFixed: 0.00,
      addons: [
        { id: "ls_intl", label: "Outside US (+1.5%)", target: "platform", pct: 0.015 },
        { id: "ls_paypal", label: "PayPal checkout (+1.5%)", target: "platform", pct: 0.015 },
        { id: "ls_sub", label: "Subscription (+0.5%)", target: "platform", pct: 0.005 }
      ],
      note: "5% + $0.50 base (Merchant of Record). Surcharges stack below."
    },
    payhip_free: {
      id: "payhip_free",
      shortName: "Payhip Free",
      badge: "Global",
      nativeCurrency: "USD",
      countries: ALL_COUNTRIES,
      formulaText: "5% + 2.9% + $0.30",
      name: "Payhip Free (5% + card)",
      platformLabel: "Payhip (5%)",
      procLabel: "Card processing (2.9% + $0.30)",
      platformPct: 0.05,
      platformFixed: 0.00,
      procPct: 0.029,
      procFixed: 0.30,
      addons: [
        { id: "ph_paypal", label: "PayPal checkout (+0.59%, +$0.19)", target: "proc", pct: 0.0059, fixed: 0.19 }
      ],
      note: "$0/month, 5% platform cut plus standard Stripe or PayPal."
    },
    // US local
    stripe_us: {
      id: "stripe_us",
      shortName: "Stripe US",
      badge: "US",
      nativeCurrency: "USD",
      countries: ["US"],
      formulaText: "2.9% + $0.30",
      name: "Stripe US Card (2.9% + $0.30)",
      platformLabel: "Platform fee (none)",
      procLabel: "Stripe US card fee",
      platformPct: 0.00,
      platformFixed: 0.00,
      procPct: 0.029,
      procFixed: 0.30,
      addons: [
        { id: "st_intl", label: "International card (+1.5%)", target: "proc", pct: 0.015 },
        { id: "st_fx", label: "Currency conversion (+1.0%)", target: "proc", pct: 0.01 }
      ],
      note: "US domestic card rate (2.9% + $0.30). Optional international & FX surcharges."
    },
    paypal_us: {
      id: "paypal_us",
      shortName: "PayPal US",
      badge: "US",
      nativeCurrency: "USD",
      countries: ["US"],
      formulaText: "3.49% + $0.49",
      name: "PayPal US Commercial (3.49% + $0.49)",
      platformLabel: "Platform fee (none)",
      procLabel: "PayPal US commercial fee",
      platformPct: 0.00,
      platformFixed: 0.00,
      procPct: 0.0349,
      procFixed: 0.49,
      addons: [
        { id: "pp_intl", label: "International buyer (+1.50%)", target: "proc", pct: 0.015 }
      ],
      note: "US PayPal Checkout / Invoicing commercial rate (3.49% + $0.49)."
    },
    square_us: {
      id: "square_us",
      shortName: "Square US",
      badge: "US",
      nativeCurrency: "USD",
      countries: ["US"],
      formulaText: "2.9% + $0.30",
      name: "Square US Online (2.9% + $0.30)",
      platformLabel: "Platform fee (none)",
      procLabel: "Square online card fee",
      platformPct: 0.00,
      platformFixed: 0.00,
      procPct: 0.029,
      procFixed: 0.30,
      addons: [],
      note: "Square US standard online / payment link processing rate."
    },
    // Japan local
    stripe_jp: {
      id: "stripe_jp",
      shortName: "Stripe Japan",
      badge: "JP",
      nativeCurrency: "JPY",
      countries: ["JP"],
      formulaText: "3.6% + ¥0",
      name: "Stripe Japan (3.6%, no fixed fee)",
      platformLabel: "Platform fee (none)",
      procLabel: "Stripe Japan card (3.6%)",
      platformPct: 0.00,
      platformFixed: 0,
      procPct: 0.036,
      procFixed: 0,
      addons: [
        { id: "jp_konbini", label: "JCB / Intl FX conversion (+2.0% est.)", target: "proc", pct: 0.02 }
      ],
      note: "Stripe Japan domestic Visa/Mastercard/Amex rate is a flat 3.6% with ¥0 fixed fee."
    },
    paypal_jp: {
      id: "paypal_jp",
      shortName: "PayPal Japan",
      badge: "JP",
      nativeCurrency: "JPY",
      countries: ["JP"],
      formulaText: "3.6% + ¥40",
      name: "PayPal Japan Commercial (3.6% + ¥40)",
      platformLabel: "Platform fee (none)",
      procLabel: "PayPal Japan (3.6% + ¥40)",
      platformPct: 0.00,
      platformFixed: 0,
      procPct: 0.036,
      procFixed: 40,
      addons: [
        { id: "pp_jp_intl", label: "Cross-border buyer (+0.5%)", target: "proc", pct: 0.005 }
      ],
      note: "PayPal Japan standard domestic commercial rate: 3.6% + ¥40 per transaction."
    },
    booth_jp: {
      id: "booth_jp",
      shortName: "BOOTH (JP)",
      badge: "JP",
      nativeCurrency: "JPY",
      countries: ["JP"],
      formulaText: "5.6% + ¥45",
      name: "BOOTH / pixiv (5.6% + ¥45)",
      platformLabel: "BOOTH service fee (5.6% + ¥45)",
      procLabel: "Payment processing (included)",
      platformPct: 0.056,
      platformFixed: 45,
      procPct: 0.00,
      procFixed: 0,
      addons: [],
      note: "Japan's #1 indie digital download store (BOOTH): flat 5.6% + ¥45 all-in (2025/2026 official rate)."
    },
    base_jp: {
      id: "base_jp",
      shortName: "BASE (JP)",
      badge: "JP",
      nativeCurrency: "JPY",
      countries: ["JP"],
      formulaText: "3% + 3.6% + ¥40",
      name: "BASE Standard (6.6% + ¥40)",
      platformLabel: "BASE service fee (3.0%)",
      procLabel: "BASE payment fee (3.6% + ¥40)",
      platformPct: 0.03,
      platformFixed: 0,
      procPct: 0.036,
      procFixed: 40,
      addons: [
        { id: "base_altpay", label: "PayPay / Amazon Pay / PayPal (+1.0%)", target: "proc", pct: 0.01 }
      ],
      note: "BASE Standard ($0/mo): 3% service fee + 3.6% + ¥40 payment processing = 6.6% + ¥40."
    },
    // EU / Germany / Spain / Italy / France shared EEA card rail
    stripe_eu: {
      id: "stripe_eu",
      shortName: "Stripe EEA (EU)",
      badge: "EU",
      nativeCurrency: "EUR",
      countries: ["DE", "ES", "IT", "FR", "PT"],
      formulaText: "1.5% + €0.25",
      name: "Stripe Europe EEA Card (1.5% + €0.25)",
      platformLabel: "Platform fee (none)",
      procLabel: "Stripe EEA card (1.5% + €0.25)",
      platformPct: 0.00,
      platformFixed: 0,
      procPct: 0.015,
      procFixed: 0.25,
      addons: [
        { id: "eu_uk", label: "UK card (+1.0% -> 2.5%)", target: "proc", pct: 0.01 },
        { id: "eu_non_eea", label: "Non-EEA card (+1.65% -> 3.15%)", target: "proc", pct: 0.0165 }
      ],
      note: "Standard EEA Visa/Mastercard/Cartes Bancaires rate in DE, ES, IT, FR: 1.5% + €0.25."
    },
    // Germany local
    paypal_de: {
      id: "paypal_de",
      shortName: "PayPal DE",
      badge: "DE",
      nativeCurrency: "EUR",
      countries: ["DE"],
      formulaText: "2.99% + €0.39",
      name: "PayPal Germany (2.99% + €0.39)",
      platformLabel: "Platform fee (none)",
      procLabel: "PayPal DE (2.99% + €0.39)",
      platformPct: 0.00,
      platformFixed: 0,
      procPct: 0.0299,
      procFixed: 0.39,
      addons: [
        { id: "pp_de_non_eea", label: "Outside EEA (+1.99%)", target: "proc", pct: 0.0199 }
      ],
      note: "PayPal Germany standard commercial checkout rate (2.99% + €0.39 within EEA)."
    },
    digistore24_de: {
      id: "digistore24_de",
      shortName: "Digistore24",
      badge: "DE",
      nativeCurrency: "EUR",
      countries: ["DE", "ES", "IT", "FR", "US"],
      formulaText: "7.9% + €1.00 (MoR)",
      name: "Digistore24 Europe MoR (7.9% + €1.00)",
      platformLabel: "Digistore24 MoR (7.9% + €1.00)",
      procLabel: "Processing & VAT (included)",
      platformPct: 0.079,
      platformFixed: 1.00,
      procPct: 0.00,
      procFixed: 0,
      addons: [],
      note: "Popular DACH/EU digital product Merchant of Record: 7.9% + €1.00 all-in (4.9% on amount over €400)."
    },
    // South Korea local
    toss_kr_micro: {
      id: "toss_kr_micro",
      shortName: "Toss Payments (영세)",
      badge: "KR",
      nativeCurrency: "KRW",
      countries: ["KR"],
      formulaText: "0.75% card",
      name: "Toss Payments Micro-Biz (0.75%, ≤₩300M/yr)",
      platformLabel: "Platform fee (none)",
      procLabel: "Toss PG card (0.75% 영세)",
      platformPct: 0.00,
      platformFixed: 0,
      procPct: 0.0075,
      procFixed: 0,
      addons: [
        { id: "kr_vat", label: "Include 10% VAT on PG fee (+0.08%)", target: "proc", pct: 0.0008 }
      ],
      note: "Korea preferential micro-merchant card PG rate (annual revenue ≤₩300M, ~0.64%–0.79%)."
    },
    toss_kr_std: {
      id: "toss_kr_std",
      shortName: "Toss Payments (일반)",
      badge: "KR",
      nativeCurrency: "KRW",
      countries: ["KR"],
      formulaText: "2.05% card",
      name: "Toss Payments Standard PG (2.05%)",
      platformLabel: "Platform fee (none)",
      procLabel: "Toss PG card (2.05% 일반)",
      platformPct: 0.00,
      platformFixed: 0,
      procPct: 0.0205,
      procFixed: 0,
      addons: [
        { id: "kr_vat_std", label: "Include 10% VAT on PG fee (+0.21%)", target: "proc", pct: 0.0021 }
      ],
      note: "Standard Korean online PG card rate (~2.01%–2.08% excl. VAT for general merchants >₩3B)."
    },
    naver_smartstore_kr: {
      id: "naver_smartstore_kr",
      shortName: "Naver Smart Store",
      badge: "KR",
      nativeCurrency: "KRW",
      countries: ["KR"],
      formulaText: "2.73% + 1.98%",
      name: "Naver Smart Store (2.73% + 1.98% 영세)",
      platformLabel: "Smart Store sales fee (2.73%)",
      procLabel: "NaverPay order mgmt (1.98% 영세)",
      platformPct: 0.0273,
      platformFixed: 0,
      procPct: 0.0198,
      procFixed: 0,
      addons: [
        { id: "naver_std_tier", label: "General merchant tier (+1.65% -> 3.63% NaverPay)", target: "proc", pct: 0.0165 },
        { id: "naver_mkt_link", label: "Seller marketing link discount (-1.82% -> 0.91%)", target: "platform", pct: -0.0182 }
      ],
      note: "2026 Naver Smart Store structure: 2.73% base sales fee + 1.98% (영세) to 3.63% (일반) NaverPay fee."
    },
    // Spain local
    paypal_es: {
      id: "paypal_es",
      shortName: "PayPal ES",
      badge: "ES",
      nativeCurrency: "EUR",
      countries: ["ES"],
      formulaText: "2.90% + €0.35",
      name: "PayPal Spain (2.90% + €0.35)",
      platformLabel: "Platform fee (none)",
      procLabel: "PayPal Spain (2.90% + €0.35)",
      platformPct: 0.00,
      platformFixed: 0,
      procPct: 0.029,
      procFixed: 0.35,
      addons: [
        { id: "pp_es_non_eea", label: "Outside EEA (+1.99%)", target: "proc", pct: 0.0199 }
      ],
      note: "PayPal Spain commercial checkout rate (2.90% + €0.35 within EEA)."
    },
    hotmart_es: {
      id: "hotmart_es",
      shortName: "Hotmart",
      badge: "ES",
      nativeCurrency: "EUR",
      countries: ["ES", "IT", "FR", "US"],
      formulaText: "9.9% + €1.00 (MoR)",
      name: "Hotmart Digital Products (9.9% + €1.00)",
      platformLabel: "Hotmart all-in fee (9.9% + €1.00)",
      procLabel: "Payment processing (included)",
      platformPct: 0.099,
      platformFixed: 1.00,
      procPct: 0.00,
      procFixed: 0,
      addons: [],
      note: "Leading Spanish / LatAm digital course & ebook platform: 9.9% + €1.00 per sale all-in."
    },
    // Italy local
    paypal_it: {
      id: "paypal_it",
      shortName: "PayPal IT",
      badge: "IT",
      nativeCurrency: "EUR",
      countries: ["IT"],
      formulaText: "3.40% + €0.35",
      name: "PayPal Italy (3.40% + €0.35)",
      platformLabel: "Platform fee (none)",
      procLabel: "PayPal Italy (3.40% + €0.35)",
      platformPct: 0.00,
      platformFixed: 0,
      procPct: 0.034,
      procFixed: 0.35,
      addons: [
        { id: "pp_it_non_eea", label: "Outside EEA (+1.99%)", target: "proc", pct: 0.0199 }
      ],
      note: "PayPal Italy standard commercial checkout rate (3.40% + €0.35 within EEA)."
    },
    satispay_it: {
      id: "satispay_it",
      shortName: "Satispay (IT)",
      badge: "IT",
      nativeCurrency: "EUR",
      countries: ["IT"],
      formulaText: "1.0% flat",
      name: "Satispay Business Italy (1.0% flat)",
      platformLabel: "Platform fee (none)",
      procLabel: "Satispay Business (1.0%)",
      platformPct: 0.00,
      platformFixed: 0,
      procPct: 0.01,
      procFixed: 0,
      addons: [],
      note: "Popular Italian mobile payment app: 1% commission (€0 monthly fee; 0% on transactions under €10)."
    },
    // France local
    paypal_fr: {
      id: "paypal_fr",
      shortName: "PayPal FR",
      badge: "FR",
      nativeCurrency: "EUR",
      countries: ["FR"],
      formulaText: "2.90% + €0.35",
      name: "PayPal France (2.90% + €0.35)",
      platformLabel: "Platform fee (none)",
      procLabel: "PayPal France (2.90% + €0.35)",
      platformPct: 0.00,
      platformFixed: 0,
      procPct: 0.029,
      procFixed: 0.35,
      addons: [
        { id: "pp_fr_non_eea", label: "Outside EEA (+1.99%)", target: "proc", pct: 0.0199 }
      ],
      note: "PayPal France standard commercial checkout rate (2.90% + €0.35 within EEA)."
    },
    sumup_fr: {
      id: "sumup_fr",
      shortName: "SumUp Online (EU)",
      badge: "FR",
      nativeCurrency: "EUR",
      countries: ["FR", "DE", "IT", "ES", "PT", "GB", "CH"],
      formulaText: "2.5% flat",
      name: "SumUp Payment Links EU (2.5% flat)",
      platformLabel: "Platform fee (none)",
      procLabel: "SumUp online (2.5%)",
      platformPct: 0.00,
      platformFixed: 0,
      procPct: 0.025,
      procFixed: 0,
      addons: [],
      note: "Flat 2.5% remote payment link / online invoice fee across France, Germany, Italy & Spain (€0 fixed)."
    },
    // Dubai / UAE local
    stripe_ae: {
      id: "stripe_ae",
      shortName: "Stripe UAE",
      badge: "AE",
      nativeCurrency: "AED",
      countries: ["AE"],
      formulaText: "2.9% + AED 1.00",
      name: "Stripe UAE Domestic Card (2.9% + AED 1.00)",
      platformLabel: "Platform fee (none)",
      procLabel: "Stripe UAE (2.9% + AED 1)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.029, procFixed: 1.00,
      addons: [{ id: "ae_intl", label: "International card (+1.0%)", target: "proc", pct: 0.01 }],
      note: "Stripe UAE standard domestic card rate: 2.9% + AED 1.00."
    },
    paytabs_ae: {
      id: "paytabs_ae",
      shortName: "PayTabs / Telr (UAE)",
      badge: "AE",
      nativeCurrency: "AED",
      countries: ["AE"],
      formulaText: "2.85% + AED 1.00",
      name: "PayTabs / MENA Gateway (2.85% + AED 1.00)",
      platformLabel: "Platform fee (none)",
      procLabel: "PayTabs UAE (2.85% + AED 1)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.0285, procFixed: 1.00,
      addons: [],
      note: "Popular UAE / GCC local payment gateway standard card rate (~2.85% + AED 1)."
    },
    // Singapore local
    stripe_sg: {
      id: "stripe_sg",
      shortName: "Stripe Singapore",
      badge: "SG",
      nativeCurrency: "SGD",
      countries: ["SG"],
      formulaText: "3.4% + S$0.50",
      name: "Stripe Singapore Card (3.4% + S$0.50)",
      platformLabel: "Platform fee (none)",
      procLabel: "Stripe SG (3.4% + S$0.50)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.034, procFixed: 0.50,
      addons: [{ id: "sg_intl", label: "International / FX (+2.0%)", target: "proc", pct: 0.02 }],
      note: "Stripe Singapore standard domestic card rate: 3.4% + S$0.50."
    },
    paynow_sg: {
      id: "paynow_sg",
      shortName: "PayNow (SG)",
      badge: "SG",
      nativeCurrency: "SGD",
      countries: ["SG"],
      formulaText: "1.3% flat",
      name: "PayNow via Stripe SG (1.3%)",
      platformLabel: "Platform fee (none)",
      procLabel: "PayNow SG (1.3%)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.013, procFixed: 0,
      addons: [],
      note: "Instant Singapore QR bank transfer via Stripe PayNow (~1.3%, no fixed fee)."
    },
    paypal_sg: {
      id: "paypal_sg",
      shortName: "PayPal SG",
      badge: "SG",
      nativeCurrency: "SGD",
      countries: ["SG"],
      formulaText: "3.9% + S$0.50",
      name: "PayPal Singapore (3.9% + S$0.50)",
      platformLabel: "Platform fee (none)",
      procLabel: "PayPal SG (3.9% + S$0.50)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.039, procFixed: 0.50,
      addons: [],
      note: "PayPal Singapore standard domestic merchant checkout rate."
    },
    // UK local
    stripe_gb: {
      id: "stripe_gb",
      shortName: "Stripe UK",
      badge: "GB",
      nativeCurrency: "GBP",
      countries: ["GB"],
      formulaText: "1.5% + £0.20",
      name: "Stripe UK Domestic Card (1.5% + £0.20)",
      platformLabel: "Platform fee (none)",
      procLabel: "Stripe UK (1.5% + £0.20)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.015, procFixed: 0.20,
      addons: [
        { id: "gb_eea", label: "EEA card (+1.0% -> 2.5%)", target: "proc", pct: 0.01 },
        { id: "gb_intl", label: "Non-EEA card (+1.75% -> 3.25%)", target: "proc", pct: 0.0175 }
      ],
      note: "Stripe UK standard domestic card rate: 1.5% + £0.20."
    },
    paypal_gb: {
      id: "paypal_gb",
      shortName: "PayPal UK",
      badge: "GB",
      nativeCurrency: "GBP",
      countries: ["GB"],
      formulaText: "2.9% + £0.30",
      name: "PayPal UK Commercial (2.9% + £0.30)",
      platformLabel: "Platform fee (none)",
      procLabel: "PayPal UK (2.9% + £0.30)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.029, procFixed: 0.30,
      addons: [{ id: "pp_gb_intl", label: "International buyer (+1.99%)", target: "proc", pct: 0.0199 }],
      note: "PayPal UK standard commercial checkout rate: 2.9% + £0.30."
    },
    // Australia local
    stripe_au: {
      id: "stripe_au",
      shortName: "Stripe AU",
      badge: "AU",
      nativeCurrency: "AUD",
      countries: ["AU"],
      formulaText: "1.65% + A$0.30",
      name: "Stripe Australia Domestic (1.65% + A$0.30)",
      platformLabel: "Platform fee (none)",
      procLabel: "Stripe AU (1.65% + A$0.30)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.0165, procFixed: 0.30,
      addons: [{ id: "au_intl", label: "International card (+1.85% -> 3.5%)", target: "proc", pct: 0.0185 }],
      note: "Stripe Australia 2026 domestic card rate: 1.65% + A$0.30."
    },
    paypal_au: {
      id: "paypal_au",
      shortName: "PayPal AU",
      badge: "AU",
      nativeCurrency: "AUD",
      countries: ["AU"],
      formulaText: "2.6% + A$0.30",
      name: "PayPal Australia Commercial (2.6% + A$0.30)",
      platformLabel: "Platform fee (none)",
      procLabel: "PayPal AU (2.6% + A$0.30)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.026, procFixed: 0.30,
      addons: [{ id: "pp_au_intl", label: "International buyer (+1.0%)", target: "proc", pct: 0.01 }],
      note: "PayPal Australia domestic commercial rate: 2.6% + A$0.30."
    },
    // New Zealand local
    stripe_nz: {
      id: "stripe_nz",
      shortName: "Stripe NZ",
      badge: "NZ",
      nativeCurrency: "NZD",
      countries: ["NZ"],
      formulaText: "2.65% + NZ$0.30",
      name: "Stripe New Zealand (2.65% + NZ$0.30)",
      platformLabel: "Platform fee (none)",
      procLabel: "Stripe NZ (2.65% + NZ$0.30)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.0265, procFixed: 0.30,
      addons: [{ id: "nz_intl", label: "International card (+1.0%)", target: "proc", pct: 0.01 }],
      note: "Stripe New Zealand domestic card rate: 2.65% + NZ$0.30."
    },
    paypal_nz: {
      id: "paypal_nz",
      shortName: "PayPal NZ",
      badge: "NZ",
      nativeCurrency: "NZD",
      countries: ["NZ"],
      formulaText: "3.4% + NZ$0.45",
      name: "PayPal New Zealand (3.4% + NZ$0.45)",
      platformLabel: "Platform fee (none)",
      procLabel: "PayPal NZ (3.4% + NZ$0.45)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.034, procFixed: 0.45,
      addons: [],
      note: "PayPal New Zealand standard commercial rate: 3.4% + NZ$0.45."
    },
    // Thailand local
    stripe_th: {
      id: "stripe_th",
      shortName: "Stripe Thailand",
      badge: "TH",
      nativeCurrency: "THB",
      countries: ["TH"],
      formulaText: "3.65% + ฿10",
      name: "Stripe Thailand Card (3.65% + ฿10)",
      platformLabel: "Platform fee (none)",
      procLabel: "Stripe TH (3.65% + ฿10)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.0365, procFixed: 10,
      addons: [{ id: "th_vat", label: "7% Thai VAT on processing fee (+0.26%)", target: "proc", pct: 0.0026 }],
      note: "Stripe Thailand domestic card rate: 3.65% + ฿10 (excl. 7% VAT on fee)."
    },
    promptpay_th: {
      id: "promptpay_th",
      shortName: "PromptPay (TH)",
      badge: "TH",
      nativeCurrency: "THB",
      countries: ["TH"],
      formulaText: "1.65% flat",
      name: "PromptPay Thailand via Stripe (1.65%)",
      platformLabel: "Platform fee (none)",
      procLabel: "PromptPay QR (1.65%)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.0165, procFixed: 0,
      addons: [],
      note: "Thailand's ubiquitous instant QR transfer (PromptPay) via Stripe: 1.65% flat."
    },
    // Switzerland local
    stripe_ch: {
      id: "stripe_ch",
      shortName: "Stripe Switzerland",
      badge: "CH",
      nativeCurrency: "CHF",
      countries: ["CH"],
      formulaText: "2.9% + CHF 0.30",
      name: "Stripe Switzerland Card (2.9% + CHF 0.30)",
      platformLabel: "Platform fee (none)",
      procLabel: "Stripe CH (2.9% + CHF 0.30)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.029, procFixed: 0.30,
      addons: [{ id: "ch_intl", label: "Non-CH / FX (+1.5%)", target: "proc", pct: 0.015 }],
      note: "Stripe Switzerland standard domestic card rate: 2.9% + CHF 0.30."
    },
    twint_ch: {
      id: "twint_ch",
      shortName: "TWINT (CH)",
      badge: "CH",
      nativeCurrency: "CHF",
      countries: ["CH"],
      formulaText: "1.3% flat (est.)",
      name: "TWINT Switzerland (~1.3% Direct Merchant)",
      platformLabel: "Platform fee (none)",
      procLabel: "TWINT CH (~1.3%)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.013, procFixed: 0,
      addons: [{ id: "twint_psp", label: "Via third-party PSP (+1.2% -> 2.5%)", target: "proc", pct: 0.012 }],
      note: "Switzerland's #1 mobile payment app (~1.3% direct acquiring; ~2.5% via gateways)."
    },
    // Portugal local
    mbway_pt: {
      id: "mbway_pt",
      shortName: "MB WAY (PT)",
      badge: "PT",
      nativeCurrency: "EUR",
      countries: ["PT"],
      formulaText: "1.5% + €0.25",
      name: "MB WAY / Multibanco Portugal (1.5% + €0.25)",
      platformLabel: "Platform fee (none)",
      procLabel: "MB WAY PT (1.5% + €0.25)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.015, procFixed: 0.25,
      addons: [],
      note: "Portugal's top instant mobile payment rail (MB WAY via Stripe/EU gateways)."
    },
    // Canada local
    stripe_ca: {
      id: "stripe_ca",
      shortName: "Stripe Canada",
      badge: "CA",
      nativeCurrency: "CAD",
      countries: ["CA"],
      formulaText: "2.9% + CA$0.30",
      name: "Stripe Canada Card (2.9% + CA$0.30)",
      platformLabel: "Platform fee (none)",
      procLabel: "Stripe CA (2.9% + CA$0.30)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.029, procFixed: 0.30,
      addons: [{ id: "ca_intl", label: "International card (+0.8%)", target: "proc", pct: 0.008 }],
      note: "Stripe Canada standard domestic card rate: 2.9% + CA$0.30."
    },
    paypal_ca: {
      id: "paypal_ca",
      shortName: "PayPal CA",
      badge: "CA",
      nativeCurrency: "CAD",
      countries: ["CA"],
      formulaText: "2.9% + CA$0.30",
      name: "PayPal Canada Commercial (2.9% + CA$0.30)",
      platformLabel: "Platform fee (none)",
      procLabel: "PayPal CA (2.9% + CA$0.30)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.029, procFixed: 0.30,
      addons: [{ id: "pp_ca_intl", label: "Cross-border buyer (+0.8%)", target: "proc", pct: 0.008 }],
      note: "PayPal Canada domestic commercial rate: 2.9% + CA$0.30."
    },
    // Major Card Networks (Global — Visa, Mastercard, Amex, JCB, Diners/Discover, UnionPay)
    card_visa: {
      id: "card_visa",
      shortName: "Visa",
      badge: "Card",
      nativeCurrency: "USD",
      countries: ALL_COUNTRIES,
      keywords: "visa ビザ ヴィザ クレジットカード credit debit card",
      formulaText: "2.4% + $0.10 (direct)",
      name: "Visa Card Processing (2.4% + $0.10 avg)",
      platformLabel: "Platform fee (none)",
      procLabel: "Visa acquiring (2.4% + $0.10)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.024, procFixed: 0.10,
      addons: [
        { id: "visa_online", label: "Online / Stripe flat rate (+0.5%, +$0.20 → 2.9% + $0.30)", target: "proc", pct: 0.005, fixed: 0.20 },
        { id: "visa_intl", label: "Cross-border / foreign Visa (+1.5%)", target: "proc", pct: 0.015 }
      ],
      note: "Typical Visa interchange-plus merchant average (~2.4% + $0.10 in-person; toggle online for 2.9% + $0.30)."
    },
    card_mastercard: {
      id: "card_mastercard",
      shortName: "Mastercard",
      badge: "Card",
      nativeCurrency: "USD",
      countries: ALL_COUNTRIES,
      keywords: "mastercard master マスターカード マスター クレジットカード credit debit card",
      formulaText: "2.4% + $0.10 (direct)",
      name: "Mastercard Processing (2.4% + $0.10 avg)",
      platformLabel: "Platform fee (none)",
      procLabel: "Mastercard acquiring (2.4% + $0.10)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.024, procFixed: 0.10,
      addons: [
        { id: "mc_online", label: "Online / Stripe flat rate (+0.5%, +$0.20 → 2.9% + $0.30)", target: "proc", pct: 0.005, fixed: 0.20 },
        { id: "mc_intl", label: "Cross-border / foreign card (+1.5%)", target: "proc", pct: 0.015 }
      ],
      note: "Typical Mastercard interchange-plus average (~2.4% + $0.10 in-person; toggle online for 2.9% + $0.30)."
    },
    card_amex: {
      id: "card_amex",
      shortName: "Amex",
      badge: "Card",
      nativeCurrency: "USD",
      countries: ALL_COUNTRIES,
      keywords: "amex american express アメックス アメリカンエキスプレス クレジットカード card",
      formulaText: "3.25% + $0.10",
      name: "American Express / Amex (3.25% + $0.10 avg)",
      platformLabel: "Platform fee (none)",
      procLabel: "Amex acquiring (3.25% + $0.10)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.0325, procFixed: 0.10,
      addons: [
        { id: "amex_online", label: "Online / card-not-present (+0.35%, +$0.20)", target: "proc", pct: 0.0035, fixed: 0.20 },
        { id: "amex_intl", label: "Cross-border Amex (+1.5%)", target: "proc", pct: 0.015 }
      ],
      note: "Typical Amex OptBlue / direct merchant processing (~3.25% + $0.10; flat-rate PSPs bundle at 2.9%–3.6%)."
    },
    card_jcb: {
      id: "card_jcb",
      shortName: "JCB",
      badge: "Card",
      nativeCurrency: "JPY",
      countries: ALL_COUNTRIES,
      keywords: "jcb ジェーシービー クレジットカード 日本 card",
      formulaText: "3.25% flat",
      name: "JCB Card Processing (3.25% flat)",
      platformLabel: "Platform fee (none)",
      procLabel: "JCB acquiring (3.25%)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.0325, procFixed: 0,
      addons: [
        { id: "jcb_online", label: "Online / Stripe JP rate (+0.35% → 3.60%)", target: "proc", pct: 0.0035 },
        { id: "jcb_intl", label: "International JCB (+1.5%)", target: "proc", pct: 0.015 }
      ],
      note: "Standard JCB merchant rate (~3.25% via Square/AirPAY; 3.60% online via Stripe Japan with ¥0 fixed fee)."
    },
    card_diners: {
      id: "card_diners",
      shortName: "Diners / Discover",
      badge: "Card",
      nativeCurrency: "USD",
      countries: ALL_COUNTRIES,
      keywords: "diners club discover ダイナース ディスカバー クレジットカード card",
      formulaText: "3.25% + $0.10",
      name: "Diners Club / Discover (3.25% + $0.10)",
      platformLabel: "Platform fee (none)",
      procLabel: "Diners / Discover (3.25% + $0.10)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.0325, procFixed: 0.10,
      addons: [
        { id: "diners_online", label: "Online / card-not-present (+0.35%, +$0.20)", target: "proc", pct: 0.0035, fixed: 0.20 },
        { id: "diners_intl", label: "Cross-border (+1.5%)", target: "proc", pct: 0.015 }
      ],
      note: "Diners Club & Discover network merchant average (~3.25% + $0.10; 3.6% on Stripe JP)."
    },
    card_unionpay: {
      id: "card_unionpay",
      shortName: "UnionPay 銀聯",
      badge: "Card",
      nativeCurrency: "USD",
      countries: ALL_COUNTRIES,
      keywords: "unionpay 銀聯 ぎんれん ギンレン china card",
      formulaText: "2.9% + $0.30",
      name: "UnionPay / 銀聯 (2.9% + $0.30)",
      platformLabel: "Platform fee (none)",
      procLabel: "UnionPay (2.9% + $0.30)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.029, procFixed: 0.30,
      addons: [
        { id: "up_intl", label: "Cross-border UnionPay (+1.5%)", target: "proc", pct: 0.015 }
      ],
      note: "UnionPay international card acceptance via Stripe/acquirers (~2.9% + $0.30; +1.5% cross-border)."
    },
    // Japan QR / Cashless / POS
    paypay_jp: {
      id: "paypay_jp",
      shortName: "PayPay",
      badge: "JP",
      nativeCurrency: "JPY",
      countries: ["JP"],
      keywords: "paypay ペイペイ ぺいぺい qr コード決済 日本",
      formulaText: "1.98% flat",
      name: "PayPay Japan Standard (1.98%, ¥0/mo)",
      platformLabel: "Platform fee (none)",
      procLabel: "PayPay (1.98%)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.0198, procFixed: 0,
      addons: [
        { id: "paypay_tax", label: "Include 10% JP consumption tax on fee (+0.20%)", target: "proc", pct: 0.00198 }
      ],
      note: "PayPay ¥0/month plan: 1.98% (excl. tax). Over ~¥520k/mo sales, PayPay Lite Plan (1.60% + ¥1,980/mo) saves more."
    },
    paypay_lite_jp: {
      id: "paypay_lite_jp",
      shortName: "PayPay Lite",
      badge: "JP",
      nativeCurrency: "JPY",
      countries: ["JP"],
      keywords: "paypay lite ペイペイ ライトプラン 1.6% qr 日本",
      formulaText: "1.60% flat",
      name: "PayPay My Store Lite Plan (1.60% + ¥1,980/mo)",
      platformLabel: "Platform fee (none)",
      procLabel: "PayPay Lite (1.60%)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.016, procFixed: 0,
      addons: [
        { id: "paypay_lite_tax", label: "Include 10% JP consumption tax on fee (+0.16%)", target: "proc", pct: 0.0016 }
      ],
      note: "PayPay Lite Plan: 1.60% per sale (+ ¥1,980/mo fixed subscription). Cheaper than 1.98% above ~¥520,000/mo."
    },
    rakutenpay_jp: {
      id: "rakutenpay_jp",
      shortName: "楽天ペイ",
      badge: "JP",
      nativeCurrency: "JPY",
      countries: ["JP"],
      keywords: "rakuten pay 楽天ペイ らくてんぺい qr コード決済 日本",
      formulaText: "2.20% SMB",
      name: "Rakuten Pay / 楽天ペイ (2.20%–2.95%)",
      platformLabel: "Platform fee (none)",
      procLabel: "Rakuten Pay (2.20%)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.022, procFixed: 0,
      addons: [
        { id: "rpay_std", label: "Standard rate (+0.75% → 2.95%)", target: "proc", pct: 0.0075 }
      ],
      note: "Rakuten Pay SMB terminal tier 2.20% (standard QR/card tier 2.95%–3.24%)."
    },
    dbarai_jp: {
      id: "dbarai_jp",
      shortName: "d払い / au PAY",
      badge: "JP",
      nativeCurrency: "JPY",
      countries: ["JP"],
      keywords: "dbarai d払い au pay aupay メルペイ qr コード決済 日本",
      formulaText: "2.60% flat",
      name: "d払い / au PAY Direct QR (2.60%)",
      platformLabel: "Platform fee (none)",
      procLabel: "d払い / au PAY (2.60%)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.026, procFixed: 0,
      addons: [
        { id: "qr_agg", label: "Via multi-QR aggregator (+0.64% → 3.24%)", target: "proc", pct: 0.0064 }
      ],
      note: "Direct merchant QR rate ~2.60% (excl. tax); ~3.24% via bundled POS terminals like AirPAY/Square."
    },
    suica_ic_jp: {
      id: "suica_ic_jp",
      shortName: "Suica / 交通系IC",
      badge: "JP",
      nativeCurrency: "JPY",
      countries: ["JP"],
      keywords: "suica pasmo icoca 交通系ic スイカ パスモ 電子マネー id quicpay 日本",
      formulaText: "2.95% flat",
      name: "Suica / PASMO / 交通系電子マネー (2.95%–3.25%)",
      platformLabel: "Platform fee (none)",
      procLabel: "Transit IC / e-money (2.95%)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.0295, procFixed: 0,
      addons: [
        { id: "ic_sq", label: "Square / iD / QUICPay rate (+0.30% → 3.25%)", target: "proc", pct: 0.003 }
      ],
      note: "AirPAY transit IC rate: 2.95% (Suica/PASMO/ICOCA). Square / iD / QUICPay: 3.24%–3.25%."
    },
    airpay_jp: {
      id: "airpay_jp",
      shortName: "Airペイ / Square JP",
      badge: "JP",
      nativeCurrency: "JPY",
      countries: ["JP"],
      keywords: "airpay エアペイ square スクエア stera ステラ 店舗決済 pos 日本",
      formulaText: "2.50% SMB",
      name: "AirPAY / Square Japan POS (2.50%–3.25%)",
      platformLabel: "Platform fee (none)",
      procLabel: "AirPAY / Square JP (2.50%)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.025, procFixed: 0,
      addons: [
        { id: "ap_std", label: "Standard tier / Amex / online (+0.75% → 3.25%)", target: "proc", pct: 0.0075 }
      ],
      note: "Japan SMB discounted POS rate (2.48%–2.50% Visa/MC/JCB); standard tier 3.24%–3.25%."
    },
    // Global Wallets, BNPL & Regional Rails
    apple_google_pay: {
      id: "apple_google_pay",
      shortName: "Apple / Google Pay",
      badge: "Wallet",
      nativeCurrency: "USD",
      countries: ALL_COUNTRIES,
      keywords: "apple pay google pay アップルペイ グーグルペイ wallet nfc tap",
      formulaText: "2.9% + $0.30 ($0 wallet fee)",
      name: "Apple Pay / Google Pay ($0 wallet fee + card rate)",
      platformLabel: "Apple / Google fee ($0)",
      procLabel: "Underlying card (2.9% + $0.30)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.029, procFixed: 0.30,
      addons: [
        { id: "agp_intl", label: "International card (+1.5%)", target: "proc", pct: 0.015 }
      ],
      note: "Neither Apple Pay nor Google Pay adds a wallet fee — you only pay your normal card processor rate."
    },
    alipay_wechat: {
      id: "alipay_wechat",
      shortName: "Alipay / WeChat Pay",
      badge: "Wallet",
      nativeCurrency: "USD",
      countries: ALL_COUNTRIES,
      keywords: "alipay wechat pay アリペイ ウィーチャットペイ 支付宝 微信支付 china",
      formulaText: "2.9% + $0.30",
      name: "Alipay / WeChat Pay (2.9% + $0.30 via Stripe)",
      platformLabel: "Platform fee (none)",
      procLabel: "Alipay / WeChat (2.9% + $0.30)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.029, procFixed: 0.30,
      addons: [
        { id: "aw_fx", label: "Currency conversion (+2.0%)", target: "proc", pct: 0.02 }
      ],
      note: "Popular with inbound Chinese buyers across JP/SG/TH/AU/EU/US (~2.9% + $0.30 online; +2% FX if converted)."
    },
    klarna: {
      id: "klarna",
      shortName: "Klarna BNPL",
      badge: "BNPL",
      nativeCurrency: "USD",
      countries: ["US", "GB", "DE", "FR", "ES", "IT", "PT", "AU", "NZ", "CA", "CH"],
      keywords: "klarna クラーナ bnpl 後払い buy now pay later",
      formulaText: "5.99% + $0.30",
      name: "Klarna Buy Now Pay Later (5.99% + $0.30)",
      platformLabel: "Platform fee (none)",
      procLabel: "Klarna BNPL (5.99% + $0.30)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.0599, procFixed: 0.30,
      addons: [
        { id: "klarna_intl", label: "Cross-border (+1.5%)", target: "proc", pct: 0.015 }
      ],
      note: "Standard Klarna via Stripe/Shopify (~5.99% + $0.30; direct volume contracts can start ~3.29%)."
    },
    afterpay: {
      id: "afterpay",
      shortName: "Afterpay / Clearpay",
      badge: "BNPL",
      nativeCurrency: "AUD",
      countries: ["AU", "NZ", "US", "GB", "CA"],
      keywords: "afterpay clearpay アフターペイ bnpl 後払い",
      formulaText: "6.0% + A$0.30",
      name: "Afterpay / Clearpay BNPL (6.0% + A$0.30)",
      platformLabel: "Platform fee (none)",
      procLabel: "Afterpay (6.0% + A$0.30)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.06, procFixed: 0.30,
      addons: [],
      note: "Standard SMB Afterpay/Clearpay rate (6% + $0.30; high-volume merchants negotiate down toward 4%)."
    },
    kakaopay_kr: {
      id: "kakaopay_kr",
      shortName: "KakaoPay / Naver Pay",
      badge: "KR",
      nativeCurrency: "KRW",
      countries: ["KR"],
      keywords: "kakaopay naver pay 카카오페이 네이버페이 カカオペイ ネイバーペイ korea",
      formulaText: "1.5% SME",
      name: "KakaoPay / Naver Pay Korea (1.5%–2.35%)",
      platformLabel: "Platform fee (none)",
      procLabel: "KakaoPay / Naver Pay (1.5%)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.015, procFixed: 0,
      addons: [
        { id: "kp_std", label: "General / non-SME tier (+0.85% → 2.35%)", target: "proc", pct: 0.0085 }
      ],
      note: "Korea's dominant mobile wallets (0.5%–1.5% preferential SME bands; ~2.35% standard card-linked)."
    },
    grabpay_sea: {
      id: "grabpay_sea",
      shortName: "GrabPay",
      badge: "SG/TH",
      nativeCurrency: "SGD",
      countries: ["SG", "TH"],
      keywords: "grabpay grab グラブペイ singapore thailand wallet",
      formulaText: "2.8% online",
      name: "GrabPay Southeast Asia (~2.8% online)",
      platformLabel: "Platform fee (none)",
      procLabel: "GrabPay (2.8%)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.028, procFixed: 0,
      addons: [
        { id: "grab_bnpl", label: "Grab PayLater BNPL (+3.2% → 6.0%)", target: "proc", pct: 0.032 }
      ],
      note: "Leading SEA wallet (~2.8% e-commerce in SG; 1%–2% in-store QR; ~6% for PayLater BNPL)."
    },
    tabby_ae: {
      id: "tabby_ae",
      shortName: "Tabby / Tamara",
      badge: "AE",
      nativeCurrency: "AED",
      countries: ["AE"],
      keywords: "tabby tamara タビー bnpl dubai uae",
      formulaText: "4.5% + AED 1.50",
      name: "Tabby / Tamara UAE BNPL (~4.5% + AED 1.50)",
      platformLabel: "Platform fee (none)",
      procLabel: "Tabby / Tamara (~4.5% + AED 1.50)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.045, procFixed: 1.50,
      addons: [
        { id: "tabby_hi", label: "Higher-risk SMB tier (+1.5% → 6.0%)", target: "proc", pct: 0.015 }
      ],
      note: "UAE/Dubai's top split-in-4 BNPL providers (custom merchant quotes typically 3%–6% + fixed fee)."
    },
    interac_ca: {
      id: "interac_ca",
      shortName: "Interac Debit",
      badge: "CA",
      nativeCurrency: "CAD",
      countries: ["CA"],
      keywords: "interac インタラック debit canada カナダ",
      formulaText: "0.75% + CA$0.10",
      name: "Interac Debit Canada (~0.75% + CA$0.10)",
      platformLabel: "Platform fee (none)",
      procLabel: "Interac Debit (~0.75% + CA$0.10)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.0075, procFixed: 0.10,
      addons: [],
      note: "Canada's low-cost domestic bank debit rail (far cheaper than 2.9% credit cards)."
    },
    sepa_eu: {
      id: "sepa_eu",
      shortName: "SEPA Direct Debit",
      badge: "EU",
      nativeCurrency: "EUR",
      countries: ["DE", "FR", "ES", "IT", "PT"],
      keywords: "sepa ideal bancontact direct debit europe ユーロ 銀行振替",
      formulaText: "0.8% + €0.25",
      name: "SEPA Direct Debit EU (0.8% + €0.25)",
      platformLabel: "Platform fee (none)",
      procLabel: "SEPA Direct Debit (0.8% + €0.25)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.008, procFixed: 0.25,
      addons: [],
      note: "Low-cost Eurozone bank-to-bank direct debit via Stripe (capped at €5 per charge on high tickets)."
    },
    // Major Marketplaces & C2C / E-Commerce Platforms (Japan + Global)
    mercari_jp: {
      id: "mercari_jp",
      shortName: "メルカリ (Mercari)",
      badge: "JP",
      nativeCurrency: "JPY",
      countries: ["JP"],
      keywords: "mercari メルカリ めるかり メルカリshops フリマ 日本",
      formulaText: "10% flat",
      name: "Mercari Japan / メルカリ・メルカリShops (10%)",
      platformLabel: "メルカリ販売手数料 (10%)",
      procLabel: "決済手数料 (込み)",
      platformPct: 0.10, platformFixed: 0, procPct: 0.00, procFixed: 0,
      addons: [
        { id: "mercari_ship", label: "ゆうパケットポスト目安 (+¥215)", target: "platform", fixed: 215 },
        { id: "mercari_payout", label: "銀行振込手数料 (+¥200)", target: "proc", fixed: 200 }
      ],
      note: "メルカリ / メルカリShops の販売手数料は一律10%（振込手数料1回¥200）。"
    },
    yahoo_fleamarket_jp: {
      id: "yahoo_fleamarket_jp",
      shortName: "Yahoo!フリマ",
      badge: "JP",
      nativeCurrency: "JPY",
      countries: ["JP"],
      keywords: "yahoo フリマ ヤフーフリマ paypayフリマ 5% 日本",
      formulaText: "5% flat",
      name: "Yahoo!フリマ (一律5%)",
      platformLabel: "Yahoo!フリマ手数料 (5%)",
      procLabel: "決済手数料 (込み)",
      platformPct: 0.05, platformFixed: 0, procPct: 0.00, procFixed: 0,
      addons: [
        { id: "yf_ship", label: "ゆうパケットポストmini目安 (+¥180)", target: "platform", fixed: 180 }
      ],
      note: "Yahoo!フリマは業界最安クラスの一律5%（税込）。"
    },
    yahoo_auctions_jp: {
      id: "yahoo_auctions_jp",
      shortName: "ヤフオク!",
      badge: "JP",
      nativeCurrency: "JPY",
      countries: ["JP"],
      keywords: "yahoo auctions ヤフオク やふおく オークション 日本",
      formulaText: "10% (LYP 8.8%)",
      name: "Yahoo! Auctions / ヤフオク! (10% 標準)",
      platformLabel: "落札システム利用料 (10%)",
      procLabel: "決済手数料 (込み)",
      platformPct: 0.10, platformFixed: 0, procPct: 0.00, procFixed: 0,
      addons: [],
      note: "通常10%（LYPプレミアム会員は8.8%）。"
    },
    rakuma_jp: {
      id: "rakuma_jp",
      shortName: "楽天ラクマ",
      badge: "JP",
      nativeCurrency: "JPY",
      countries: ["JP"],
      keywords: "rakuma ラクマ 楽天ラクマ フリマ 日本",
      formulaText: "10% (実績で4.5%〜)",
      name: "Rakuten Rakuma / 楽天ラクマ (4.5%–10%)",
      platformLabel: "ラクマ販売手数料 (10%基準)",
      procLabel: "決済手数料 (込み)",
      platformPct: 0.10, platformFixed: 0, procPct: 0.00, procFixed: 0,
      addons: [],
      note: "基本10%（前月の販売回数・金額に応じて4.5%〜10%の6段階で変動）。"
    },
    minne_jp: {
      id: "minne_jp",
      shortName: "minne / Creema",
      badge: "JP",
      nativeCurrency: "JPY",
      countries: ["JP"],
      keywords: "minne ミンネ creema クリーマ ハンドメイド 日本",
      formulaText: "10.66% (税込)",
      name: "minne / Creema ハンドメイド (10.66%–11%)",
      platformLabel: "minne販売手数料 (10.659%)",
      procLabel: "決済手数料 (込み)",
      platformPct: 0.10659, platformFixed: 0, procPct: 0.00, procFixed: 0,
      addons: [
        { id: "creema_rate", label: "Creema 11.0%に切替 (+0.34%)", target: "platform", pct: 0.00341 }
      ],
      note: "minne 10.659%（税込・送料含む）/ Creema 11%（税込）。"
    },
    stores_jp: {
      id: "stores_jp",
      shortName: "STORES (フリー)",
      badge: "JP",
      nativeCurrency: "JPY",
      countries: ["JP"],
      keywords: "stores ストアーズ ネットショップ ec 日本",
      formulaText: "5.5% + ¥40",
      name: "STORES フリープラン (5.5% + ¥40)",
      platformLabel: "販売手数料 (0%)",
      procLabel: "STORES決済手数料 (5.5% + ¥40)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.055, procFixed: 40,
      addons: [],
      note: "STORESフリープランは月額¥0・決済手数料5.5%+¥40（有料プランは3.6%〜）。"
    },
    note_jp: {
      id: "note_jp",
      shortName: "note (記事販売)",
      badge: "JP",
      nativeCurrency: "JPY",
      countries: ["JP"],
      keywords: "note ノート 有料記事 コンテンツ販売 クリエイター 日本",
      formulaText: "約14.5% (5% + 残10%)",
      name: "note 有料記事・マガジン (実質14.5%)",
      platformLabel: "note利用料 (残額の10% = 9.5%)",
      procLabel: "決済事務手数料 (カード5%)",
      platformPct: 0.095, platformFixed: 0, procPct: 0.05, procFixed: 0,
      addons: [
        { id: "note_carrier", label: "携帯キャリア決済 (+10% → 計23.5%)", target: "proc", pct: 0.09 }
      ],
      note: "カード決済5%差引後にプラットフォーム利用料10%（計14.5%・振込手数料¥270）。"
    },
    amazon_jp: {
      id: "amazon_jp",
      shortName: "Amazon JP",
      badge: "JP",
      nativeCurrency: "JPY",
      countries: ["JP"],
      keywords: "amazon アマゾン せどり 物販 ec 日本",
      formulaText: "10%–15%",
      name: "Amazon Japan 販売手数料 (10%–15%)",
      platformLabel: "Amazon販売手数料 (10%目安)",
      procLabel: "決済手数料 (込み)",
      platformPct: 0.10, platformFixed: 0, procPct: 0.00, procFixed: 0,
      addons: [
        { id: "amz_jp_15", label: "アパレル・本・一般15%カテゴリ (+5%)", target: "platform", pct: 0.05 },
        { id: "amz_jp_small", label: "小口出品基本成約料 (+¥100)", target: "platform", fixed: 100 }
      ],
      note: "カテゴリ別8%〜15%（家電8%・一般10%・本/ファッション15%目安）。"
    },
    ebay: {
      id: "ebay",
      shortName: "eBay",
      badge: "Market",
      nativeCurrency: "USD",
      countries: ALL_COUNTRIES,
      keywords: "ebay イーベイ 越境ec 輸出 オークション marketplace",
      formulaText: "13.6% + $0.40",
      name: "eBay Standard Final Value Fee (13.6% + $0.40)",
      platformLabel: "eBay Final Value Fee (13.6% + $0.40)",
      procLabel: "Managed Payments (included)",
      platformPct: 0.136, platformFixed: 0.40, procPct: 0.00, procFixed: 0,
      addons: [
        { id: "ebay_intl", label: "International fee (+1.65%)", target: "platform", pct: 0.0165 },
        { id: "ebay_fx", label: "eBay currency conversion (+3.25%)", target: "proc", pct: 0.0325 },
        { id: "ebay_promo", label: "Promoted Listings ad (+5.0%)", target: "platform", pct: 0.05 }
      ],
      note: "Standard US/Global eBay category rate (~13.6% + $0.40 on orders >$10; toggle international/FX/ads below)."
    },
    etsy: {
      id: "etsy",
      shortName: "Etsy",
      badge: "Market",
      nativeCurrency: "USD",
      countries: ALL_COUNTRIES,
      keywords: "etsy エッツィー ハンドメイド デジタル商品 marketplace",
      formulaText: "6.5% + $0.20 + 3% + $0.25",
      name: "Etsy Seller (6.5% + $0.20 listing + 3% + $0.25)",
      platformLabel: "Etsy transaction & listing (6.5% + $0.20)",
      procLabel: "Etsy Payments (3.0% + $0.25)",
      platformPct: 0.065, platformFixed: 0.20, procPct: 0.03, procFixed: 0.25,
      addons: [
        { id: "etsy_ads", label: "Offsite Ads attribution (+15%)", target: "platform", pct: 0.15 }
      ],
      note: "6.5% transaction + $0.20 listing fee + 3% + $0.25 US Etsy Payments (Offsite Ads +12%–15% if triggered)."
    },
    amazon_global: {
      id: "amazon_global",
      shortName: "Amazon Seller",
      badge: "Market",
      nativeCurrency: "USD",
      countries: ALL_COUNTRIES,
      keywords: "amazon アマゾン seller fba marketplace",
      formulaText: "15% referral",
      name: "Amazon Marketplace Referral (15% typical)",
      platformLabel: "Amazon referral fee (15%)",
      procLabel: "Payment processing (included)",
      platformPct: 0.15, platformFixed: 0, procPct: 0.00, procFixed: 0,
      addons: [
        { id: "amz_ind", label: "Individual selling plan (+$0.99/item)", target: "platform", fixed: 0.99 }
      ],
      note: "Most Amazon categories charge 15% referral fee (tech 8%). Pro plan $39.99/mo; Individual +$0.99/sale."
    },
    shopify_basic: {
      id: "shopify_basic",
      shortName: "Shopify Basic",
      badge: "EC",
      nativeCurrency: "USD",
      countries: ALL_COUNTRIES,
      keywords: "shopify ショッピファイ ec ネットショップ store",
      formulaText: "2.9% + $0.30",
      name: "Shopify Payments Basic (2.9% + $0.30)",
      platformLabel: "Shopify transaction fee (0%)",
      procLabel: "Shopify Payments (2.9% + $0.30)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.029, procFixed: 0.30,
      addons: [
        { id: "shop_3p", label: "External gateway penalty (+2.0%)", target: "platform", pct: 0.02 },
        { id: "shop_intl", label: "International / Amex (+1.5%)", target: "proc", pct: 0.015 }
      ],
      note: "2.9% + $0.30 with Shopify Payments on Basic (~$29–$39/mo). External gateways add +2% platform surcharge."
    },
    poshmark: {
      id: "poshmark",
      shortName: "Poshmark",
      badge: "US/CA",
      nativeCurrency: "USD",
      countries: ["US", "CA"],
      keywords: "poshmark ポッシュマーク resale fashion",
      formulaText: "20% ($15+)",
      name: "Poshmark Resale (20% on $15+)",
      platformLabel: "Poshmark commission (20%)",
      procLabel: "Processing (included)",
      platformPct: 0.20, platformFixed: 0, procPct: 0.00, procFixed: 0,
      addons: [],
      note: "Flat 20% commission on sales of $15 or more (flat $2.95 on sales under $15)."
    },
    depop_grailed: {
      id: "depop_grailed",
      shortName: "Depop / Grailed",
      badge: "Market",
      nativeCurrency: "USD",
      countries: ["US", "GB", "AU", "CA", "DE", "FR", "ES", "IT"],
      keywords: "depop grailed vinted デポップ グレイルド 古着 resale",
      formulaText: "3.3% + $0.45",
      name: "Depop (3.3% + $0.45) / Grailed (9% + card)",
      platformLabel: "Selling fee (0% Depop)",
      procLabel: "Payment processing (3.3% + $0.45)",
      platformPct: 0.00, platformFixed: 0, procPct: 0.033, procFixed: 0.45,
      addons: [
        { id: "grailed_fee", label: "Switch to Grailed 9% commission (+9.0%)", target: "platform", pct: 0.09 }
      ],
      note: "Depop US/UK charges 0% selling fee + 3.3% + $0.45 processing; toggle Grailed for +9% commission."
    },
    shopee_sea: {
      id: "shopee_sea",
      shortName: "Shopee (SG/TH)",
      badge: "SG/TH",
      nativeCurrency: "SGD",
      countries: ["SG", "TH"],
      keywords: "shopee ショッピー lazada singapore thailand ec",
      formulaText: "8.0% est.",
      name: "Shopee Marketplace SG/TH (~8.0% combined)",
      platformLabel: "Shopee commission (~5.0%)",
      procLabel: "Transaction fee (~3.0%)",
      platformPct: 0.05, platformFixed: 0, procPct: 0.03, procFixed: 0,
      addons: [
        { id: "shopee_prog", label: "Free Shipping / Cashback program (+4.0%)", target: "platform", pct: 0.04 }
      ],
      note: "Typical ~5% category commission + ~3% transaction fee (Free Shipping / Cashback adds ~3%–5%)."
    },
    coupang_kr: {
      id: "coupang_kr",
      shortName: "Coupang / 쿠팡",
      badge: "KR",
      nativeCurrency: "KRW",
      countries: ["KR"],
      keywords: "coupang 쿠팡 クーパン korea ec marketplace",
      formulaText: "10.8% avg",
      name: "Coupang Marketplace Korea (4%–10.9%)",
      platformLabel: "쿠팡 판매수수료 (10.8% 기준)",
      procLabel: "결제수수료 (포함)",
      platformPct: 0.108, platformFixed: 0, procPct: 0.00, procFixed: 0,
      addons: [],
      note: "Korea's #1 e-commerce marketplace: 4.0%–10.9% category commission (most retail ~10.8%)."
    },
    noon_ae: {
      id: "noon_ae",
      shortName: "Noon (UAE)",
      badge: "AE",
      nativeCurrency: "AED",
      countries: ["AE"],
      keywords: "noon ヌーン dubai uae marketplace ec",
      formulaText: "12.0% avg",
      name: "Noon Marketplace Dubai/UAE (4%–27%, avg 12%)",
      platformLabel: "Noon referral commission (12% avg)",
      procLabel: "Processing (included)",
      platformPct: 0.12, platformFixed: 0, procPct: 0.00, procFixed: 0,
      addons: [
        { id: "noon_fash", label: "Fashion / high-commission tier (+8% → 20%)", target: "platform", pct: 0.08 }
      ],
      note: "Middle East's top marketplace (AED 0/mo subscription; 4%–27% referral fee by category)."
    },
    custom: {
      id: "custom",
      shortName: "Custom",
      badge: "Any",
      nativeCurrency: "USD",
      countries: ALL_COUNTRIES,
      formulaText: "Custom",
      name: "Custom rate",
      platformLabel: "Custom fee",
      procLabel: "Processing",
      platformPct: 0.10,
      platformFixed: 0.50,
      procPct: 0.00,
      procFixed: 0.00,
      addons: [],
      note: "Dial in any percentage and fixed fee you like."
    }
  };

  var PILL_ORDER = [
    // Local favorites surfaced first when a country is picked
    "mercari_jp", "yahoo_fleamarket_jp", "yahoo_auctions_jp", "rakuma_jp", "minne_jp", "stores_jp", "note_jp", "amazon_jp",
    "paypay_jp", "paypay_lite_jp", "rakutenpay_jp", "dbarai_jp", "suica_ic_jp", "airpay_jp", "stripe_jp", "paypal_jp", "booth_jp", "base_jp",
    "noon_ae", "stripe_ae", "paytabs_ae", "tabby_ae",
    "shopee_sea", "stripe_sg", "paynow_sg", "grabpay_sea", "paypal_sg",
    "stripe_gb", "paypal_gb",
    "stripe_au", "paypal_au", "afterpay",
    "stripe_nz", "paypal_nz",
    "stripe_th", "promptpay_th",
    "stripe_ch", "twint_ch",
    "mbway_pt",
    "stripe_ca", "interac_ca", "paypal_ca",
    "stripe_eu", "sepa_eu", "paypal_de", "digistore24_de",
    "coupang_kr", "kakaopay_kr", "toss_kr_micro", "toss_kr_std", "naver_smartstore_kr",
    "paypal_es", "hotmart_es",
    "paypal_it", "satispay_it",
    "paypal_fr", "sumup_fr",
    "stripe_us", "paypal_us", "square_us", "poshmark", "depop_grailed",
    "klarna",
    // Global Marketplaces & EC
    "ebay", "etsy", "amazon_global", "shopify_basic",
    // Global Card Networks & Wallets
    "card_visa", "card_mastercard", "card_amex", "card_jcb", "card_diners", "card_unionpay",
    "apple_google_pay", "alipay_wechat",
    // Global creator platforms
    "gumroad_direct", "gumroad_discover", "gumroad_volume",
    "lemonsqueezy", "payhip_free", "custom"
  ];

  var COMPARE_ORDER = [
    "stripe_us",
    "paypal_us",
    "lemonsqueezy",
    "payhip_free",
    "gumroad_volume",
    "gumroad_direct",
    "gumroad_discover"
  ];

  var MARKET_ORDER = ["ALL", "US", "JP", "GB", "AU", "NZ", "CA", "SG", "AE", "CH", "DE", "FR", "ES", "IT", "PT", "KR", "TH"];

  function roundCents(value) {
    if (!Number.isFinite(value)) return 0;
    var r = Math.round((value + (value >= 0 ? Number.EPSILON : -Number.EPSILON)) * 100) / 100;
    return r === 0 ? 0 : r;
  }

  function parseAmount(raw) {
    if (typeof raw === "number") return Number.isFinite(raw) ? raw : NaN;
    var cleaned = String(raw == null ? "" : raw).replace(/,/g, "").trim();
    if (cleaned === "") return 0;
    if (!/^-?\d*(\.\d*)?$/.test(cleaned) || cleaned === "." || cleaned === "-" || cleaned === "-.") {
      return NaN;
    }
    return Number(cleaned);
  }

  function roundByCurrency(value, currencyCode) {
    var cur = CURRENCIES[currencyCode] || CURRENCIES.USD;
    if (!Number.isFinite(value)) return 0;
    if (cur.decimals === 0) {
      var r0 = Math.round(value);
      return r0 === 0 ? 0 : r0;
    }
    return roundCents(value);
  }

  function convertCurrency(amount, fromCode, toCode) {
    var fromCur = CURRENCIES[fromCode] || CURRENCIES.USD;
    var toCur = CURRENCIES[toCode] || CURRENCIES.USD;
    if (fromCur.code === toCur.code) return roundByCurrency(amount, toCur.code);
    var inUsd = amount / (fromCur.fxFromUsd || 1);
    return roundByCurrency(inUsd * (toCur.fxFromUsd || 1), toCur.code);
  }

  function buildFeeStructure(presetId, activeAddonIds, customRates, currencyCode) {
    var preset = PRESETS[presetId] || PRESETS.gumroad_direct;
    var targetCur = currencyCode || preset.nativeCurrency || "USD";
    var nativeCur = preset.nativeCurrency || "USD";
    var platformPct = preset.platformPct;
    var platformFixed = convertCurrency(preset.platformFixed, nativeCur, targetCur);
    var procPct = preset.procPct;
    var procFixed = convertCurrency(preset.procFixed, nativeCur, targetCur);

    if (preset.id === "custom" && customRates) {
      platformPct = (Number(customRates.pct) || 0) / 100;
      platformFixed = Number(customRates.fixed) || 0;
      procPct = 0;
      procFixed = 0;
    } else if (Array.isArray(activeAddonIds) && activeAddonIds.length > 0) {
      for (var i = 0; i < preset.addons.length; i++) {
        var addon = preset.addons[i];
        if (activeAddonIds.indexOf(addon.id) !== -1) {
          var addonFix = convertCurrency(addon.fixed || 0, nativeCur, targetCur);
          if (addon.target === "platform") {
            platformPct += addon.pct || 0;
            platformFixed += addonFix;
          } else {
            procPct += addon.pct || 0;
            procFixed += addonFix;
          }
        }
      }
    }

    return {
      preset: preset,
      currency: targetCur,
      platformPct: Math.max(0, platformPct),
      platformFixed: Math.max(0, platformFixed),
      procPct: Math.max(0, procPct),
      procFixed: Math.max(0, procFixed),
      totalPct: Math.max(0, platformPct) + Math.max(0, procPct),
      totalFixed: Math.max(0, platformFixed) + Math.max(0, procFixed)
    };
  }

  function detectCountryFromQuery(query) {
    var q = String(query || "").trim().toLowerCase();
    if (!q) return null;
    var codes = Object.keys(MARKET_ALIASES);
    var isAscii = /^[\x00-\x7F]+$/.test(q);
    var i, j, list, alias;

    // 1. Exact alias match (handles 2-letter ISO codes like "us", "ch", "de", "uk", "ae" and full names)
    for (i = 0; i < codes.length; i++) {
      list = MARKET_ALIASES[codes[i]];
      for (j = 0; j < list.length; j++) {
        if (q === list[j]) return codes[i];
      }
    }

    // 2. Prefix match for partial typing (e.g. "deut", "singa", "ドバ")
    if ((!isAscii && q.length >= 2) || q.length >= 3) {
      for (i = 0; i < codes.length; i++) {
        list = MARKET_ALIASES[codes[i]];
        for (j = 0; j < list.length; j++) {
          alias = list[j];
          if (alias.indexOf(q) === 0) return codes[i];
        }
      }
    }

    // 3. Substring / word-boundary match (never match 2-letter ASCII codes inside unrelated words like "ch" in "deutschland")
    var qTokens = q.split(/[\s,./_-]+/);
    for (i = 0; i < codes.length; i++) {
      list = MARKET_ALIASES[codes[i]];
      for (j = 0; j < list.length; j++) {
        alias = list[j];
        var aliasNonAscii = /[^\x00-\x7F]/.test(alias);
        if (qTokens.indexOf(alias) !== -1) return codes[i];
        if ((!isAscii && q.length >= 2 && alias.indexOf(q) !== -1) || (q.length >= 4 && alias.indexOf(q) !== -1)) {
          return codes[i];
        }
        if ((aliasNonAscii && alias.length >= 2 && q.indexOf(alias) !== -1) || (!aliasNonAscii && alias.length >= 4 && q.indexOf(alias) !== -1)) {
          return codes[i];
        }
      }
    }
    return null;
  }

  function filterPresets(marketCode, searchQuery) {
    var q = String(searchQuery || "").trim().toLowerCase();
    var matchedCountry = q ? detectCountryFromQuery(q) : null;
    var activeCountry = marketCode && marketCode !== "ALL" ? marketCode : matchedCountry;

    var results = [];
    for (var i = 0; i < PILL_ORDER.length; i++) {
      var id = PILL_ORDER[i];
      var p = PRESETS[id];
      if (!p) continue;

      if (marketCode && marketCode !== "ALL") {
        if (p.countries.indexOf(marketCode) === -1) continue;
      }

      if (q) {
        var hay = (p.shortName + " " + p.name + " " + p.badge + " " + p.formulaText + " " + p.note + " " + (p.keywords || "")).toLowerCase();
        var countryHit = matchedCountry && p.countries.indexOf(matchedCountry) !== -1;
        var textHit = hay.indexOf(q) !== -1;
        if (!countryHit && !textHit) continue;
      }

      results.push(id);
    }

    // Put local country-specific systems before global platforms when a country is active
    if (activeCountry) {
      results.sort(function (a, b) {
        var pa = PRESETS[a];
        var pb = PRESETS[b];
        var aLocal = pa.countries.indexOf("GLOBAL") === -1 ? 0 : 1;
        var bLocal = pb.countries.indexOf("GLOBAL") === -1 ? 0 : 1;
        if (aLocal !== bLocal) return aLocal - bLocal;
        return PILL_ORDER.indexOf(a) - PILL_ORDER.indexOf(b);
      });
    }
    return results;
  }

  function calculateForward(grossPrice, feeStruct, unitCost) {
    var cost = unitCost == null ? 0 : unitCost;
    if (!Number.isFinite(grossPrice) || grossPrice < 0) return { error: "errAmount" };
    if (!Number.isFinite(cost) || cost < 0) return { error: "errCostNeg" };
    if (feeStruct.totalPct < 0 || feeStruct.totalPct >= 1) return { error: "errPctRange" };
    if (feeStruct.totalFixed < 0) return { error: "errFixedNeg" };

    var price = roundCents(grossPrice);
    var c = roundCents(cost);
    if (price === 0) {
      return {
        error: null, mode: "forward", grossPrice: 0, platformFee: 0, procFee: 0,
        totalFee: 0, unitCost: c, netBeforeCost: 0, netPayout: roundCents(-c),
        effectiveRate: 0, profitMargin: 0
      };
    }

    var platformFee = roundCents(price * feeStruct.platformPct + feeStruct.platformFixed);
    var procFee = roundCents(price * feeStruct.procPct + feeStruct.procFixed);
    var totalFee = roundCents(platformFee + procFee);
    var netBeforeCost = roundCents(price - totalFee);
    var netPayout = roundCents(netBeforeCost - c);
    var effectiveRate = (totalFee / price) * 100;
    var profitMargin = (netPayout / price) * 100;

    return {
      error: null, mode: "forward", grossPrice: price, platformFee: platformFee,
      procFee: procFee, totalFee: totalFee, unitCost: c, netBeforeCost: netBeforeCost,
      netPayout: netPayout, effectiveRate: effectiveRate, profitMargin: profitMargin
    };
  }

  function calculateReverse(targetNet, feeStruct, unitCost) {
    var cost = unitCost == null ? 0 : unitCost;
    if (!Number.isFinite(targetNet) || targetNet < 0) return { error: "errAmount" };
    if (!Number.isFinite(cost) || cost < 0) return { error: "errCostNeg" };
    if (feeStruct.totalPct < 0 || feeStruct.totalPct >= 1) return { error: "errPctRange" };
    if (feeStruct.totalFixed < 0) return { error: "errFixedNeg" };

    var netGoal = roundCents(targetNet);
    var c = roundCents(cost);
    if (netGoal === 0 && c === 0) {
      return {
        error: null, mode: "reverse", targetNet: 0, grossPrice: 0, platformFee: 0,
        procFee: 0, totalFee: 0, unitCost: 0, netBeforeCost: 0, netPayout: 0,
        effectiveRate: 0, profitMargin: 0
      };
    }

    var rawPrice = (netGoal + c + feeStruct.totalFixed) / (1 - feeStruct.totalPct);
    var candidate = Math.ceil(rawPrice * 100 - 1e-9) / 100;
    if (candidate < 0.01) candidate = 0.01;

    var guard = 0;
    while (guard < 25) {
      var res = calculateForward(candidate, feeStruct, c);
      if (res.netPayout >= netGoal) break;
      candidate = roundCents(candidate + 0.01);
      guard++;
    }
    guard = 0;
    while (guard < 25 && candidate > 0.01) {
      var prev = roundCents(candidate - 0.01);
      var prevRes = calculateForward(prev, feeStruct, c);
      if (prevRes.netPayout >= netGoal) candidate = prev;
      else break;
      guard++;
    }

    var finalForward = calculateForward(candidate, feeStruct, c);
    return {
      error: null, mode: "reverse", targetNet: netGoal, grossPrice: finalForward.grossPrice,
      platformFee: finalForward.platformFee, procFee: finalForward.procFee,
      totalFee: finalForward.totalFee, unitCost: c, netBeforeCost: finalForward.netBeforeCost,
      netPayout: finalForward.netPayout, effectiveRate: finalForward.effectiveRate,
      profitMargin: finalForward.profitMargin
    };
  }

  function calculateComparisonSavings(grossPrice, currentTotalFee, cfg, currencyCode) {
    if (!cfg || !Number.isFinite(grossPrice) || grossPrice <= 0) {
      return { altTotalFee: 0, savingsPerSale: 0, savingsPer100: 0 };
    }
    var cur = CURRENCIES[currencyCode] || CURRENCIES.USD;
    var fx = cur.fxFromUsd || 1;
    var altPlatform = roundByCurrency(
      grossPrice * (Number(cfg.AFFILIATE_COMPARE_PLATFORM_PCT) || 0) +
      (Number(cfg.AFFILIATE_COMPARE_PLATFORM_FIXED) || 0) * fx,
      cur.code
    );
    var altProc = roundByCurrency(
      grossPrice * (Number(cfg.AFFILIATE_COMPARE_PROC_PCT) || 0) +
      (Number(cfg.AFFILIATE_COMPARE_PROC_FIXED) || 0) * fx,
      cur.code
    );
    var altTotalFee = roundByCurrency(altPlatform + altProc, cur.code);
    var savingsPerSale = roundByCurrency(currentTotalFee - altTotalFee, cur.code);
    return {
      altTotalFee: altTotalFee,
      savingsPerSale: savingsPerSale,
      savingsPer100: roundByCurrency(savingsPerSale * 100, cur.code)
    };
  }

  function calculateGoalPlan(monthlyGoal, result, cfg, currencyCode) {
    if (!Number.isFinite(monthlyGoal) || monthlyGoal <= 0 || !result || result.error || result.netPayout <= 0 || result.grossPrice <= 0) {
      return null;
    }
    var salesNeeded = Math.ceil(monthlyGoal / result.netPayout);
    var grossNeeded = roundCents(salesNeeded * result.grossPrice);
    var feesPaid = roundCents(salesNeeded * result.totalFee);

    var cmp = calculateComparisonSavings(result.grossPrice, result.totalFee, cfg || {
      AFFILIATE_COMPARE_PLATFORM_PCT: 0,
      AFFILIATE_COMPARE_PLATFORM_FIXED: 0,
      AFFILIATE_COMPARE_PROC_PCT: 0.029,
      AFFILIATE_COMPARE_PROC_FIXED: 0.30
    }, currencyCode);
    var altNet = roundCents(result.grossPrice - cmp.altTotalFee - (result.unitCost || 0));
    var altSales = altNet > 0 ? Math.ceil(monthlyGoal / altNet) : salesNeeded;
    var extraSales = Math.max(0, salesNeeded - altSales);

    return {
      salesNeeded: salesNeeded,
      grossNeeded: grossNeeded,
      feesPaid: feesPaid,
      extraSales: extraSales
    };
  }

  function calculateAllPlatforms(amount, mode, unitCost, currencyCode, presetIds) {
    var list = Array.isArray(presetIds) && presetIds.length > 0 ? presetIds : COMPARE_ORDER;
    var rows = [];
    for (var i = 0; i < list.length; i++) {
      var id = list[i];
      if (id === "custom") continue;
      var fs = buildFeeStructure(id, [], null, currencyCode);
      var res = mode === "reverse" ? calculateReverse(amount, fs, unitCost) : calculateForward(amount, fs, unitCost);
      rows.push({ id: id, preset: fs.preset, feeStruct: fs, result: res });
    }
    // Sort by best take-home (or lowest required price in reverse mode)
    rows.sort(function (a, b) {
      return mode === "reverse"
        ? a.result.grossPrice - b.result.grossPrice
        : b.result.netPayout - a.result.netPayout;
    });
    return rows;
  }

  function formatPresetFormula(feeStruct, currencyCode) {
    var parts = [];
    if (feeStruct.platformPct > 0 || feeStruct.platformFixed > 0) {
      var p = (feeStruct.platformPct * 100).toFixed(2).replace(/\.00$/, "").replace(/(\.\d)0$/, "$1") + "%";
      if (feeStruct.platformFixed > 0) p += " + " + formatMoney(feeStruct.platformFixed, currencyCode);
      parts.push(p);
    }
    if (feeStruct.procPct > 0 || feeStruct.procFixed > 0) {
      var c = (feeStruct.procPct * 100).toFixed(2).replace(/\.00$/, "").replace(/(\.\d)0$/, "$1") + "%";
      if (feeStruct.procFixed > 0) c += " + " + formatMoney(feeStruct.procFixed, currencyCode);
      parts.push(c);
    }
    return parts.join(" + ") || "0%";
  }

  // Playful "Tax Freedom Day" calculator (day of 365-day year when taxes + insurance are paid off)
  function calculateTaxFreedomDate(effectiveRatePct, lang) {
    if (!Number.isFinite(effectiveRatePct) || effectiveRatePct <= 0) return null;
    var clamped = Math.min(99, Math.max(0.3, effectiveRatePct));
    var dayOfYear = Math.max(1, Math.min(365, Math.round((clamped / 100) * 365)));
    var monthDays = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    var month = 0;
    var rem = dayOfYear;
    while (month < 11 && rem > monthDays[month]) {
      rem -= monthDays[month];
      month++;
    }
    var mNames = {
      en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      de: ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"],
      es: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
      it: ["gen", "feb", "mar", "apr", "mag", "giu", "lug", "ago", "set", "ott", "nov", "dic"],
      fr: ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."],
      pt: ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"],
      th: ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."],
      ar: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"]
    };
    var label;
    if (lang === "ja") label = (month + 1) + "月" + rem + "日";
    else if (lang === "ko") label = (month + 1) + "월 " + rem + "일";
    else {
      var arr = mNames[lang] || mNames.en;
      label = lang === "en" ? arr[month] + " " + rem : rem + " " + arr[month];
    }
    return { dayOfYear: dayOfYear, pct: clamped, label: label };
  }

  function formatGroupedNumber(raw) {
    if (raw === null || raw === undefined) return "";
    var s = String(raw).trim();
    if (s === "") return "";
    var noComma = s.replace(/,/g, "");
    if (!/^-?\d*(\.\d*)?$/.test(noComma) || noComma === "." || noComma === "-" || noComma === "-.") {
      return s;
    }
    var neg = noComma.charAt(0) === "-";
    var body = neg ? noComma.slice(1) : noComma;
    var dotIdx = body.indexOf(".");
    var intPart = dotIdx === -1 ? body : body.slice(0, dotIdx);
    var decPart = dotIdx === -1 ? "" : body.slice(dotIdx);
    var grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return (neg ? "-" : "") + grouped + decPart;
  }

  function formatInputWithCaret(inputEl) {
    if (!inputEl) return;
    var oldVal = String(inputEl.value || "");
    var newVal = formatGroupedNumber(oldVal);
    if (newVal === oldVal) return;
    var start = typeof inputEl.selectionStart === "number" ? inputEl.selectionStart : oldVal.length;
    var digitsBefore = oldVal.slice(0, start).replace(/,/g, "").length;
    inputEl.value = newVal;
    if (typeof inputEl.setSelectionRange === "function") {
      var pos = 0;
      var seen = 0;
      while (pos < newVal.length && seen < digitsBefore) {
        if (newVal.charAt(pos) !== ",") seen++;
        pos++;
      }
      try { inputEl.setSelectionRange(pos, pos); } catch (e) {}
    }
  }

  function formatMoney(amount, currencyCode) {
    var cur = CURRENCIES[currencyCode] || CURRENCIES.USD;
    var sign = amount < 0 ? "-" : "";
    var absVal = Math.abs(amount);
    var dec = cur.decimals === 0 ? 0 : 2;
    var parts = absVal.toFixed(dec).split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return sign + cur.symbol + parts.join(".");
  }

  function formatSignedMoney(amount, currencyCode) {
    if (Math.abs(amount) < 0.005) return "—";
    var prefix = amount > 0 ? "+" : "";
    return prefix + formatMoney(amount, currencyCode);
  }

  function formatPercent(rate) {
    if (!Number.isFinite(rate)) return "0.00%";
    return rate.toFixed(2) + "%";
  }

  function tpl(str, vars) {
    if (!str) return "";
    return String(str).replace(/\{(\w+)\}/g, function (_, k) {
      return vars && vars[k] !== undefined ? String(vars[k]) : "";
    });
  }

  var FeeEngine = {
    CURRENCIES: CURRENCIES,
    LANG_TO_CURRENCY: LANG_TO_CURRENCY,
    COUNTRY_TO_CURRENCY: COUNTRY_TO_CURRENCY,
    MARKET_ALIASES: MARKET_ALIASES,
    MARKET_ORDER: MARKET_ORDER,
    PRESETS: PRESETS,
    PILL_ORDER: PILL_ORDER,
    COMPARE_ORDER: COMPARE_ORDER,
    roundCents: roundCents,
    roundByCurrency: roundByCurrency,
    convertCurrency: convertCurrency,
    parseAmount: parseAmount,
    buildFeeStructure: buildFeeStructure,
    detectCountryFromQuery: detectCountryFromQuery,
    filterPresets: filterPresets,
    calculateForward: calculateForward,
    calculateReverse: calculateReverse,
    calculateComparisonSavings: calculateComparisonSavings,
    calculateGoalPlan: calculateGoalPlan,
    calculateAllPlatforms: calculateAllPlatforms,
    calculateTaxFreedomDate: calculateTaxFreedomDate,
    formatPresetFormula: formatPresetFormula,
    formatGroupedNumber: formatGroupedNumber,
    formatMoney: formatMoney,
    formatSignedMoney: formatSignedMoney,
    formatPercent: formatPercent,
    tpl: tpl
  };

  root.FeeEngine = FeeEngine;

  if (typeof document === "undefined") return;

  function initUI() {
    var langSelect = document.getElementById("lang-select");
    var langPicker = document.getElementById("lang-picker");
    var langTrigger = document.getElementById("lang-trigger");
    var langTriggerLabel = document.getElementById("lang-trigger-label");
    var langMenu = document.getElementById("lang-menu");
    var themeToggle = document.getElementById("theme-toggle");
    var modeForwardBtn = document.getElementById("mode-forward");
    var modeReverseBtn = document.getElementById("mode-reverse");
    var marketSearch = document.getElementById("market-search");
    var marketPills = document.getElementById("market-pills");
    var marketCount = document.getElementById("market-count");
    var noMatches = document.getElementById("no-matches");
    var platformPills = document.getElementById("platform-pills");
    var presetSelect = document.getElementById("preset-select");
    var currencySelect = document.getElementById("currency-select");
    var amountInput = document.getElementById("amount-input");
    var priceSlider = document.getElementById("price-slider");
    var quickAmountsWrap = document.getElementById("quick-amounts");
    var goalQuickAmountsWrap = document.getElementById("goal-quick-amounts");
    var amountLabel = document.getElementById("amount-label");
    var currencyPrefix = document.getElementById("currency-prefix");
    var costCurrencyPrefix = document.getElementById("cost-currency-prefix");
    var goalCurrencyPrefix = document.getElementById("goal-currency-prefix");
    var customFields = document.getElementById("custom-fields");
    var customPctInput = document.getElementById("custom-pct");
    var customFixedInput = document.getElementById("custom-fixed");
    var addonsContainer = document.getElementById("addons-container");
    var presetNote = document.getElementById("preset-note");
    var costToggle = document.getElementById("cost-toggle");
    var costInputs = document.getElementById("cost-inputs");
    var unitCostInput = document.getElementById("unit-cost-input");
    var errorMsg = document.getElementById("error-msg");

    var primaryLabel = document.getElementById("result-primary-label");
    var primaryValue = document.getElementById("result-primary-value");
    var effectiveBadge = document.getElementById("effective-badge");
    var marginBadge = document.getElementById("margin-badge");
    var resultWarning = document.getElementById("result-warning");
    var realityCheck = document.getElementById("reality-check");

    var barNet = document.getElementById("bar-net");
    var barPlatform = document.getElementById("bar-platform");
    var barProc = document.getElementById("bar-proc");
    var barCost = document.getElementById("bar-cost");
    var legendNet = document.getElementById("legend-net");
    var legendPlatform = document.getElementById("legend-platform");
    var legendProc = document.getElementById("legend-proc");
    var legendCostWrap = document.getElementById("legend-cost-wrap");
    var legendCost = document.getElementById("legend-cost");

    var labelGross = document.getElementById("label-gross");
    var rowGross = document.getElementById("val-gross");
    var rowPlatformLabel = document.getElementById("label-platform-fee");
    var rowPlatform = document.getElementById("val-platform-fee");
    var rowProcLabel = document.getElementById("label-proc-fee");
    var rowProc = document.getElementById("val-proc-fee");
    var rowTotalFee = document.getElementById("val-total-fee");
    var rowCostItem = document.getElementById("row-cost-item");
    var valUnitCost = document.getElementById("val-unit-cost");
    var labelNet = document.getElementById("label-net");
    var rowNet = document.getElementById("val-net");
    var rowEffective = document.getElementById("val-effective");
    var rowMarginItem = document.getElementById("row-margin-item");
    var valMargin = document.getElementById("val-margin");

    var copyBtn = document.getElementById("copy-btn");
    var shareBtn = document.getElementById("share-btn");
    var csvBtn = document.getElementById("csv-btn");
    var copyStatus = document.getElementById("copy-status");

    var affiliateBox = document.getElementById("affiliate-box");
    var affiliateHeadline = document.getElementById("affiliate-headline");
    var affiliateLink = document.getElementById("affiliate-link");

    var goalInput = document.getElementById("goal-input");
    var goalUnavailable = document.getElementById("goal-unavailable");
    var goalMetrics = document.getElementById("goal-metrics");
    var goalSalesEl = document.getElementById("goal-sales");
    var goalGrossEl = document.getElementById("goal-gross");
    var goalFeesEl = document.getElementById("goal-fees");
    var goalExtraEl = document.getElementById("goal-extra");
    var goalExtraSubEl = document.getElementById("goal-extra-sub");

    var compareRace = document.getElementById("compare-race");
    var compareSubtitle = document.getElementById("compare-subtitle");
    var faqList = document.getElementById("faq-list");

    var taxCountryPills = document.getElementById("tax-country-pills");
    var taxRegionPills = document.getElementById("tax-region-pills");
    var taxCountrySelect = document.getElementById("tax-country-select");
    var taxRegionSelect = document.getElementById("tax-region-select");
    var taxRegionSearch = document.getElementById("tax-region-search");
    var taxRegionCount = document.getElementById("tax-region-count");
    var taxIncomeInput = document.getElementById("tax-income-input");
    var taxIncomeSlider = document.getElementById("tax-income-slider");
    var taxCurrencyPrefix = document.getElementById("tax-currency-prefix");
    var taxRegionNote = document.getElementById("tax-region-note");
    var taxSyncBtn = document.getElementById("tax-sync-btn");
    var taxFreedomText = document.getElementById("tax-freedom-text");
    var yearTaxSeg = document.getElementById("year-tax-seg");
    var yearYoursSeg = document.getElementById("year-yours-seg");
    var taxValNational = document.getElementById("tax-val-national");
    var taxValLocal = document.getElementById("tax-val-local");
    var taxValInsurance = document.getElementById("tax-val-insurance");
    var taxValTakehome = document.getElementById("tax-val-takehome");
    var taxValEffective = document.getElementById("tax-val-effective");
    var taxBracketsTbody = document.getElementById("tax-brackets-tbody");
    var taxInsuranceGrid = document.getElementById("tax-insurance-grid");
    var taxSourcesLabel = document.getElementById("tax-sources-label");
    var taxSourcesLinks = document.getElementById("tax-sources-links");

    var kofiBox = document.getElementById("kofi-box");
    var kofiLink = document.getElementById("kofi-link");

    if (!amountInput) return;

    var i18nMod = root.APP_I18N || { DICT: {}, detectLang: function () { return "en"; } };
    var taxMod = root.TAX_DATA || null;
    var cfg = root.SITE_CONFIG || {};

    var state = {
      lang: "en",
      mode: "forward",
      market: "US",
      marketManual: false,
      searchQuery: "",
      presetId: "gumroad_direct",
      currency: "USD",
      currencyManual: false,
      qty: 1,
      useCost: false,
      activeAddons: [],
      lastCopyText: "",
      lastRows: [],
      lastNetPayout: 42.75,
      taxCountry: "US",
      taxRegion: "us_tx",
      taxCountryManual: false,
      taxRegionQuery: "",
      taxShowAllRegions: false
    };

    function tDict() {
      return (i18nMod.DICT && i18nMod.DICT[state.lang]) || (i18nMod.DICT && i18nMod.DICT.en) || {};
    }

    function t(key, vars) {
      var d = tDict();
      var en = (i18nMod.DICT && i18nMod.DICT.en) || {};
      var val = d[key] !== undefined ? d[key] : en[key];
      return vars ? tpl(val, vars) : (val || "");
    }

    function presetText(presetId) {
      var p = PRESETS[presetId] || PRESETS.gumroad_direct;
      if (i18nMod && typeof i18nMod.localizePreset === "function") {
        return i18nMod.localizePreset(p, state.lang, formatPresetFormula(p, state.currency));
      }
      var d = tDict();
      var en = (i18nMod.DICT && i18nMod.DICT.en) || {};
      return (d.presets && d.presets[presetId]) || (en.presets && en.presets[presetId]) || p;
    }

    function addonText(addonObj) {
      if (i18nMod && typeof i18nMod.localizeAddon === "function") {
        return i18nMod.localizeAddon(addonObj, state.lang);
      }
      var d = tDict();
      var en = (i18nMod.DICT && i18nMod.DICT.en) || {};
      return (d.addons && d.addons[addonObj.id]) || (en.addons && en.addons[addonObj.id]) || addonObj.label;
    }

    // Hydrate from URL query params
    var urlLang = null;
    var urlCurrency = null;
    var urlAmount = null;
    try {
      if (root.location && root.location.search && typeof URLSearchParams !== "undefined") {
        var params = new URLSearchParams(root.location.search);
        urlLang = params.get("lang");
        var qMode = params.get("mode");
        var qPlatform = params.get("platform");
        urlAmount = params.get("amount");
        urlCurrency = params.get("currency");
        var qQty = Number(params.get("qty"));
        var qCost = params.get("cost");
        if (qMode === "reverse" || qMode === "forward") state.mode = qMode;
        if (qPlatform && PRESETS[qPlatform]) state.presetId = qPlatform;
        if (urlCurrency && CURRENCIES[urlCurrency]) {
          state.currency = urlCurrency;
          state.currencyManual = true;
          if (currencySelect) currencySelect.value = urlCurrency;
        }
        if (urlAmount !== null && !Number.isNaN(parseAmount(urlAmount)) && parseAmount(urlAmount) >= 0) {
          amountInput.value = formatGroupedNumber(urlAmount);
        }
        if ([1, 10, 50, 100, 500].indexOf(qQty) !== -1) state.qty = qQty;
        if (qCost !== null && parseAmount(qCost) > 0 && costToggle && unitCostInput) {
          state.useCost = true;
          costToggle.checked = true;
          unitCostInput.value = formatGroupedNumber(qCost);
          if (costInputs) costInputs.hidden = false;
        }
      }
    } catch (e) {}

    // Always default to English unless an explicit ?lang= parameter is provided
    state.lang = i18nMod.detectLang(urlLang);
    if (langSelect) langSelect.value = state.lang;
    state.market = (taxMod && taxMod.LANG_TO_COUNTRY[state.lang]) || "US";
    if (!urlCurrency) {
      state.currency = LANG_TO_CURRENCY[state.lang] || "USD";
      if (currencySelect) currencySelect.value = state.currency;
      if (urlAmount === null) {
        var initCur = CURRENCIES[state.currency] || CURRENCIES.USD;
        amountInput.value = formatGroupedNumber(initCur.defaultAmount);
        if (goalInput) goalInput.value = formatGroupedNumber(initCur.defaultGoal);
      }
    }

    // Theme toggle
    function updateThemeBtnLabel() {
      if (!themeToggle || !document.documentElement) return;
      var isDark = document.documentElement.getAttribute("data-theme") === "dark";
      themeToggle.textContent = isDark ? t("lightMode") : t("darkMode");
    }

    if (themeToggle && document.documentElement) {
      var prefersDark = false;
      try { prefersDark = root.matchMedia && root.matchMedia("(prefers-color-scheme: dark)").matches; } catch (e) {}
      if (prefersDark) document.documentElement.setAttribute("data-theme", "dark");
      themeToggle.addEventListener("click", function () {
        var isDark = document.documentElement.getAttribute("data-theme") === "dark";
        if (isDark) document.documentElement.removeAttribute("data-theme");
        else document.documentElement.setAttribute("data-theme", "dark");
        updateThemeBtnLabel();
      });
    }

    function selectMarket(nextMarket, isManual) {
      state.market = nextMarket;
      if (isManual) state.marketManual = true;
      if (nextMarket !== "ALL") {
        if (COUNTRY_TO_CURRENCY[nextMarket] && (!state.currencyManual || isManual)) {
          switchCurrency(COUNTRY_TO_CURRENCY[nextMarket], false);
        }
        if (taxMod && taxMod.COUNTRIES[nextMarket]) {
          setTaxCountry(nextMarket, false);
        }
      }
      var visible = filterPresets(state.market, state.searchQuery);
      if (visible.length > 0 && visible.indexOf(state.presetId) === -1) {
        state.presetId = visible[0];
        renderAddons();
      }
      renderMarketPills();
      renderPlatformPills();
      update();
    }

    function renderMarketPills() {
      if (!marketPills || typeof document.createElement !== "function") return;
      marketPills.innerHTML = "";
      for (var i = 0; i < MARKET_ORDER.length; i++) {
        (function (code) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "market-chip";
          btn.setAttribute("aria-pressed", String(code === state.market));
          if (code === "ALL") {
            btn.textContent = t("marketAll") || "All";
          } else if (taxMod && taxMod.COUNTRIES[code]) {
            btn.textContent = (taxMod.COUNTRIES[code].name[state.lang] || code).replace(/\s*\(2026.*?\)/, "");
          } else {
            btn.textContent = code;
          }
          btn.addEventListener("click", function () {
            if (marketSearch && state.searchQuery) {
              state.searchQuery = "";
              marketSearch.value = "";
            }
            selectMarket(code, true);
          });
          marketPills.appendChild(btn);
        })(MARKET_ORDER[i]);
      }
    }

    function renderPlatformPills() {
      if (!platformPills || typeof document.createElement !== "function") return;
      var visible = filterPresets(state.market, state.searchQuery);
      platformPills.innerHTML = "";
      if (marketCount) marketCount.textContent = t("marketCount", { n: visible.length });
      if (noMatches) {
        noMatches.textContent = t("marketNoMatches");
        noMatches.hidden = visible.length > 0;
      }

      for (var i = 0; i < visible.length; i++) {
        (function (id) {
          var p = PRESETS[id];
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "pill-btn";
          btn.setAttribute("aria-pressed", String(id === state.presetId));
          var dot = document.createElement("span");
          dot.className = "pill-dot";
          var label = document.createElement("span");
          var pt = presetText(id);
          label.textContent = (pt && pt.shortName) || p.shortName;
          var badge = document.createElement("span");
          badge.className = "pill-region-badge";
          badge.textContent = p.badge || "Global";
          btn.appendChild(dot);
          btn.appendChild(label);
          btn.appendChild(badge);
          btn.addEventListener("click", function () {
            state.presetId = id;
            if (presetSelect) presetSelect.value = id;
            renderPlatformPills();
            renderAddons();
            update();
          });
          platformPills.appendChild(btn);
        })(visible[i]);
      }
    }

    function renderTaxCountryPills() {
      if (!taxMod || !taxCountryPills || typeof document.createElement !== "function") return;
      taxCountryPills.innerHTML = "";
      for (var i = 0; i < taxMod.COUNTRY_ORDER.length; i++) {
        (function (cc) {
          var cObj = taxMod.COUNTRIES[cc];
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "pill-btn";
          btn.setAttribute("aria-pressed", String(cc === state.taxCountry));
          btn.textContent = (cObj.name[state.lang] || cObj.name.en).replace(/\s*\(2026.*?\)/, "");
          btn.addEventListener("click", function () {
            setTaxCountry(cc, true);
          });
          taxCountryPills.appendChild(btn);
        })(taxMod.COUNTRY_ORDER[i]);
      }
    }

    var REGION_UI_COPY = {
      en: { label: "Region / State / Prefecture ({n})", placeholder: "Filter state, prefecture, city...", more: "+ Show all {n}", less: "Show fewer" },
      ja: { label: "都道府県・州・地域を選択（全{n}件）", placeholder: "都道府県・州・都市名で絞り込み...", more: "+ 全{n}件を表示", less: "折りたたむ" },
      de: { label: "Bundesland / Region ({n})", placeholder: "Bundesland, Kanton oder Stadt suchen...", more: "+ Alle {n} anzeigen", less: "Weniger anzeigen" },
      ko: { label: "시·도 / 주 / 지역 선택 (총 {n}곳)", placeholder: "시·도, 도도부현, 주 이름 검색...", more: "+ 전체 {n}곳 보기", less: "접기" },
      es: { label: "Comunidad / Estado / Región ({n})", placeholder: "Buscar región, estado o ciudad...", more: "+ Ver las {n}", less: "Ver menos" },
      it: { label: "Regione / Stato / Prefettura ({n})", placeholder: "Filtra regione, stato o città...", more: "+ Mostra tutte ({n})", less: "Mostra meno" },
      fr: { label: "Région / État / Préfecture ({n})", placeholder: "Filtrer région, état ou ville...", more: "+ Voir les {n}", less: "Réduire" },
      pt: { label: "Região / Distrito / Estado ({n})", placeholder: "Filtrar distrito, região ou cidade...", more: "+ Ver todas ({n})", less: "Ver menos" },
      th: { label: "จังหวัด / รัฐ / พื้นที่ (ทั้งหมด {n})", placeholder: "ค้นหาจังหวัด รัฐ หรือเมือง...", more: "+ แสดงทั้งหมด {n}", less: "ซ่อนบางส่วน" },
      ar: { label: "الإمارة / الولاية / المنطقة ({n})", placeholder: "ابحث عن إمارة أو ولاية أو مدينة...", more: "+ عرض الكل ({n})", less: "عرض أقل" }
    };

    function renderTaxRegionPills() {
      if (!taxMod || !taxRegionPills || typeof document.createElement !== "function") return;
      var country = taxMod.COUNTRIES[state.taxCountry] || taxMod.COUNTRIES.US;
      var regions = country.regions || [];
      var rc = REGION_UI_COPY[state.lang] || REGION_UI_COPY.en;
      if (taxRegionCount) taxRegionCount.textContent = tpl(rc.label, { n: regions.length });
      if (taxRegionSearch) taxRegionSearch.placeholder = rc.placeholder;

      // Always populate full native dropdown with every administrative division
      if (taxRegionSelect) {
        taxRegionSelect.innerHTML = "";
        for (var s = 0; s < regions.length; s++) {
          var opt = document.createElement("option");
          opt.value = regions[s].id;
          opt.textContent = (i18nMod && typeof i18nMod.localizeRegionLabel === "function")
            ? i18nMod.localizeRegionLabel(regions[s], state.taxCountry, state.lang)
            : regions[s].label;
          taxRegionSelect.appendChild(opt);
        }
        taxRegionSelect.value = state.taxRegion;
      }

      // Filter pills by search query, or show compact featured set + "+ Show all" button
      var q = String(state.taxRegionQuery || "").trim().toLowerCase();
      var list = [];
      if (q) {
        for (var f = 0; f < regions.length; f++) {
          var hay = (regions[f].label + " " + (regions[f].note || "") + " " + regions[f].id).toLowerCase();
          if (hay.indexOf(q) !== -1) list.push(regions[f]);
        }
      } else if (state.taxShowAllRegions || regions.length <= 10) {
        list = regions.slice();
      } else {
        list = regions.slice(0, 8);
        var hasActive = false;
        for (var a = 0; a < list.length; a++) {
          if (list[a].id === state.taxRegion) { hasActive = true; break; }
        }
        if (!hasActive) {
          for (var b = 8; b < regions.length; b++) {
            if (regions[b].id === state.taxRegion) { list.unshift(regions[b]); break; }
          }
        }
      }

      taxRegionPills.innerHTML = "";
      for (var i = 0; i < list.length; i++) {
        (function (r) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "chip-btn";
          btn.setAttribute("aria-pressed", String(r.id === state.taxRegion));
          // Compact clean region chip name localized to active language
          var localizedLabel = (i18nMod && typeof i18nMod.localizeRegionLabel === "function")
            ? i18nMod.localizeRegionLabel(r, state.taxCountry, state.lang)
            : r.label;
          btn.textContent = localizedLabel.split(" — ")[0].split("(")[0].trim();
          btn.addEventListener("click", function () {
            state.taxRegion = r.id;
            if (taxRegionSelect) taxRegionSelect.value = r.id;
            renderTaxRegionPills();
            updateTaxPanel();
          });
          taxRegionPills.appendChild(btn);
        })(list[i]);
      }

      if (!q && regions.length > 10) {
        var toggleBtn = document.createElement("button");
        toggleBtn.type = "button";
        toggleBtn.className = "chip-btn chip-more";
        toggleBtn.textContent = state.taxShowAllRegions ? rc.less : tpl(rc.more, { n: regions.length });
        toggleBtn.addEventListener("click", function () {
          state.taxShowAllRegions = !state.taxShowAllRegions;
          renderTaxRegionPills();
        });
        taxRegionPills.appendChild(toggleBtn);
      }
    }

    function setTaxCountry(countryCode, isManual) {
      if (!taxMod || !taxMod.COUNTRIES[countryCode]) return;
      state.taxCountry = countryCode;
      if (isManual) state.taxCountryManual = true;
      if (taxCountrySelect) taxCountrySelect.value = countryCode;
      var country = taxMod.COUNTRIES[countryCode];
      state.taxRegion = country.regions[0].id;
      state.taxRegionQuery = "";
      state.taxShowAllRegions = false;
      if (taxRegionSearch) taxRegionSearch.value = "";
      var sc = TAX_SLIDER_CFG[countryCode] || { max: 200000, step: 2000 };
      if (taxIncomeSlider) {
        taxIncomeSlider.max = String(sc.max);
        taxIncomeSlider.step = String(sc.step);
        taxIncomeSlider.value = String(country.defaultIncome);
      }
      if (taxIncomeInput) taxIncomeInput.value = formatGroupedNumber(country.defaultIncome);
      renderTaxCountryPills();
      renderTaxRegionPills();
      updateTaxPanel();
    }

    var NATIVE_LANG_NAMES = {
      en: "English",
      ja: "日本語",
      de: "Deutsch",
      ko: "한국어",
      es: "Español",
      it: "Italiano",
      fr: "Français",
      pt: "Português",
      th: "ภาษาไทย",
      ar: "العربية"
    };

    function syncLanguageControls() {
      if (langSelect) langSelect.value = state.lang;
      if (langTriggerLabel) langTriggerLabel.textContent = NATIVE_LANG_NAMES[state.lang] || "English";
      var choiceButtons = document.querySelectorAll("[data-lang-choice]");
      for (var i = 0; i < choiceButtons.length; i++) {
        var btn = choiceButtons[i];
        var isActive = btn.getAttribute("data-lang-choice") === state.lang;
        if (btn.getAttribute("role") === "menuitemradio") {
          btn.setAttribute("aria-checked", String(isActive));
        } else {
          btn.setAttribute("aria-pressed", String(isActive));
        }
      }
      var navLinks = document.querySelectorAll("a[data-keep-lang]");
      for (var n = 0; n < navLinks.length; n++) {
        var baseHref = navLinks[n].getAttribute("data-base-href") || navLinks[n].getAttribute("href").split("?")[0];
        navLinks[n].setAttribute("data-base-href", baseHref);
        navLinks[n].setAttribute("href", state.lang === "en" ? baseHref : baseHref + "?lang=" + encodeURIComponent(state.lang));
      }
    }

    function setLangMenuOpen(open) {
      if (!langMenu || !langTrigger) return;
      langMenu.hidden = !open;
      langTrigger.setAttribute("aria-expanded", String(Boolean(open)));
    }

    function applyStaticLanguage() {
      if (document.documentElement) {
        document.documentElement.setAttribute("lang", state.lang);
        document.documentElement.setAttribute("dir", state.lang === "ar" ? "rtl" : "ltr");
      }
      if (i18nMod && typeof i18nMod.getToken === "function") {
        var docTitle = i18nMod.getToken(state.lang, "docTitle");
        if (docTitle) document.title = docTitle;
        var formulaEl = document.getElementById("formula-body");
        var formulaTxt = i18nMod.getToken(state.lang, "formulaBody");
        if (formulaEl && formulaTxt) formulaEl.textContent = formulaTxt;
      }
      syncLanguageControls();
      var nodes = document.querySelectorAll("[data-i18n]");
      for (var i = 0; i < nodes.length; i++) {
        var key = nodes[i].getAttribute("data-i18n");
        var txt = t(key);
        if (txt) nodes[i].textContent = txt;
      }

      var qtyButtons = document.querySelectorAll("[data-qty]");
      for (var b = 0; b < qtyButtons.length; b++) {
        var n = Number(qtyButtons[b].getAttribute("data-qty")) || 1;
        qtyButtons[b].textContent = n === 1 ? t("saleUnit", { n: n }) : t("salesUnit", { n: n });
      }

      // Collapsible clean FAQs
      if (faqList && typeof document.createElement === "function") {
        var d = tDict();
        var faqs = (d && d.faqs) || (i18nMod.DICT && i18nMod.DICT.en && i18nMod.DICT.en.faqs) || [];
        faqList.innerHTML = "";
        for (var f = 0; f < faqs.length; f++) {
          var det = document.createElement("details");
          det.className = "clean-fold";
          var sum = document.createElement("summary");
          sum.textContent = faqs[f].q;
          var p = document.createElement("p");
          p.textContent = faqs[f].a;
          det.appendChild(sum);
          det.appendChild(p);
          faqList.appendChild(det);
        }
      }

      if (kofiBox && kofiLink) {
        var kofiUrl = (cfg.KOFI_URL || "").trim();
        if (kofiUrl) {
          kofiLink.href = kofiUrl;
          kofiLink.textContent = t("kofiCta") || cfg.KOFI_CTA_TEXT || "Buy a coffee on Ko-fi";
          kofiBox.hidden = false;
        } else {
          kofiBox.hidden = true;
        }
      }

      if (marketSearch) {
        marketSearch.placeholder = t("marketSearchPlaceholder");
      }
      renderMarketPills();
      renderPlatformPills();
      updateThemeBtnLabel();
      amountLabel.textContent = state.mode === "forward" ? t("labelAmountForward") : t("labelAmountReverse");

      if (taxMod && !state.taxCountryManual) {
        var mapped = taxMod.LANG_TO_COUNTRY[state.lang] || "US";
        if (mapped !== state.taxCountry) {
          setTaxCountry(mapped, false);
        } else {
          renderTaxCountryPills();
          renderTaxRegionPills();
        }
      } else {
        renderTaxCountryPills();
        renderTaxRegionPills();
      }
    }

    function syncUrl() {
      try {
        if (!root.history || !root.history.replaceState || typeof URLSearchParams === "undefined") return;
        var params = new URLSearchParams();
        if (state.lang !== "en") params.set("lang", state.lang);
        params.set("platform", state.presetId);
        params.set("mode", state.mode);
        var rawAmt = parseAmount(amountInput.value);
        params.set("amount", Number.isNaN(rawAmt) ? "0" : String(rawAmt));
        if (state.currency !== "USD") params.set("currency", state.currency);
        if (state.qty !== 1) params.set("qty", String(state.qty));
        if (state.useCost && unitCostInput && parseAmount(unitCostInput.value) > 0) {
          params.set("cost", String(parseAmount(unitCostInput.value)));
        }
        root.history.replaceState(null, "", "?" + params.toString());
      } catch (e) {}
    }

    function renderAddons() {
      var preset = PRESETS[state.presetId] || PRESETS.gumroad_direct;
      var pt = presetText(state.presetId);
      state.activeAddons = [];
      addonsContainer.innerHTML = "";

      if (preset.id === "custom") {
        customFields.hidden = false;
        addonsContainer.hidden = true;
      } else {
        customFields.hidden = true;
        if (preset.addons && preset.addons.length > 0) {
          for (var i = 0; i < preset.addons.length; i++) {
            (function (addon) {
              var label = document.createElement("label");
              label.className = "checkbox-label";
              var cb = document.createElement("input");
              cb.type = "checkbox";
              cb.value = addon.id;
              cb.addEventListener("change", function () {
                if (cb.checked) {
                  if (state.activeAddons.indexOf(addon.id) === -1) state.activeAddons.push(addon.id);
                } else {
                  state.activeAddons = state.activeAddons.filter(function (id) { return id !== addon.id; });
                }
                update();
              });
              var span = document.createElement("span");
              span.textContent = addonText(addon);
              label.appendChild(cb);
              label.appendChild(span);
              addonsContainer.appendChild(label);
            })(preset.addons[i]);
          }
          addonsContainer.hidden = false;
        } else {
          addonsContainer.hidden = true;
        }
      }

      if (presetNote) presetNote.textContent = pt.note || preset.note;
    }

    function updateRealityCheck(result) {
      if (!realityCheck) return;
      var cur = CURRENCIES[state.currency] || CURRENCIES.USD;
      if (result.grossPrice <= 0 || result.totalFee <= 0) {
        realityCheck.textContent = t("realityFree");
        return;
      }
      var count = state.qty > 1 ? state.qty : 100;
      var batchFee = roundCents(result.totalFee * count);
      var coffees = Math.max(1, Math.round(batchFee / (cur.coffeePrice || 5)));
      var totalStr = formatMoney(batchFee, state.currency);
      if (coffees < 60) {
        realityCheck.textContent = t("realityTiny", { count: count, total: totalStr, coffees: coffees });
      } else if (coffees < 220) {
        realityCheck.textContent = t("realityMid", { count: count, total: totalStr });
      } else {
        realityCheck.textContent = t("realityBig", { count: count, total: totalStr });
      }
    }

    function updateSplitBar(result) {
      if (!barNet || !barPlatform || !barProc) return;
      var hasCost = state.useCost && result.unitCost > 0;
      if (legendCostWrap) legendCostWrap.hidden = !hasCost;

      if (result.grossPrice <= 0) {
        barNet.style.width = "100%";
        barPlatform.style.width = "0%";
        barProc.style.width = "0%";
        if (barCost) barCost.style.width = "0%";
        if (legendNet) legendNet.textContent = t("legendKeep", { pct: "0.0" });
        if (legendPlatform) legendPlatform.textContent = t("legendPlatform", { pct: "0.0" });
        if (legendProc) legendProc.textContent = t("legendProc", { pct: "0.0" });
        if (legendCost) legendCost.textContent = t("legendCost", { pct: "0.0" });
        return;
      }
      var netPct = Math.max(0, (result.netPayout / result.grossPrice) * 100);
      var platPct = Math.max(0, (result.platformFee / result.grossPrice) * 100);
      var procPct = Math.max(0, (result.procFee / result.grossPrice) * 100);
      var costPct = hasCost ? Math.max(0, (result.unitCost / result.grossPrice) * 100) : 0;
      var sum = netPct + platPct + procPct + costPct;
      if (sum > 0) {
        barNet.style.width = ((netPct / sum) * 100).toFixed(2) + "%";
        barPlatform.style.width = ((platPct / sum) * 100).toFixed(2) + "%";
        barProc.style.width = ((procPct / sum) * 100).toFixed(2) + "%";
        if (barCost) barCost.style.width = ((costPct / sum) * 100).toFixed(2) + "%";
      }
      if (legendNet) legendNet.textContent = t("legendKeep", { pct: netPct.toFixed(1) });
      if (legendPlatform) legendPlatform.textContent = t("legendPlatform", { pct: platPct.toFixed(1) });
      if (legendProc) legendProc.textContent = t("legendProc", { pct: procPct.toFixed(1) });
      if (legendCost) legendCost.textContent = t("legendCost", { pct: costPct.toFixed(1) });
    }

    function renderCurrencyChips() {
      var cur = CURRENCIES[state.currency] || CURRENCIES.USD;
      if (quickAmountsWrap && typeof document.createElement === "function") {
        quickAmountsWrap.innerHTML = "";
        for (var i = 0; i < cur.quickAmounts.length; i++) {
          (function (val) {
            var btn = document.createElement("button");
            btn.type = "button";
            btn.className = "chip-btn";
            btn.textContent = cur.symbol + formatGroupedNumber(val);
            btn.addEventListener("click", function () {
              amountInput.value = formatGroupedNumber(val);
              update();
            });
            quickAmountsWrap.appendChild(btn);
          })(cur.quickAmounts[i]);
        }
      }
      if (goalQuickAmountsWrap && typeof document.createElement === "function") {
        goalQuickAmountsWrap.innerHTML = "";
        for (var g = 0; g < cur.goalPresets.length; g++) {
          (function (gVal) {
            var gBtn = document.createElement("button");
            gBtn.type = "button";
            gBtn.className = "chip-btn";
            gBtn.textContent = cur.symbol + formatGroupedNumber(gVal);
            gBtn.addEventListener("click", function () {
              if (goalInput) {
                goalInput.value = formatGroupedNumber(gVal);
                update();
              }
            });
            goalQuickAmountsWrap.appendChild(gBtn);
          })(cur.goalPresets[g]);
        }
      }
    }

    function switchCurrency(nextCode, isManual) {
      if (!CURRENCIES[nextCode]) return;
      var prevCode = state.currency;
      state.currency = nextCode;
      if (isManual) state.currencyManual = true;
      if (currencySelect) currencySelect.value = nextCode;
      if (prevCode !== nextCode) {
        var curAmount = parseAmount(amountInput.value);
        if (!Number.isNaN(curAmount) && curAmount > 0) {
          amountInput.value = formatGroupedNumber(convertCurrency(curAmount, prevCode, nextCode));
        } else {
          amountInput.value = formatGroupedNumber(CURRENCIES[nextCode].defaultAmount);
        }
        if (goalInput) {
          var curGoal = parseAmount(goalInput.value);
          if (!Number.isNaN(curGoal) && curGoal > 0) {
            goalInput.value = formatGroupedNumber(convertCurrency(curGoal, prevCode, nextCode));
          } else {
            goalInput.value = formatGroupedNumber(CURRENCIES[nextCode].defaultGoal);
          }
        }
      }
      renderCurrencyChips();
    }

    function updateGoalPlanner(result) {
      if (!goalInput || !goalMetrics) return;
      var targetMonthly = parseAmount(goalInput.value);
      var plan = calculateGoalPlan(targetMonthly, result, cfg, state.currency);
      if (!plan) {
        if (goalUnavailable) {
          goalUnavailable.textContent = t("goalUnavailable");
          goalUnavailable.hidden = false;
        }
        goalMetrics.hidden = true;
        return;
      }
      if (goalUnavailable) goalUnavailable.hidden = true;
      goalMetrics.hidden = false;
      if (goalSalesEl) goalSalesEl.textContent = t("goalSalesCount", { n: plan.salesNeeded.toLocaleString() });
      if (goalGrossEl) goalGrossEl.textContent = formatMoney(plan.grossNeeded, state.currency);
      if (goalFeesEl) goalFeesEl.textContent = formatMoney(plan.feesPaid, state.currency);
      if (goalExtraEl) goalExtraEl.textContent = plan.extraSales > 0 ? "+" + plan.extraSales : "0";
      if (goalExtraSubEl) {
        goalExtraSubEl.textContent = plan.extraSales > 0 ? t("goalExtraMore", { n: plan.extraSales }) : t("goalExtraNone");
      }
    }

    function updateComparisonRace(parsedAmount, currentResult, activeCost) {
      if (!compareRace || typeof document.createElement !== "function") return;
      var cur = CURRENCIES[state.currency] || CURRENCIES.USD;
      var amountForTable = parsedAmount > 0 ? parsedAmount : cur.defaultAmount;
      var qty = state.qty;

      if (compareSubtitle) {
        var qtyStr = qty > 1 ? " × " + qty : "";
        compareSubtitle.textContent =
          state.mode === "forward"
            ? t("compareSubForward", { amount: formatMoney(amountForTable, state.currency), qty: qtyStr })
            : t("compareSubReverse", { amount: formatMoney(amountForTable, state.currency), qty: qtyStr });
      }

      var visibleCompare = filterPresets(state.market, state.searchQuery);
      var rows = calculateAllPlatforms(amountForTable, state.mode, activeCost, state.currency, visibleCompare.length > 0 ? visibleCompare : null);
      state.lastRows = rows;
      compareRace.innerHTML = "";

      // Find best net (or lowest gross) for visual bar scale
      var maxVal = 0.01;
      for (var m = 0; m < rows.length; m++) {
        var v = state.mode === "forward" ? Math.max(0, rows[m].result.netPayout) : rows[m].result.grossPrice;
        if (v > maxVal) maxVal = v;
      }

      for (var i = 0; i < rows.length; i++) {
        (function (row) {
          var div = document.createElement("div");
          var isSelected = row.id === state.presetId;
          div.className = isSelected ? "race-row active-row" : "race-row";
          div.setAttribute("role", "button");
          div.setAttribute("tabindex", "0");
          function selectRow() {
            state.presetId = row.id;
            if (presetSelect) presetSelect.value = row.id;
            if (marketSearch) {
        marketSearch.placeholder = t("marketSearchPlaceholder");
      }
      renderMarketPills();
      renderPlatformPills();
            renderAddons();
            update();
          }
          div.addEventListener("click", selectRow);
          div.addEventListener("keydown", function (ev) {
            if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); selectRow(); }
          });

          var pt = presetText(row.id);
          var left = document.createElement("div");
          left.className = "race-left";

          var titleLine = document.createElement("div");
          titleLine.className = "race-title-line";
          var nameSpan = document.createElement("span");
          nameSpan.className = "race-name";
          nameSpan.textContent = pt.shortName || row.preset.shortName;
          titleLine.appendChild(nameSpan);
          if (isSelected) {
            var tag = document.createElement("span");
            tag.className = "row-tag";
            tag.textContent = t("tagSelected");
            titleLine.appendChild(tag);
          }
          var fSpan = document.createElement("span");
          fSpan.className = "race-formula";
          fSpan.textContent = row.feeStruct ? formatPresetFormula(row.feeStruct, state.currency) : row.preset.formulaText;
          titleLine.appendChild(fSpan);

          var track = document.createElement("div");
          track.className = "race-track";
          var fill = document.createElement("div");
          fill.className = "race-fill";
          var barPct =
            state.mode === "forward"
              ? Math.max(4, Math.min(100, (Math.max(0, row.result.netPayout) / maxVal) * 100))
              : Math.max(10, Math.min(100, (row.result.grossPrice / maxVal) * 100));
          fill.style.width = barPct.toFixed(1) + "%";
          track.appendChild(fill);

          left.appendChild(titleLine);
          left.appendChild(track);

          var right = document.createElement("div");
          right.className = "race-right";
          var prim = document.createElement("span");
          prim.className = "race-primary";
          var rowPrimary =
            state.mode === "forward"
              ? roundCents(row.result.netPayout * qty)
              : roundCents(row.result.grossPrice * qty);
          prim.textContent = formatMoney(rowPrimary, state.currency);

          var meta = document.createElement("span");
          meta.className = "race-meta";
          var feeTxt = "-" + formatMoney(roundCents(row.result.totalFee * qty), state.currency) + " (" + formatPercent(row.result.effectiveRate) + ")";
          if (!isSelected && parsedAmount > 0) {
            var diff = roundCents((currentResult.totalFee - row.result.totalFee) * qty);
            if (diff > 0.005) {
              meta.innerHTML = feeTxt + ' · <span class="delta-pos">' + formatSignedMoney(diff, state.currency) + "</span>";
            } else {
              meta.textContent = feeTxt + " · " + formatSignedMoney(diff, state.currency);
            }
          } else {
            meta.textContent = feeTxt;
          }

          right.appendChild(prim);
          right.appendChild(meta);
          div.appendChild(left);
          div.appendChild(right);
          compareRace.appendChild(div);
        })(rows[i]);
      }
    }

    function updateAffiliateBox(result) {
      if (!affiliateBox || !affiliateLink || !affiliateHeadline) return;
      var affUrl = (cfg.AFFILIATE_URL || "").trim();
      if (!affUrl) { affiliateBox.hidden = true; return; }

      affiliateLink.href = affUrl;
      affiliateLink.textContent = t("affCta") || cfg.AFFILIATE_CTA_TEXT || "Try Systeme.io free →";

      var altName = cfg.AFFILIATE_COMPARE_NAME || "Systeme.io Free";
      var altLabel = cfg.AFFILIATE_COMPARE_LABEL || "0% platform fee";
      if (!result.error && result.grossPrice > 0) {
        var cmp = calculateComparisonSavings(result.grossPrice, result.totalFee, cfg, state.currency);
        if (cmp.savingsPerSale > 0.009) {
          var batchCount = state.qty > 1 ? state.qty : 100;
          var batchSavings = roundCents(cmp.savingsPerSale * batchCount);
          affiliateHeadline.textContent = t("affSave", {
            perSale: formatMoney(cmp.savingsPerSale, state.currency),
            batch: formatMoney(batchSavings, state.currency),
            count: batchCount,
            altName: altName,
            altLabel: altLabel
          });
        } else {
          affiliateHeadline.textContent = t("affNeutral", { altName: altName, altLabel: altLabel });
        }
      } else {
        affiliateHeadline.textContent = t("affFallback", { altName: altName, altLabel: altLabel });
      }
      affiliateBox.hidden = false;
    }

    function updateTaxPanel() {
      if (!taxMod || !taxIncomeInput) return;
      var country = taxMod.COUNTRIES[state.taxCountry] || taxMod.COUNTRIES.US;
      var curInfo = CURRENCIES[country.currency] || CURRENCIES.USD;
      if (taxCurrencyPrefix) taxCurrencyPrefix.textContent = curInfo.symbol;

      var annualInc = parseAmount(taxIncomeInput.value);
      if (Number.isNaN(annualInc) || annualInc < 0) annualInc = 0;

      var est = taxMod.estimateAnnualTaxes(state.taxCountry, state.taxRegion, annualInc);
      if (taxRegionNote) {
        taxRegionNote.textContent = (i18nMod && typeof i18nMod.localizeRegionNote === "function")
          ? i18nMod.localizeRegionNote(est.region, country, state.lang)
          : (est.region.note || "");
      }
      if (taxValNational) taxValNational.textContent = formatMoney(est.nationalTax, country.currency);
      if (taxValLocal) taxValLocal.textContent = formatMoney(est.localTax, country.currency);
      if (taxValInsurance) taxValInsurance.textContent = formatMoney(est.insurance, country.currency);
      if (taxValTakehome) taxValTakehome.textContent = formatMoney(est.takeHome, country.currency);
      if (taxValEffective) {
        taxValEffective.textContent = t("taxEffectiveSub", { rate: formatPercent(est.effectiveTotalRate) });
      }

      // Tax Freedom Day visual timeline!
      var freedom = calculateTaxFreedomDate(est.effectiveTotalRate, state.lang);
      if (taxFreedomText) {
        taxFreedomText.textContent = freedom
          ? t("taxFreedomText", { date: freedom.label })
          : t("taxFreedomZero");
      }
      if (yearTaxSeg && yearYoursSeg) {
        var taxW = freedom ? freedom.pct : 0;
        yearTaxSeg.style.width = taxW.toFixed(1) + "%";
        yearYoursSeg.style.width = Math.max(0, 100 - taxW).toFixed(1) + "%";
      }

      if (taxBracketsTbody && typeof document.createElement === "function") {
        var displayBrackets = est.activeBrackets || country.brackets;
        taxBracketsTbody.innerHTML = "";
        for (var i = 0; i < displayBrackets.length; i++) {
          var b = displayBrackets[i];
          var tr = document.createElement("tr");
          var isActive = annualInc > 0 && i === est.bracketIndex;
          if (isActive) tr.className = "active-row";

          var tdRange = document.createElement("td");
          var minStr = formatMoney(b.min, country.currency);
          tdRange.textContent = b.max === null ? minStr + "+" : minStr + " – " + formatMoney(b.max, country.currency);

          var tdRate = document.createElement("td");
          tdRate.className = "num";
          tdRate.textContent = b.displayRate ? b.displayRate : (b.rate * 100).toFixed(1).replace(/\.0$/, "") + "%";

          var tdStatus = document.createElement("td");
          if (isActive) {
            var badge = document.createElement("span");
            badge.className = "row-tag";
            badge.textContent = t("taxCurrentBracket");
            tdStatus.appendChild(badge);
          } else {
            tdStatus.textContent = "—";
          }
          tr.appendChild(tdRange);
          tr.appendChild(tdRate);
          tr.appendChild(tdStatus);
          taxBracketsTbody.appendChild(tr);
        }
      }

      if (taxInsuranceGrid && typeof document.createElement === "function") {
        var insList = (i18nMod && typeof i18nMod.localizeInsuranceSummary === "function")
          ? i18nMod.localizeInsuranceSummary(country, state.lang)
          : country.insuranceSummary;
        taxInsuranceGrid.innerHTML = "";
        for (var s = 0; s < insList.length; s++) {
          var item = insList[s];
          var box = document.createElement("div");
          box.className = "insurance-item";
          var titleEl = document.createElement("p");
          titleEl.className = "insurance-item-name";
          titleEl.textContent = item.name;
          var rateEl = document.createElement("p");
          rateEl.className = "insurance-item-rate";
          rateEl.textContent = item.rate;
          box.appendChild(titleEl);
          box.appendChild(rateEl);
          taxInsuranceGrid.appendChild(box);
        }
      }

      if (taxSourcesLabel) taxSourcesLabel.textContent = t("taxSourcesLabel", { date: taxMod.LAST_VERIFIED });
      if (taxSourcesLinks && typeof document.createElement === "function") {
        taxSourcesLinks.innerHTML = "";
        for (var u = 0; u < country.sources.length; u++) {
          if (u > 0) taxSourcesLinks.appendChild(document.createTextNode(" · "));
          var a = document.createElement("a");
          a.href = country.sources[u].url;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.textContent = country.sources[u].label;
          taxSourcesLinks.appendChild(a);
        }
      }
    }

    function updateQtyButtons() {
      var qtyButtons = document.querySelectorAll("[data-qty]");
      for (var i = 0; i < qtyButtons.length; i++) {
        var val = Number(qtyButtons[i].getAttribute("data-qty"));
        qtyButtons[i].setAttribute("aria-pressed", String(val === state.qty));
      }
    }

    function syncPriceSliderRange() {
      if (!priceSlider) return;
      var cur = CURRENCIES[state.currency] || CURRENCIES.USD;
      priceSlider.min = String(cur.sliderMin || 1);
      priceSlider.max = String(cur.sliderMax || 500);
      priceSlider.step = String(cur.sliderStep || 1);
      var val = parseAmount(amountInput.value);
      if (!Number.isNaN(val) && val >= 0) {
        priceSlider.value = String(Math.min(cur.sliderMax || 500, Math.max(cur.sliderMin || 1, val)));
      }
    }

    function update() {
      var cur = CURRENCIES[state.currency] || CURRENCIES.USD;
      currencyPrefix.textContent = cur.symbol;
      if (costCurrencyPrefix) costCurrencyPrefix.textContent = cur.symbol;
      if (goalCurrencyPrefix) goalCurrencyPrefix.textContent = cur.symbol;

      var parsed = parseAmount(amountInput.value);
      var customPct = parseAmount(customPctInput ? customPctInput.value : "10");
      var customFixed = parseAmount(customFixedInput ? customFixedInput.value : "0.50");
      var rawCost = state.useCost && unitCostInput ? parseAmount(unitCostInput.value) : 0;

      if (Number.isNaN(parsed) || parsed < 0) {
        errorMsg.textContent = t("errAmount");
        errorMsg.hidden = false;
        return;
      }
      if (state.useCost && (Number.isNaN(rawCost) || rawCost < 0)) {
        errorMsg.textContent = t("errCostNeg");
        errorMsg.hidden = false;
        return;
      }
      if (state.presetId === "custom" && (Number.isNaN(customPct) || Number.isNaN(customFixed))) {
        errorMsg.textContent = t("errCustom");
        errorMsg.hidden = false;
        return;
      }

      var feeStruct = buildFeeStructure(state.presetId, state.activeAddons, {
        pct: customPct,
        fixed: customFixed
      }, state.currency);

      var result =
        state.mode === "forward"
          ? calculateForward(parsed, feeStruct, rawCost)
          : calculateReverse(parsed, feeStruct, rawCost);

      if (result.error) {
        errorMsg.textContent = t(result.error) || result.error;
        errorMsg.hidden = false;
        return;
      }

      errorMsg.hidden = true;
      var qty = state.qty;
      var hasCost = state.useCost && rawCost > 0;
      var pt = presetText(state.presetId);

      if (state.mode === "forward") {
        primaryLabel.textContent = hasCost ? t("primaryForwardProfit") : t("primaryForward");
        primaryValue.textContent = formatMoney(roundCents(result.netPayout * qty), state.currency);
      } else {
        primaryLabel.textContent =
          qty > 1
            ? t("primaryReverseMulti", { total: formatMoney(roundCents(parsed * qty), state.currency) })
            : t("primaryReverse");
        primaryValue.textContent = formatMoney(result.grossPrice, state.currency);
      }

      if (effectiveBadge) effectiveBadge.textContent = t("totalFeeBadge", { rate: formatPercent(result.effectiveRate) });
      if (marginBadge) {
        if (hasCost && result.grossPrice > 0) {
          marginBadge.textContent = t("marginBadge", { rate: formatPercent(result.profitMargin) });
          marginBadge.hidden = false;
        } else {
          marginBadge.hidden = true;
        }
      }

      if (result.netPayout < 0) {
        primaryValue.classList.add("negative");
        resultWarning.textContent = t("lossWarning");
        resultWarning.hidden = false;
      } else {
        primaryValue.classList.remove("negative");
        resultWarning.hidden = true;
      }

      if (labelGross) {
        labelGross.textContent =
          qty > 1
            ? t("rowGrossMulti", { n: qty, price: formatMoney(result.grossPrice, state.currency) })
            : t("rowGross");
      }
      if (labelNet) labelNet.textContent = hasCost ? t("rowProfit") : t("rowNet");

      rowGross.textContent = formatMoney(roundCents(result.grossPrice * qty), state.currency);
      rowPlatformLabel.textContent = pt.platformLabel || feeStruct.preset.platformLabel;
      rowPlatform.textContent = "-" + formatMoney(roundCents(result.platformFee * qty), state.currency);
      rowProcLabel.textContent = pt.procLabel || feeStruct.preset.procLabel;
      rowProc.textContent = "-" + formatMoney(roundCents(result.procFee * qty), state.currency);
      rowTotalFee.textContent = "-" + formatMoney(roundCents(result.totalFee * qty), state.currency);

      if (rowCostItem && valUnitCost) {
        rowCostItem.hidden = !hasCost;
        valUnitCost.textContent = "-" + formatMoney(roundCents(result.unitCost * qty), state.currency);
      }
      if (rowMarginItem && valMargin) {
        rowMarginItem.hidden = !hasCost;
        valMargin.textContent = formatPercent(result.profitMargin);
      }

      rowNet.textContent = formatMoney(roundCents(result.netPayout * qty), state.currency);
      rowEffective.textContent = formatPercent(result.effectiveRate);
      state.lastNetPayout = roundCents(result.netPayout * qty);

      updateSplitBar(result);
      updateRealityCheck(result);
      updateGoalPlanner(result);
      updateComparisonRace(parsed, result, rawCost);
      updateAffiliateBox(result);
      syncPriceSliderRange();
      syncUrl();

      var lines = [
        (pt.name || feeStruct.preset.name) + " (" + (state.mode === "forward" ? t("modeForward") : t("modeReverse")) + ")",
        t("rowGross") + ": " + formatMoney(roundCents(result.grossPrice * qty), state.currency),
        t("rowTotalFees") + ": -" + formatMoney(roundCents(result.totalFee * qty), state.currency) + " (" + formatPercent(result.effectiveRate) + ")",
        (hasCost ? t("rowProfit") : t("rowNet")) + ": " + formatMoney(roundCents(result.netPayout * qty), state.currency)
      ];
      state.lastCopyText = lines.join("\n");
    }

    function setMode(nextMode) {
      state.mode = nextMode;
      var isForward = nextMode === "forward";
      modeForwardBtn.setAttribute("aria-pressed", String(isForward));
      modeReverseBtn.setAttribute("aria-pressed", String(!isForward));
      amountLabel.textContent = isForward ? t("labelAmountForward") : t("labelAmountReverse");
      update();
    }

    function selectLanguage(nextLang) {
      if (!nextLang) return;
      state.lang = i18nMod.detectLang(nextLang);
      if (!state.currencyManual) {
        var nextCur = LANG_TO_CURRENCY[state.lang] || "USD";
        switchCurrency(nextCur, false);
      }
      if (!state.marketManual && taxMod) {
        state.market = taxMod.LANG_TO_COUNTRY[state.lang] || "US";
      }
      setLangMenuOpen(false);
      applyStaticLanguage();
      renderAddons();
      update();
      updateTaxPanel();
    }

    if (langSelect) {
      langSelect.addEventListener("change", function () {
        selectLanguage(langSelect.value);
      });
    }

    if (langTrigger && langMenu) {
      langTrigger.addEventListener("click", function (ev) {
        ev.stopPropagation();
        setLangMenuOpen(langMenu.hidden);
      });
      document.addEventListener("click", function (ev) {
        if (!langMenu.hidden && langPicker && !langPicker.contains(ev.target)) {
          setLangMenuOpen(false);
        }
      });
      document.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape" && !langMenu.hidden) {
          setLangMenuOpen(false);
          langTrigger.focus();
        }
      });
    }

    var langChoiceBtns = document.querySelectorAll("[data-lang-choice]");
    for (var lc = 0; lc < langChoiceBtns.length; lc++) {
      langChoiceBtns[lc].addEventListener("click", function (ev) {
        var code = ev.currentTarget.getAttribute("data-lang-choice");
        selectLanguage(code);
      });
    }

    if (marketSearch) {
      marketSearch.addEventListener("input", function () {
        state.searchQuery = marketSearch.value;
        var detected = detectCountryFromQuery(state.searchQuery);
        if (detected && state.market !== "ALL") {
          state.market = "ALL";
        }
        renderMarketPills();
        renderPlatformPills();
        update();
      });
    }

    modeForwardBtn.addEventListener("click", function () { setMode("forward"); });
    modeReverseBtn.addEventListener("click", function () { setMode("reverse"); });

    if (currencySelect) {
      currencySelect.addEventListener("change", function () {
        switchCurrency(currencySelect.value, true);
        update();
      });
    }

    amountInput.addEventListener("input", function () {
      formatInputWithCaret(amountInput);
      update();
    });
    if (priceSlider) {
      priceSlider.addEventListener("input", function () {
        amountInput.value = formatGroupedNumber(priceSlider.value);
        update();
      });
    }
    if (customPctInput) customPctInput.addEventListener("input", update);
    if (customFixedInput) {
      customFixedInput.addEventListener("input", function () {
        formatInputWithCaret(customFixedInput);
        update();
      });
    }
    if (unitCostInput) {
      unitCostInput.addEventListener("input", function () {
        formatInputWithCaret(unitCostInput);
        update();
      });
    }
    if (goalInput) {
      goalInput.addEventListener("input", function () {
        formatInputWithCaret(goalInput);
        update();
      });
    }

    if (costToggle) {
      costToggle.addEventListener("change", function () {
        state.useCost = Boolean(costToggle.checked);
        if (costInputs) costInputs.hidden = !state.useCost;
        update();
      });
    }

    if (taxRegionSelect) {
      taxRegionSelect.addEventListener("change", function () {
        state.taxRegion = taxRegionSelect.value;
        renderTaxRegionPills();
        updateTaxPanel();
      });
    }

    if (taxRegionSearch) {
      taxRegionSearch.addEventListener("input", function () {
        state.taxRegionQuery = taxRegionSearch.value;
        renderTaxRegionPills();
      });
    }

    if (taxIncomeInput) {
      taxIncomeInput.addEventListener("input", function () {
        formatInputWithCaret(taxIncomeInput);
        if (taxIncomeSlider) {
          var v = parseAmount(taxIncomeInput.value);
          if (!Number.isNaN(v) && v >= 0) taxIncomeSlider.value = String(Math.min(Number(taxIncomeSlider.max), v));
        }
        updateTaxPanel();
      });
    }
    if (taxIncomeSlider) {
      taxIncomeSlider.addEventListener("input", function () {
        if (taxIncomeInput) taxIncomeInput.value = formatGroupedNumber(taxIncomeSlider.value);
        updateTaxPanel();
      });
    }
    if (taxSyncBtn) {
      taxSyncBtn.addEventListener("click", function () {
        if (!taxIncomeInput || !taxMod) return;
        var country = taxMod.COUNTRIES[state.taxCountry] || taxMod.COUNTRIES.US;
        var annualizedInCalcCur = Math.max(0, roundCents(state.lastNetPayout * 12));
        var annualizedInTaxCur = convertCurrency(annualizedInCalcCur, state.currency, country.currency);
        taxIncomeInput.value = formatGroupedNumber(annualizedInTaxCur);
        if (taxIncomeSlider) taxIncomeSlider.value = String(Math.min(Number(taxIncomeSlider.max), annualizedInTaxCur));
        updateTaxPanel();
      });
    }

    var quickButtons = document.querySelectorAll("[data-quick-amount]");
    for (var q = 0; q < quickButtons.length; q++) {
      quickButtons[q].addEventListener("click", function (ev) {
        amountInput.value = formatGroupedNumber(ev.currentTarget.getAttribute("data-quick-amount"));
        update();
      });
    }

    var goalButtons = document.querySelectorAll("[data-goal]");
    for (var g = 0; g < goalButtons.length; g++) {
      goalButtons[g].addEventListener("click", function (ev) {
        if (goalInput) {
          goalInput.value = formatGroupedNumber(ev.currentTarget.getAttribute("data-goal"));
          update();
        }
      });
    }

    var qtyButtons = document.querySelectorAll("[data-qty]");
    for (var b = 0; b < qtyButtons.length; b++) {
      qtyButtons[b].addEventListener("click", function (ev) {
        state.qty = Number(ev.currentTarget.getAttribute("data-qty")) || 1;
        updateQtyButtons();
        update();
      });
    }

    function showToast(msg) {
      if (!copyStatus) return;
      copyStatus.textContent = msg;
      setTimeout(function () { copyStatus.textContent = ""; }, 2000);
    }

    function copyText(text, label) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { showToast(label); }, function () { fallbackCopy(text); showToast(label); });
      } else {
        fallbackCopy(text); showToast(label);
      }
    }

    copyBtn.addEventListener("click", function () {
      if (state.lastCopyText) copyText(state.lastCopyText, t("copiedBreakdown"));
    });

    if (shareBtn) {
      shareBtn.addEventListener("click", function () {
        var shareUrl = (root.location && root.location.href) ? root.location.href : (cfg.SITE_URL || "");
        copyText(shareUrl, t("copiedShare"));
      });
    }

    if (csvBtn) {
      csvBtn.addEventListener("click", function () {
        if (!state.lastRows || !state.lastRows.length) return;
        var qty = state.qty;
        var header = ["Platform", "Formula", "Currency", "Volume", "Gross", "TotalFees", "EffectiveRate%", "NetPayout"];
        var lines = [header.join(",")];
        for (var i = 0; i < state.lastRows.length; i++) {
          var r = state.lastRows[i];
          var res = r.result;
          var pt = presetText(r.id);
          lines.push([
            '"' + String(pt.shortName || r.preset.shortName).replace(/"/g, '""') + '"',
            '"' + String(r.preset.formulaText).replace(/"/g, '""') + '"',
            state.currency, qty,
            roundCents(res.grossPrice * qty).toFixed(2),
            roundCents(res.totalFee * qty).toFixed(2),
            res.effectiveRate.toFixed(2),
            roundCents(res.netPayout * qty).toFixed(2)
          ].join(","));
        }
        try {
          var blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
          var url = URL.createObjectURL(blob);
          var a = document.createElement("a");
          a.href = url;
          a.download = "takehome-" + state.currency.toLowerCase() + ".csv";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
          showToast(t("exportedCsv"));
        } catch (e) {}
      });
    }

    function fallbackCopy(text) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "absolute";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
    }

    if (taxMod) {
      var initCountry = taxMod.LANG_TO_COUNTRY[state.lang] || "US";
      setTaxCountry(initCountry, false);
    }
    renderCurrencyChips();
    applyStaticLanguage();
    renderAddons();
    updateQtyButtons();
    setMode(state.mode);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initUI);
  } else {
    initUI();
  }
})(typeof window !== "undefined" ? window : globalThis);
