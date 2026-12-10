(function (root) {
  "use strict";

  var CURRENCIES = {
    USD: { symbol: "$", code: "USD", decimals: 2 },
    EUR: { symbol: "€", code: "EUR", decimals: 2 },
    GBP: { symbol: "£", code: "GBP", decimals: 2 },
    JPY: { symbol: "¥", code: "JPY", decimals: 0 },
    KRW: { symbol: "₩", code: "KRW", decimals: 0 },
    CAD: { symbol: "CA$", code: "CAD", decimals: 2 },
    AUD: { symbol: "A$", code: "AUD", decimals: 2 }
  };

  var PRESETS = {
    gumroad_direct: {
      id: "gumroad_direct",
      shortName: "Gumroad Direct",
      formulaText: "10% + $0.50 + 2.9% + $0.30",
      name: "Gumroad — Direct Sale (10% + $0.50 + card)",
      platformLabel: "Gumroad platform fee (10% + $0.50)",
      procLabel: "Payment processing (2.9% + $0.30)",
      platformPct: 0.10,
      platformFixed: 0.50,
      procPct: 0.029,
      procFixed: 0.30,
      addons: [
        { id: "intl_card", label: "International card / PayPal surcharge (+1.5% est.)", target: "proc", pct: 0.015 }
      ],
      note: "Gumroad Direct charges 10% + $0.50 plus standard payment processing (~2.9% + $0.30 for US cards)."
    },
    gumroad_discover: {
      id: "gumroad_discover",
      shortName: "Gumroad Discover",
      formulaText: "30% flat",
      name: "Gumroad — Discover Marketplace (30% flat)",
      platformLabel: "Gumroad Discover fee (30% all-in)",
      procLabel: "Payment processing (included)",
      platformPct: 0.30,
      platformFixed: 0.00,
      procPct: 0.00,
      procFixed: 0.00,
      addons: [],
      note: "Gumroad Discover sales incur a flat 30% fee, which includes payment processing."
    },
    gumroad_volume: {
      id: "gumroad_volume",
      shortName: "Gumroad (>$20k/mo)",
      formulaText: "5% + $0.50 + 2.9% + $0.30",
      name: "Gumroad — Direct >$20k/mo (5% + $0.50 + card)",
      platformLabel: "Gumroad high-volume fee (5% + $0.50)",
      procLabel: "Payment processing (2.9% + $0.30)",
      platformPct: 0.05,
      platformFixed: 0.50,
      procPct: 0.029,
      procFixed: 0.30,
      addons: [
        { id: "intl_card", label: "International card / PayPal surcharge (+1.5% est.)", target: "proc", pct: 0.015 }
      ],
      note: "Applies to new Gumroad direct sales after reaching $20,000 in paid sales in a calendar month."
    },
    lemonsqueezy: {
      id: "lemonsqueezy",
      shortName: "Lemon Squeezy (US)",
      formulaText: "5% + $0.50 (MoR)",
      name: "Lemon Squeezy — Merchant of Record (5% + $0.50)",
      platformLabel: "Lemon Squeezy MoR fee",
      procLabel: "Payment processing (included)",
      platformPct: 0.05,
      platformFixed: 0.50,
      procPct: 0.00,
      procFixed: 0.00,
      addons: [
        { id: "ls_intl", label: "International transaction outside US (+1.5%)", target: "platform", pct: 0.015 },
        { id: "ls_paypal", label: "PayPal checkout (+1.5%)", target: "platform", pct: 0.015 },
        { id: "ls_sub", label: "Recurring subscription (+0.5%)", target: "platform", pct: 0.005 }
      ],
      note: "Base rate is 5% + $0.50 on US card sales. Surcharges stack on top of the base rate."
    },
    payhip_free: {
      id: "payhip_free",
      shortName: "Payhip Free",
      formulaText: "5% + 2.9% + $0.30",
      name: "Payhip — Free Forever (5% + card)",
      platformLabel: "Payhip platform fee (5%)",
      procLabel: "Card processing (2.9% + $0.30)",
      platformPct: 0.05,
      platformFixed: 0.00,
      procPct: 0.029,
      procFixed: 0.30,
      addons: [
        { id: "ph_paypal", label: "Use PayPal US checkout instead (+0.59%, +$0.19)", target: "proc", pct: 0.0059, fixed: 0.19 }
      ],
      note: "Payhip Free Forever has $0/mo cost and 5% transaction fee plus standard Stripe or PayPal processing."
    },
    stripe_us: {
      id: "stripe_us",
      shortName: "Stripe US Card",
      formulaText: "2.9% + $0.30",
      name: "Stripe — US Online Card (2.9% + $0.30)",
      platformLabel: "Platform fee (none)",
      procLabel: "Stripe processing fee",
      platformPct: 0.00,
      platformFixed: 0.00,
      procPct: 0.029,
      procFixed: 0.30,
      addons: [
        { id: "st_intl", label: "International card (+1.5%)", target: "proc", pct: 0.015 },
        { id: "st_fx", label: "Currency conversion (+1.0%)", target: "proc", pct: 0.01 }
      ],
      note: "Standard US Stripe card rate is 2.9% + $0.30. International and currency conversion fees stack."
    },
    paypal_us: {
      id: "paypal_us",
      shortName: "PayPal US Commercial",
      formulaText: "3.49% + $0.49",
      name: "PayPal — US Commercial / Invoice (3.49% + $0.49)",
      platformLabel: "Platform fee (none)",
      procLabel: "PayPal commercial fee",
      platformPct: 0.00,
      platformFixed: 0.00,
      procPct: 0.0349,
      procFixed: 0.49,
      addons: [
        { id: "pp_intl", label: "International transaction (+1.50%)", target: "proc", pct: 0.015 }
      ],
      note: "US PayPal Checkout/Invoice commercial rate. Additional FX spread applies if currencies differ."
    },
    custom: {
      id: "custom",
      shortName: "Custom Rate",
      formulaText: "Custom",
      name: "Custom Fee Rate",
      platformLabel: "Custom fee",
      procLabel: "Payment processing",
      platformPct: 0.10,
      platformFixed: 0.50,
      procPct: 0.00,
      procFixed: 0.00,
      addons: [],
      note: "Enter any percentage and fixed fee to calculate forward net payout or reverse listing price."
    }
  };

  var COMPARE_ORDER = [
    "gumroad_direct",
    "gumroad_discover",
    "gumroad_volume",
    "payhip_free",
    "lemonsqueezy",
    "paypal_us",
    "stripe_us"
  ];

  function roundCents(value) {
    if (!Number.isFinite(value)) return 0;
    var r = Math.round((value + (value >= 0 ? Number.EPSILON : -Number.EPSILON)) * 100) / 100;
    return r === 0 ? 0 : r;
  }

  function parseAmount(raw) {
    if (typeof raw === "number") {
      return Number.isFinite(raw) ? raw : NaN;
    }
    var cleaned = String(raw == null ? "" : raw).replace(/,/g, "").trim();
    if (cleaned === "") return 0;
    if (!/^-?\d*(\.\d*)?$/.test(cleaned) || cleaned === "." || cleaned === "-" || cleaned === "-.") {
      return NaN;
    }
    return Number(cleaned);
  }

  function buildFeeStructure(presetId, activeAddonIds, customRates) {
    var preset = PRESETS[presetId] || PRESETS.gumroad_direct;
    var platformPct = preset.platformPct;
    var platformFixed = preset.platformFixed;
    var procPct = preset.procPct;
    var procFixed = preset.procFixed;

    if (preset.id === "custom" && customRates) {
      platformPct = (Number(customRates.pct) || 0) / 100;
      platformFixed = Number(customRates.fixed) || 0;
      procPct = 0;
      procFixed = 0;
    } else if (Array.isArray(activeAddonIds) && activeAddonIds.length > 0) {
      for (var i = 0; i < preset.addons.length; i++) {
        var addon = preset.addons[i];
        if (activeAddonIds.indexOf(addon.id) !== -1) {
          if (addon.target === "platform") {
            platformPct += addon.pct || 0;
            platformFixed += addon.fixed || 0;
          } else {
            procPct += addon.pct || 0;
            procFixed += addon.fixed || 0;
          }
        }
      }
    }

    return {
      preset: preset,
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
    if (!Number.isFinite(grossPrice) || grossPrice < 0) {
      return { error: "errAmount" };
    }
    if (!Number.isFinite(cost) || cost < 0) {
      return { error: "errCostNeg" };
    }
    if (feeStruct.totalPct < 0 || feeStruct.totalPct >= 1) {
      return { error: "errPctRange" };
    }
    if (feeStruct.totalFixed < 0) {
      return { error: "errFixedNeg" };
    }

    var price = roundCents(grossPrice);
    var c = roundCents(cost);
    if (price === 0) {
      return {
        error: null,
        mode: "forward",
        grossPrice: 0,
        platformFee: 0,
        procFee: 0,
        totalFee: 0,
        unitCost: c,
        netBeforeCost: 0,
        netPayout: roundCents(-c),
        effectiveRate: 0,
        profitMargin: 0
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
      error: null,
      mode: "forward",
      grossPrice: price,
      platformFee: platformFee,
      procFee: procFee,
      totalFee: totalFee,
      unitCost: c,
      netBeforeCost: netBeforeCost,
      netPayout: netPayout,
      effectiveRate: effectiveRate,
      profitMargin: profitMargin
    };
  }

  function calculateReverse(targetNet, feeStruct, unitCost) {
    var cost = unitCost == null ? 0 : unitCost;
    if (!Number.isFinite(targetNet) || targetNet < 0) {
      return { error: "errAmount" };
    }
    if (!Number.isFinite(cost) || cost < 0) {
      return { error: "errCostNeg" };
    }
    if (feeStruct.totalPct < 0 || feeStruct.totalPct >= 1) {
      return { error: "errPctRange" };
    }
    if (feeStruct.totalFixed < 0) {
      return { error: "errFixedNeg" };
    }

    var netGoal = roundCents(targetNet);
    var c = roundCents(cost);
    if (netGoal === 0 && c === 0) {
      return {
        error: null,
        mode: "reverse",
        targetNet: 0,
        grossPrice: 0,
        platformFee: 0,
        procFee: 0,
        totalFee: 0,
        unitCost: 0,
        netBeforeCost: 0,
        netPayout: 0,
        effectiveRate: 0,
        profitMargin: 0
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
      if (prevRes.netPayout >= netGoal) {
        candidate = prev;
      } else {
        break;
      }
      guard++;
    }

    var finalForward = calculateForward(candidate, feeStruct, c);
    return {
      error: null,
      mode: "reverse",
      targetNet: netGoal,
      grossPrice: finalForward.grossPrice,
      platformFee: finalForward.platformFee,
      procFee: finalForward.procFee,
      totalFee: finalForward.totalFee,
      unitCost: c,
      netBeforeCost: finalForward.netBeforeCost,
      netPayout: finalForward.netPayout,
      effectiveRate: finalForward.effectiveRate,
      profitMargin: finalForward.profitMargin
    };
  }

  function calculateComparisonSavings(grossPrice, currentTotalFee, cfg) {
    if (!cfg || !Number.isFinite(grossPrice) || grossPrice <= 0) {
      return { altTotalFee: 0, savingsPerSale: 0, savingsPer100: 0 };
    }
    var altPlatform = roundCents(
      grossPrice * (Number(cfg.AFFILIATE_COMPARE_PLATFORM_PCT) || 0) +
      (Number(cfg.AFFILIATE_COMPARE_PLATFORM_FIXED) || 0)
    );
    var altProc = roundCents(
      grossPrice * (Number(cfg.AFFILIATE_COMPARE_PROC_PCT) || 0) +
      (Number(cfg.AFFILIATE_COMPARE_PROC_FIXED) || 0)
    );
    var altTotalFee = roundCents(altPlatform + altProc);
    var savingsPerSale = roundCents(currentTotalFee - altTotalFee);
    var savingsPer100 = roundCents(savingsPerSale * 100);
    return {
      altTotalFee: altTotalFee,
      savingsPerSale: savingsPerSale,
      savingsPer100: savingsPer100
    };
  }

  function calculateGoalPlan(monthlyGoal, result, cfg) {
    if (!Number.isFinite(monthlyGoal) || monthlyGoal <= 0 || !result || result.error || result.netPayout <= 0 || result.grossPrice <= 0) {
      return null;
    }
    var salesNeeded = Math.ceil(monthlyGoal / result.netPayout);
    var grossNeeded = roundCents(salesNeeded * result.grossPrice);
    var feesPaid = roundCents(salesNeeded * result.totalFee);

    // Compare against 0%-platform-fee baseline (only standard processing)
    var cmp = calculateComparisonSavings(result.grossPrice, result.totalFee, cfg || {
      AFFILIATE_COMPARE_PLATFORM_PCT: 0,
      AFFILIATE_COMPARE_PLATFORM_FIXED: 0,
      AFFILIATE_COMPARE_PROC_PCT: 0.029,
      AFFILIATE_COMPARE_PROC_FIXED: 0.30
    });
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

  function calculateAllPlatforms(amount, mode, unitCost) {
    var rows = [];
    for (var i = 0; i < COMPARE_ORDER.length; i++) {
      var id = COMPARE_ORDER[i];
      var fs = buildFeeStructure(id, []);
      var res = mode === "reverse" ? calculateReverse(amount, fs, unitCost) : calculateForward(amount, fs, unitCost);
      rows.push({
        id: id,
        preset: fs.preset,
        result: res
      });
    }
    return rows;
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
    PRESETS: PRESETS,
    COMPARE_ORDER: COMPARE_ORDER,
    roundCents: roundCents,
    parseAmount: parseAmount,
    buildFeeStructure: buildFeeStructure,
    calculateForward: calculateForward,
    calculateReverse: calculateReverse,
    calculateComparisonSavings: calculateComparisonSavings,
    calculateGoalPlan: calculateGoalPlan,
    calculateAllPlatforms: calculateAllPlatforms,
    formatMoney: formatMoney,
    formatSignedMoney: formatSignedMoney,
    formatPercent: formatPercent,
    tpl: tpl
  };

  root.FeeEngine = FeeEngine;

  if (typeof document === "undefined") {
    return;
  }

  function initUI() {
    var langSelect = document.getElementById("lang-select");
    var themeToggle = document.getElementById("theme-toggle");
    var modeForwardBtn = document.getElementById("mode-forward");
    var modeReverseBtn = document.getElementById("mode-reverse");
    var presetSelect = document.getElementById("preset-select");
    var currencySelect = document.getElementById("currency-select");
    var amountInput = document.getElementById("amount-input");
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

    var compareTbody = document.getElementById("compare-tbody");
    var compareSubtitle = document.getElementById("compare-subtitle");
    var colPrimaryHead = document.getElementById("col-primary-head");
    var faqList = document.getElementById("faq-list");

    var taxCountrySelect = document.getElementById("tax-country-select");
    var taxRegionSelect = document.getElementById("tax-region-select");
    var taxIncomeInput = document.getElementById("tax-income-input");
    var taxCurrencyPrefix = document.getElementById("tax-currency-prefix");
    var taxRegionNote = document.getElementById("tax-region-note");
    var taxSyncBtn = document.getElementById("tax-sync-btn");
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

    if (!presetSelect || !amountInput) return;

    var i18nMod = root.APP_I18N || { DICT: {}, detectLang: function () { return "en"; } };
    var taxMod = root.TAX_DATA || null;
    var cfg = root.SITE_CONFIG || {};

    var state = {
      lang: "en",
      mode: "forward",
      presetId: "gumroad_direct",
      currency: "USD",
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

    // Hydrate initial state from URL query params + browser language
    var urlLang = null;
    try {
      if (root.location && root.location.search && typeof URLSearchParams !== "undefined") {
        var params = new URLSearchParams(root.location.search);
        urlLang = params.get("lang");
        var qMode = params.get("mode");
        var qPlatform = params.get("platform");
        var qAmount = params.get("amount");
        var qCurrency = params.get("currency");
        var qQty = Number(params.get("qty"));
        var qCost = params.get("cost");
        if (qMode === "reverse" || qMode === "forward") state.mode = qMode;
        if (qPlatform && PRESETS[qPlatform]) {
          state.presetId = qPlatform;
          presetSelect.value = qPlatform;
        }
        if (qCurrency && CURRENCIES[qCurrency]) {
          state.currency = qCurrency;
          currencySelect.value = qCurrency;
        }
        if (qAmount !== null && !Number.isNaN(parseAmount(qAmount)) && parseAmount(qAmount) >= 0) {
          amountInput.value = qAmount;
        }
        if ([1, 10, 50, 100, 500].indexOf(qQty) !== -1) {
          state.qty = qQty;
        }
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

    // Theme toggle
    function updateThemeBtnLabel() {
      if (!themeToggle || !document.documentElement) return;
      var isDark = document.documentElement.getAttribute("data-theme") === "dark";
      themeToggle.textContent = isDark ? t("lightMode") : t("darkMode");
    }

    if (themeToggle && document.documentElement) {
      var prefersDark = false;
      try {
        prefersDark = root.matchMedia && root.matchMedia("(prefers-color-scheme: dark)").matches;
      } catch (e) {}
      if (prefersDark) document.documentElement.setAttribute("data-theme", "dark");
      themeToggle.addEventListener("click", function () {
        var isDark = document.documentElement.getAttribute("data-theme") === "dark";
        if (isDark) {
          document.documentElement.removeAttribute("data-theme");
        } else {
          document.documentElement.setAttribute("data-theme", "dark");
        }
        updateThemeBtnLabel();
      });
    }

    function applyStaticLanguage() {
      if (document.documentElement) {
        document.documentElement.setAttribute("lang", state.lang);
      }
      var nodes = document.querySelectorAll("[data-i18n]");
      for (var i = 0; i < nodes.length; i++) {
        var key = nodes[i].getAttribute("data-i18n");
        var txt = t(key);
        if (txt) nodes[i].textContent = txt;
      }

      // Translate preset dropdown options
      if (presetSelect && presetSelect.options) {
        for (var o = 0; o < presetSelect.options.length; o++) {
          var opt = presetSelect.options[o];
          var pt = presetText(opt.value);
          if (pt && pt.name) opt.textContent = pt.name;
        }
      }

      // Translate volume buttons
      var qtyButtons = document.querySelectorAll("[data-qty]");
      for (var b = 0; b < qtyButtons.length; b++) {
        var n = Number(qtyButtons[b].getAttribute("data-qty")) || 1;
        qtyButtons[b].textContent = n === 1 ? t("saleUnit", { n: n }) : t("salesUnit", { n: n });
      }

      // Translate FAQs
      if (faqList && typeof document.createElement === "function") {
        var d = tDict();
        var faqs = (d && d.faqs) || (i18nMod.DICT && i18nMod.DICT.en && i18nMod.DICT.en.faqs) || [];
        faqList.innerHTML = "";
        for (var f = 0; f < faqs.length; f++) {
          var item = document.createElement("div");
          item.className = "faq-item";
          var h3 = document.createElement("h3");
          h3.textContent = faqs[f].q;
          var p = document.createElement("p");
          p.textContent = faqs[f].a;
          item.appendChild(h3);
          item.appendChild(p);
          faqList.appendChild(item);
        }
      }

      // Ko-fi block
      if (kofiBox && kofiLink) {
        var kofiUrl = (cfg.KOFI_URL || "").trim();
        if (kofiUrl) {
          kofiLink.href = kofiUrl;
          kofiLink.textContent = t("kofiCta") || cfg.KOFI_CTA_TEXT || "Support on Ko-fi";
          kofiBox.hidden = false;
        } else {
          kofiBox.hidden = true;
        }
      }

      updateThemeBtnLabel();
      amountLabel.textContent = state.mode === "forward" ? t("labelAmountForward") : t("labelAmountReverse");

      // Localize country names in Tax selector
      if (taxMod && taxCountrySelect && taxCountrySelect.options) {
        for (var tc = 0; tc < taxCountrySelect.options.length; tc++) {
          var optC = taxCountrySelect.options[tc];
          var cObj = taxMod.COUNTRIES[optC.value];
          if (cObj && cObj.name) {
            optC.textContent = cObj.name[state.lang] || cObj.name.en;
          }
        }
      }
      if (taxMod && !state.taxCountryManual) {
        var mapped = taxMod.LANG_TO_COUNTRY[state.lang] || "US";
        if (mapped !== state.taxCountry) {
          setTaxCountry(mapped, false);
        }
      }
    }

    function populateTaxRegions(countryCode) {
      if (!taxMod || !taxRegionSelect) return;
      var country = taxMod.COUNTRIES[countryCode] || taxMod.COUNTRIES.US;
      taxRegionSelect.innerHTML = "";
      for (var i = 0; i < country.regions.length; i++) {
        var r = country.regions[i];
        var opt = document.createElement("option");
        opt.value = r.id;
        opt.textContent = r.label;
        taxRegionSelect.appendChild(opt);
      }
      state.taxRegion = country.regions[0].id;
      taxRegionSelect.value = state.taxRegion;
    }

    function setTaxCountry(countryCode, isManual) {
      if (!taxMod || !taxMod.COUNTRIES[countryCode]) return;
      state.taxCountry = countryCode;
      if (isManual) state.taxCountryManual = true;
      if (taxCountrySelect) taxCountrySelect.value = countryCode;
      populateTaxRegions(countryCode);
      var country = taxMod.COUNTRIES[countryCode];
      if (taxIncomeInput) {
        taxIncomeInput.value = String(country.defaultIncome);
      }
      updateTaxPanel();
    }

    function updateTaxPanel() {
      if (!taxMod || !taxCountrySelect || !taxIncomeInput) return;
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

      // Render progressive tax bracket table
      if (taxBracketsTbody && typeof document.createElement === "function") {
        taxBracketsTbody.innerHTML = "";
        for (var i = 0; i < country.brackets.length; i++) {
          var b = country.brackets[i];
          var tr = document.createElement("tr");
          var isActive = annualInc > 0 && i === est.bracketIndex;
          if (isActive) tr.className = "active-row";

          var tdRange = document.createElement("td");
          var minStr = formatMoney(b.min, country.currency);
          var maxStr = b.max === null ? "+" : " – " + formatMoney(b.max, country.currency);
          tdRange.textContent = b.max === null ? minStr + "+" : minStr + maxStr;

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

      // Render social insurance quick cards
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

      // Official monitored sources bar
      if (taxSourcesLabel) {
        taxSourcesLabel.textContent = t("taxSourcesLabel", { date: taxMod.LAST_VERIFIED });
      }
      if (taxSourcesLinks && typeof document.createElement === "function") {
        taxSourcesLinks.innerHTML = "";
        for (var u = 0; u < country.sources.length; u++) {
          if (u > 0) {
            taxSourcesLinks.appendChild(document.createTextNode(" · "));
          }
          var a = document.createElement("a");
          a.href = country.sources[u].url;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.textContent = country.sources[u].label;
          taxSourcesLinks.appendChild(a);
        }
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

    function updateGoalPlanner(result) {
      if (!goalInput || !goalMetrics) return;
      var targetMonthly = parseAmount(goalInput.value);
      var plan = calculateGoalPlan(targetMonthly, result, cfg);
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

    function updateComparisonTable(parsedAmount, currentResult, activeCost) {
      if (!compareTbody || typeof document.createElement !== "function") return;
      var amountForTable = parsedAmount > 0 ? parsedAmount : 50;
      var qty = state.qty;

      if (compareSubtitle) {
        var qtyStr = qty > 1 ? " × " + qty : "";
        compareSubtitle.textContent =
          state.mode === "forward"
            ? t("compareSubForward", { amount: formatMoney(amountForTable, state.currency), qty: qtyStr })
            : t("compareSubReverse", { amount: formatMoney(amountForTable, state.currency), qty: qtyStr });
      }
      if (colPrimaryHead) {
        colPrimaryHead.textContent = state.mode === "forward" ? t("colKeep") : t("colCharge");
      }

      var rows = calculateAllPlatforms(amountForTable, state.mode, activeCost);
      state.lastRows = rows;
      compareTbody.innerHTML = "";

      for (var i = 0; i < rows.length; i++) {
        (function (row) {
          var tr = document.createElement("tr");
          var isSelected = row.id === state.presetId;
          tr.className = isSelected ? "clickable-row active-row" : "clickable-row";
          tr.addEventListener("click", function () {
            state.presetId = row.id;
            presetSelect.value = row.id;
            renderAddons();
            update();
          });

          var pt = presetText(row.id);
          var tdName = document.createElement("td");
          tdName.textContent = pt.shortName || row.preset.shortName;
          if (isSelected) {
            var tag = document.createElement("span");
            tag.className = "row-tag";
            tag.textContent = t("tagSelected");
            tdName.appendChild(tag);
          }

          var tdFormula = document.createElement("td");
          tdFormula.textContent = row.preset.formulaText;

          var tdFees = document.createElement("td");
          tdFees.className = "num";
          tdFees.textContent =
            formatMoney(roundCents(row.result.totalFee * qty), state.currency) +
            " (" +
            formatPercent(row.result.effectiveRate) +
            ")";

          var tdPrimary = document.createElement("td");
          tdPrimary.className = "num";
          var rowPrimary =
            state.mode === "forward"
              ? roundCents(row.result.netPayout * qty)
              : roundCents(row.result.grossPrice * qty);
          tdPrimary.textContent = formatMoney(rowPrimary, state.currency);

          var tdDelta = document.createElement("td");
          tdDelta.className = "num";
          if (isSelected || parsedAmount <= 0) {
            tdDelta.textContent = "—";
          } else {
            var savings = roundCents((currentResult.totalFee - row.result.totalFee) * qty);
            tdDelta.textContent = formatSignedMoney(savings, state.currency);
            if (savings > 0.005) tdDelta.className = "num delta-pos";
            else if (savings < -0.005) tdDelta.className = "num delta-neg";
          }

          tr.appendChild(tdName);
          tr.appendChild(tdFormula);
          tr.appendChild(tdFees);
          tr.appendChild(tdPrimary);
          tr.appendChild(tdDelta);
          compareTbody.appendChild(tr);
        })(rows[i]);
      }
    }

    function updateAffiliateBox(result) {
      if (!affiliateBox || !affiliateLink || !affiliateHeadline) return;
      var affUrl = (cfg.AFFILIATE_URL || "").trim();
      if (!affUrl) {
        affiliateBox.hidden = true;
        return;
      }

      affiliateLink.href = affUrl;
      affiliateLink.textContent = t("affCta") || cfg.AFFILIATE_CTA_TEXT || "Compare lower-fee platform";

      var altName = cfg.AFFILIATE_COMPARE_NAME || "Systeme.io Free";
      var altLabel = cfg.AFFILIATE_COMPARE_LABEL || "0% platform fee";
      if (!result.error && result.grossPrice > 0) {
        var cmp = calculateComparisonSavings(result.grossPrice, result.totalFee, cfg);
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

    function updateQtyButtons() {
      var qtyButtons = document.querySelectorAll("[data-qty]");
      for (var i = 0; i < qtyButtons.length; i++) {
        var val = Number(qtyButtons[i].getAttribute("data-qty"));
        qtyButtons[i].setAttribute("aria-pressed", String(val === state.qty));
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
      });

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

      if (effectiveBadge) {
        effectiveBadge.textContent = t("totalFeeBadge", { rate: formatPercent(result.effectiveRate) });
      }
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
      updateGoalPlanner(result);
      updateComparisonTable(parsed, result, rawCost);
      updateAffiliateBox(result);
      syncUrl();

      var lines = [
        (pt.name || feeStruct.preset.name) + " (" + (state.mode === "forward" ? t("modeForward") : t("modeReverse")) + ")",
        t("rowGross") + ": " + formatMoney(roundCents(result.grossPrice * qty), state.currency),
        (pt.platformLabel || feeStruct.preset.platformLabel) + ": -" + formatMoney(roundCents(result.platformFee * qty), state.currency),
        (pt.procLabel || feeStruct.preset.procLabel) + ": -" + formatMoney(roundCents(result.procFee * qty), state.currency),
        t("rowTotalFees") + ": -" + formatMoney(roundCents(result.totalFee * qty), state.currency) + " (" + formatPercent(result.effectiveRate) + ")"
      ];
      if (hasCost) {
        lines.push(t("rowUnitCost") + ": -" + formatMoney(roundCents(result.unitCost * qty), state.currency));
      }
      lines.push((hasCost ? t("rowProfit") : t("rowNet")) + ": " + formatMoney(roundCents(result.netPayout * qty), state.currency));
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
        applyStaticLanguage();
        renderAddons();
        update();
        updateTaxPanel();
      });
    }

    if (taxCountrySelect) {
      taxCountrySelect.addEventListener("change", function () {
        setTaxCountry(taxCountrySelect.value, true);
      });
    }
    if (taxRegionSelect) {
      taxRegionSelect.addEventListener("change", function () {
        state.taxRegion = taxRegionSelect.value;
        updateTaxPanel();
      });
    }
    if (taxIncomeInput) {
      taxIncomeInput.addEventListener("input", updateTaxPanel);
    }
    if (taxSyncBtn) {
      taxSyncBtn.addEventListener("click", function () {
        if (!taxIncomeInput) return;
        var annualized = Math.max(0, roundCents(state.lastNetPayout * 12));
        taxIncomeInput.value = String(annualized);
        updateTaxPanel();
      });
    }

    modeForwardBtn.addEventListener("click", function () { setMode("forward"); });
    modeReverseBtn.addEventListener("click", function () { setMode("reverse"); });

    presetSelect.addEventListener("change", function () {
      state.presetId = presetSelect.value;
      renderAddons();
      update();
    });

    currencySelect.addEventListener("change", function () {
      state.currency = currencySelect.value;
      update();
    });

    amountInput.addEventListener("input", update);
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
      setTimeout(function () {
        copyStatus.textContent = "";
      }, 2200);
    }

    function copyText(text, label) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          showToast(label);
        }, function () {
          fallbackCopy(text);
          showToast(label);
        });
      } else {
        fallbackCopy(text);
        showToast(label);
      }
    }

    copyBtn.addEventListener("click", function () {
      if (!state.lastCopyText) return;
      copyText(state.lastCopyText, t("copiedBreakdown"));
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
        var header = ["Platform", "Formula", "Currency", "Volume", "Gross", "PlatformFee", "ProcessingFee", "TotalFees", "EffectiveRate%", "UnitCost", "NetPayout"];
        var lines = [header.join(",")];
        for (var i = 0; i < state.lastRows.length; i++) {
          var r = state.lastRows[i];
          var res = r.result;
          var pt = presetText(r.id);
          var vals = [
            '"' + String(pt.shortName || r.preset.shortName).replace(/"/g, '""') + '"',
            '"' + String(r.preset.formulaText).replace(/"/g, '""') + '"',
            state.currency,
            qty,
            roundCents(res.grossPrice * qty).toFixed(2),
            roundCents(res.platformFee * qty).toFixed(2),
            roundCents(res.procFee * qty).toFixed(2),
            roundCents(res.totalFee * qty).toFixed(2),
            res.effectiveRate.toFixed(2),
            roundCents((res.unitCost || 0) * qty).toFixed(2),
            roundCents(res.netPayout * qty).toFixed(2)
          ];
          lines.push(vals.join(","));
        }
        try {
          var blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
          var url = URL.createObjectURL(blob);
          var a = document.createElement("a");
          a.href = url;
          a.download = "fee-comparison-" + state.currency.toLowerCase() + ".csv";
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
      state.taxCountry = initCountry;
      if (taxCountrySelect) taxCountrySelect.value = initCountry;
      populateTaxRegions(initCountry);
      if (taxIncomeInput) taxIncomeInput.value = String(taxMod.COUNTRIES[initCountry].defaultIncome);
    }
    applyStaticLanguage();
    renderAddons();
    updateQtyButtons();
    setMode(state.mode);
    updateTaxPanel();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initUI);
  } else {
    initUI();
  }
})(typeof window !== "undefined" ? window : globalThis);
