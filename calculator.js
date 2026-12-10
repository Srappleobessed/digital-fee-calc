(function (root) {
  "use strict";

  var CURRENCIES = {
    USD: { symbol: "$", code: "USD", decimals: 2, fxFromUsd: 1, coffeePrice: 5, defaultAmount: 50, sliderMin: 1, sliderMax: 500, sliderStep: 1, quickAmounts: [10, 29, 49, 99, 250], defaultGoal: 1000, goalPresets: [500, 1000, 3000, 5000] },
    JPY: { symbol: "¥", code: "JPY", decimals: 0, fxFromUsd: 150, coffeePrice: 600, defaultAmount: 5000, sliderMin: 500, sliderMax: 50000, sliderStep: 500, quickAmounts: [1000, 3000, 5000, 10000, 30000], defaultGoal: 150000, goalPresets: [100000, 300000, 500000, 1000000] },
    EUR: { symbol: "€", code: "EUR", decimals: 2, fxFromUsd: 0.92, coffeePrice: 4.5, defaultAmount: 49, sliderMin: 1, sliderMax: 500, sliderStep: 1, quickAmounts: [10, 29, 49, 99, 250], defaultGoal: 1000, goalPresets: [500, 1000, 3000, 5000] },
    KRW: { symbol: "₩", code: "KRW", decimals: 0, fxFromUsd: 1400, coffeePrice: 5500, defaultAmount: 50000, sliderMin: 5000, sliderMax: 500000, sliderStep: 5000, quickAmounts: [10000, 30000, 50000, 100000, 300000], defaultGoal: 1500000, goalPresets: [1000000, 3000000, 5000000, 10000000] },
    GBP: { symbol: "£", code: "GBP", decimals: 2, fxFromUsd: 0.79, coffeePrice: 4, defaultAmount: 39, sliderMin: 1, sliderMax: 500, sliderStep: 1, quickAmounts: [10, 25, 49, 99, 250], defaultGoal: 1000, goalPresets: [500, 1000, 3000, 5000] },
    CHF: { symbol: "CHF ", code: "CHF", decimals: 2, fxFromUsd: 0.88, coffeePrice: 5.5, defaultAmount: 49, sliderMin: 1, sliderMax: 500, sliderStep: 1, quickAmounts: [10, 29, 49, 99, 250], defaultGoal: 1000, goalPresets: [500, 1000, 3000, 5000] },
    CAD: { symbol: "CA$", code: "CAD", decimals: 2, fxFromUsd: 1.38, coffeePrice: 6, defaultAmount: 59, sliderMin: 1, sliderMax: 500, sliderStep: 1, quickAmounts: [15, 39, 59, 129, 300], defaultGoal: 1500, goalPresets: [500, 1500, 4000, 7000] },
    AUD: { symbol: "A$", code: "AUD", decimals: 2, fxFromUsd: 1.54, coffeePrice: 6, defaultAmount: 59, sliderMin: 1, sliderMax: 500, sliderStep: 1, quickAmounts: [15, 39, 59, 129, 300], defaultGoal: 1500, goalPresets: [500, 1500, 4000, 7000] }
  };

  var LANG_TO_CURRENCY = {
    en: "USD",
    ja: "JPY",
    de: "EUR",
    ko: "KRW",
    es: "EUR",
    it: "EUR",
    fr: "EUR"
  };

  var TAX_SLIDER_CFG = {
    US: { max: 300000, step: 2500 },
    JP: { max: 25000000, step: 200000 },
    DE: { max: 200000, step: 2000 },
    KR: { max: 250000000, step: 2000000 },
    ES: { max: 180000, step: 2000 },
    IT: { max: 180000, step: 2000 },
    FR: { max: 200000, step: 2000 }
  };

  var PRESETS = {
    gumroad_direct: {
      id: "gumroad_direct",
      shortName: "Gumroad Direct",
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
      note: "5% + $0.50 US card base (Merchant of Record). Surcharges stack below."
    },
    payhip_free: {
      id: "payhip_free",
      shortName: "Payhip Free",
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
    stripe_us: {
      id: "stripe_us",
      shortName: "Stripe Direct",
      formulaText: "2.9% + $0.30",
      name: "Stripe Direct (2.9% + $0.30)",
      platformLabel: "Platform fee (none)",
      procLabel: "Stripe card fee",
      platformPct: 0.00,
      platformFixed: 0.00,
      procPct: 0.029,
      procFixed: 0.30,
      addons: [
        { id: "st_intl", label: "International card (+1.5%)", target: "proc", pct: 0.015 },
        { id: "st_fx", label: "Currency conversion (+1.0%)", target: "proc", pct: 0.01 }
      ],
      note: "Direct checkout via Stripe US cards."
    },
    paypal_us: {
      id: "paypal_us",
      shortName: "PayPal US",
      formulaText: "3.49% + $0.49",
      name: "PayPal Invoice (3.49% + $0.49)",
      platformLabel: "Platform fee (none)",
      procLabel: "PayPal commercial fee",
      platformPct: 0.00,
      platformFixed: 0.00,
      procPct: 0.0349,
      procFixed: 0.49,
      addons: [
        { id: "pp_intl", label: "International buyer (+1.50%)", target: "proc", pct: 0.015 }
      ],
      note: "US PayPal Checkout/Invoice rate."
    },
    custom: {
      id: "custom",
      shortName: "Custom",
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
    "gumroad_direct",
    "gumroad_discover",
    "gumroad_volume",
    "lemonsqueezy",
    "payhip_free",
    "stripe_us",
    "paypal_us",
    "custom"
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

  var COUNTRY_FLAGS = {
    US: "US",
    JP: "JP",
    DE: "DE",
    KR: "KR",
    ES: "ES",
    IT: "IT",
    FR: "FR"
  };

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
    var cur = CURRENCIES[currencyCode] || CURRENCIES.USD;
    var fx = cur.fxFromUsd || 1;
    var platformPct = preset.platformPct;
    var platformFixed = roundByCurrency(preset.platformFixed * fx, cur.code);
    var procPct = preset.procPct;
    var procFixed = roundByCurrency(preset.procFixed * fx, cur.code);

    if (preset.id === "custom" && customRates) {
      platformPct = (Number(customRates.pct) || 0) / 100;
      platformFixed = Number(customRates.fixed) || 0;
      procPct = 0;
      procFixed = 0;
    } else if (Array.isArray(activeAddonIds) && activeAddonIds.length > 0) {
      for (var i = 0; i < preset.addons.length; i++) {
        var addon = preset.addons[i];
        if (activeAddonIds.indexOf(addon.id) !== -1) {
          var addonFix = roundByCurrency((addon.fixed || 0) * fx, cur.code);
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
      currency: cur.code,
      platformPct: platformPct,
      platformFixed: platformFixed,
      procPct: procPct,
      procFixed: procFixed,
      totalPct: platformPct + procPct,
      totalFixed: platformFixed + procFixed
    };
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

  function calculateAllPlatforms(amount, mode, unitCost, currencyCode) {
    var rows = [];
    for (var i = 0; i < COMPARE_ORDER.length; i++) {
      var id = COMPARE_ORDER[i];
      var fs = buildFeeStructure(id, [], null, currencyCode);
      var res = mode === "reverse" ? calculateReverse(amount, fs, unitCost) : calculateForward(amount, fs, unitCost);
      rows.push({ id: id, preset: fs.preset, feeStruct: fs, result: res });
    }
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
      fr: ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."]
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
    PRESETS: PRESETS,
    COMPARE_ORDER: COMPARE_ORDER,
    roundCents: roundCents,
    roundByCurrency: roundByCurrency,
    convertCurrency: convertCurrency,
    parseAmount: parseAmount,
    buildFeeStructure: buildFeeStructure,
    calculateForward: calculateForward,
    calculateReverse: calculateReverse,
    calculateComparisonSavings: calculateComparisonSavings,
    calculateGoalPlan: calculateGoalPlan,
    calculateAllPlatforms: calculateAllPlatforms,
    calculateTaxFreedomDate: calculateTaxFreedomDate,
    formatPresetFormula: formatPresetFormula,
    formatMoney: formatMoney,
    formatSignedMoney: formatSignedMoney,
    formatPercent: formatPercent,
    tpl: tpl
  };

  root.FeeEngine = FeeEngine;

  if (typeof document === "undefined") return;

  function initUI() {
    var langSelect = document.getElementById("lang-select");
    var themeToggle = document.getElementById("theme-toggle");
    var modeForwardBtn = document.getElementById("mode-forward");
    var modeReverseBtn = document.getElementById("mode-reverse");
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
      taxCountryManual: false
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
      var d = tDict();
      var en = (i18nMod.DICT && i18nMod.DICT.en) || {};
      return (d.presets && d.presets[presetId]) || (en.presets && en.presets[presetId]) || PRESETS[presetId] || PRESETS.gumroad_direct;
    }

    function addonText(addonId, fallback) {
      var d = tDict();
      var en = (i18nMod.DICT && i18nMod.DICT.en) || {};
      return (d.addons && d.addons[addonId]) || (en.addons && en.addons[addonId]) || fallback;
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
          amountInput.value = urlAmount;
        }
        if ([1, 10, 50, 100, 500].indexOf(qQty) !== -1) state.qty = qQty;
        if (qCost !== null && parseAmount(qCost) > 0 && costToggle && unitCostInput) {
          state.useCost = true;
          costToggle.checked = true;
          unitCostInput.value = qCost;
          if (costInputs) costInputs.hidden = false;
        }
      }
    } catch (e) {}

    var navLang = (typeof navigator !== "undefined" && navigator.language) ? navigator.language : "en";
    state.lang = i18nMod.detectLang(urlLang, navLang);
    if (langSelect) langSelect.value = state.lang;
    if (!urlCurrency) {
      state.currency = LANG_TO_CURRENCY[state.lang] || "USD";
      if (currencySelect) currencySelect.value = state.currency;
      if (urlAmount === null) {
        var initCur = CURRENCIES[state.currency] || CURRENCIES.USD;
        amountInput.value = String(initCur.defaultAmount);
        if (goalInput) goalInput.value = String(initCur.defaultGoal);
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

    function renderPlatformPills() {
      if (!platformPills || typeof document.createElement !== "function") return;
      platformPills.innerHTML = "";
      for (var i = 0; i < PILL_ORDER.length; i++) {
        (function (id) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "pill-btn";
          btn.setAttribute("aria-pressed", String(id === state.presetId));
          var dot = document.createElement("span");
          dot.className = "pill-dot";
          var label = document.createElement("span");
          label.textContent = presetText(id).shortName || PRESETS[id].shortName;
          btn.appendChild(dot);
          btn.appendChild(label);
          btn.addEventListener("click", function () {
            state.presetId = id;
            if (presetSelect) presetSelect.value = id;
            renderPlatformPills();
            renderAddons();
            update();
          });
          platformPills.appendChild(btn);
        })(PILL_ORDER[i]);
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

    function renderTaxRegionPills() {
      if (!taxMod || !taxRegionPills || typeof document.createElement !== "function") return;
      var country = taxMod.COUNTRIES[state.taxCountry] || taxMod.COUNTRIES.US;
      taxRegionPills.innerHTML = "";
      if (taxRegionSelect) taxRegionSelect.innerHTML = "";
      for (var i = 0; i < country.regions.length; i++) {
        (function (r) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "chip-btn";
          btn.setAttribute("aria-pressed", String(r.id === state.taxRegion));
          // Compact clean city/region chip name
          btn.textContent = r.label.split("(")[0].trim();
          btn.addEventListener("click", function () {
            state.taxRegion = r.id;
            if (taxRegionSelect) taxRegionSelect.value = r.id;
            renderTaxRegionPills();
            updateTaxPanel();
          });
          taxRegionPills.appendChild(btn);

          if (taxRegionSelect) {
            var opt = document.createElement("option");
            opt.value = r.id;
            opt.textContent = r.label;
            taxRegionSelect.appendChild(opt);
          }
        })(country.regions[i]);
      }
    }

    function setTaxCountry(countryCode, isManual) {
      if (!taxMod || !taxMod.COUNTRIES[countryCode]) return;
      state.taxCountry = countryCode;
      if (isManual) state.taxCountryManual = true;
      if (taxCountrySelect) taxCountrySelect.value = countryCode;
      var country = taxMod.COUNTRIES[countryCode];
      state.taxRegion = country.regions[0].id;
      var sc = TAX_SLIDER_CFG[countryCode] || { max: 200000, step: 2000 };
      if (taxIncomeSlider) {
        taxIncomeSlider.max = String(sc.max);
        taxIncomeSlider.step = String(sc.step);
        taxIncomeSlider.value = String(country.defaultIncome);
      }
      if (taxIncomeInput) taxIncomeInput.value = String(country.defaultIncome);
      renderTaxCountryPills();
      renderTaxRegionPills();
      updateTaxPanel();
    }

    function applyStaticLanguage() {
      if (document.documentElement) document.documentElement.setAttribute("lang", state.lang);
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

      renderPlatformPills();
      updateThemeBtnLabel();
      amountLabel.textContent = state.mode === "forward" ? t("labelAmountForward") : t("labelAmountReverse");

      if (taxMod && !state.taxCountryManual) {
        var mapped = taxMod.LANG_TO_COUNTRY[state.lang] || "US";
        if (mapped !== state.taxCountry) {
          setTaxCountry(mapped, false);
        } else {
          renderTaxCountryPills();
        }
      } else {
        renderTaxCountryPills();
      }
    }

    function syncUrl() {
      try {
        if (!root.history || !root.history.replaceState || typeof URLSearchParams === "undefined") return;
        var params = new URLSearchParams();
        if (state.lang !== "en") params.set("lang", state.lang);
        params.set("platform", state.presetId);
        params.set("mode", state.mode);
        params.set("amount", amountInput.value.trim() || "0");
        if (state.currency !== "USD") params.set("currency", state.currency);
        if (state.qty !== 1) params.set("qty", String(state.qty));
        if (state.useCost && unitCostInput && parseAmount(unitCostInput.value) > 0) {
          params.set("cost", unitCostInput.value.trim());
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
              span.textContent = addonText(addon.id, addon.label);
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
            btn.textContent = cur.symbol + val.toLocaleString();
            btn.addEventListener("click", function () {
              amountInput.value = String(val);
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
            gBtn.textContent = cur.symbol + gVal.toLocaleString();
            gBtn.addEventListener("click", function () {
              if (goalInput) {
                goalInput.value = String(gVal);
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
          amountInput.value = String(convertCurrency(curAmount, prevCode, nextCode));
        } else {
          amountInput.value = String(CURRENCIES[nextCode].defaultAmount);
        }
        if (goalInput) {
          var curGoal = parseAmount(goalInput.value);
          if (!Number.isNaN(curGoal) && curGoal > 0) {
            goalInput.value = String(convertCurrency(curGoal, prevCode, nextCode));
          } else {
            goalInput.value = String(CURRENCIES[nextCode].defaultGoal);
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

      var rows = calculateAllPlatforms(amountForTable, state.mode, activeCost, state.currency);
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
      if (taxRegionNote) taxRegionNote.textContent = est.region.note || "";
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
        taxBracketsTbody.innerHTML = "";
        for (var i = 0; i < country.brackets.length; i++) {
          var b = country.brackets[i];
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
        taxInsuranceGrid.innerHTML = "";
        for (var s = 0; s < country.insuranceSummary.length; s++) {
          var item = country.insuranceSummary[s];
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

    if (langSelect) {
      langSelect.addEventListener("change", function () {
        state.lang = langSelect.value;
        if (!state.currencyManual) {
          var nextCur = LANG_TO_CURRENCY[state.lang] || "USD";
          switchCurrency(nextCur, false);
        }
        applyStaticLanguage();
        renderAddons();
        update();
        updateTaxPanel();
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

    amountInput.addEventListener("input", update);
    if (priceSlider) {
      priceSlider.addEventListener("input", function () {
        amountInput.value = priceSlider.value;
        update();
      });
    }
    if (customPctInput) customPctInput.addEventListener("input", update);
    if (customFixedInput) customFixedInput.addEventListener("input", update);
    if (unitCostInput) unitCostInput.addEventListener("input", update);
    if (goalInput) goalInput.addEventListener("input", update);

    if (costToggle) {
      costToggle.addEventListener("change", function () {
        state.useCost = Boolean(costToggle.checked);
        if (costInputs) costInputs.hidden = !state.useCost;
        update();
      });
    }

    if (taxIncomeInput) {
      taxIncomeInput.addEventListener("input", function () {
        if (taxIncomeSlider) {
          var v = parseAmount(taxIncomeInput.value);
          if (!Number.isNaN(v) && v >= 0) taxIncomeSlider.value = String(Math.min(Number(taxIncomeSlider.max), v));
        }
        updateTaxPanel();
      });
    }
    if (taxIncomeSlider) {
      taxIncomeSlider.addEventListener("input", function () {
        if (taxIncomeInput) taxIncomeInput.value = taxIncomeSlider.value;
        updateTaxPanel();
      });
    }
    if (taxSyncBtn) {
      taxSyncBtn.addEventListener("click", function () {
        if (!taxIncomeInput || !taxMod) return;
        var country = taxMod.COUNTRIES[state.taxCountry] || taxMod.COUNTRIES.US;
        var annualizedInCalcCur = Math.max(0, roundCents(state.lastNetPayout * 12));
        var annualizedInTaxCur = convertCurrency(annualizedInCalcCur, state.currency, country.currency);
        taxIncomeInput.value = String(annualizedInTaxCur);
        if (taxIncomeSlider) taxIncomeSlider.value = String(Math.min(Number(taxIncomeSlider.max), annualizedInTaxCur));
        updateTaxPanel();
      });
    }

    var quickButtons = document.querySelectorAll("[data-quick-amount]");
    for (var q = 0; q < quickButtons.length; q++) {
      quickButtons[q].addEventListener("click", function (ev) {
        amountInput.value = ev.currentTarget.getAttribute("data-quick-amount");
        update();
      });
    }

    var goalButtons = document.querySelectorAll("[data-goal]");
    for (var g = 0; g < goalButtons.length; g++) {
      goalButtons[g].addEventListener("click", function (ev) {
        if (goalInput) {
          goalInput.value = ev.currentTarget.getAttribute("data-goal");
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
