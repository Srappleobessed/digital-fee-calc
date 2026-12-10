(function (root) {
  "use strict";

  var CURRENCIES = {
    USD: { symbol: "$", code: "USD" },
    EUR: { symbol: "€", code: "EUR" },
    GBP: { symbol: "£", code: "GBP" },
    CAD: { symbol: "CA$", code: "CAD" },
    AUD: { symbol: "A$", code: "AUD" }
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
      note: "Gumroad Direct sales charge 10% + $0.50 plus standard payment processing (~2.9% + $0.30 for US cards)."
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

  function calculateForward(grossPrice, feeStruct) {
    if (!Number.isFinite(grossPrice) || grossPrice < 0) {
      return { error: "Enter a valid non-negative amount." };
    }
    if (feeStruct.totalPct < 0 || feeStruct.totalPct >= 1) {
      return { error: "Total percentage fee must be between 0% and 99.99%." };
    }
    if (feeStruct.totalFixed < 0) {
      return { error: "Fixed fee cannot be negative." };
    }

    var price = roundCents(grossPrice);
    if (price === 0) {
      return {
        error: null,
        mode: "forward",
        grossPrice: 0,
        platformFee: 0,
        procFee: 0,
        totalFee: 0,
        netPayout: 0,
        effectiveRate: 0
      };
    }

    var platformFee = roundCents(price * feeStruct.platformPct + feeStruct.platformFixed);
    var procFee = roundCents(price * feeStruct.procPct + feeStruct.procFixed);
    var totalFee = roundCents(platformFee + procFee);
    var netPayout = roundCents(price - totalFee);
    var effectiveRate = (totalFee / price) * 100;

    return {
      error: null,
      mode: "forward",
      grossPrice: price,
      platformFee: platformFee,
      procFee: procFee,
      totalFee: totalFee,
      netPayout: netPayout,
      effectiveRate: effectiveRate
    };
  }

  function calculateReverse(targetNet, feeStruct) {
    if (!Number.isFinite(targetNet) || targetNet < 0) {
      return { error: "Enter a valid non-negative target payout." };
    }
    if (feeStruct.totalPct < 0 || feeStruct.totalPct >= 1) {
      return { error: "Total percentage fee must be between 0% and 99.99%." };
    }
    if (feeStruct.totalFixed < 0) {
      return { error: "Fixed fee cannot be negative." };
    }

    var netGoal = roundCents(targetNet);
    if (netGoal === 0) {
      return {
        error: null,
        mode: "reverse",
        targetNet: 0,
        grossPrice: 0,
        platformFee: 0,
        procFee: 0,
        totalFee: 0,
        netPayout: 0,
        effectiveRate: 0
      };
    }

    var rawPrice = (netGoal + feeStruct.totalFixed) / (1 - feeStruct.totalPct);
    var candidate = Math.ceil(rawPrice * 100 - 1e-9) / 100;
    if (candidate < 0.01) candidate = 0.01;

    var guard = 0;
    while (guard < 20) {
      var res = calculateForward(candidate, feeStruct);
      if (res.netPayout >= netGoal) break;
      candidate = roundCents(candidate + 0.01);
      guard++;
    }
    guard = 0;
    while (guard < 20 && candidate > 0.01) {
      var prev = roundCents(candidate - 0.01);
      var prevRes = calculateForward(prev, feeStruct);
      if (prevRes.netPayout >= netGoal) {
        candidate = prev;
      } else {
        break;
      }
      guard++;
    }

    var finalForward = calculateForward(candidate, feeStruct);
    return {
      error: null,
      mode: "reverse",
      targetNet: netGoal,
      grossPrice: finalForward.grossPrice,
      platformFee: finalForward.platformFee,
      procFee: finalForward.procFee,
      totalFee: finalForward.totalFee,
      netPayout: finalForward.netPayout,
      effectiveRate: finalForward.effectiveRate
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

  function calculateAllPlatforms(amount, mode) {
    var rows = [];
    for (var i = 0; i < COMPARE_ORDER.length; i++) {
      var id = COMPARE_ORDER[i];
      var fs = buildFeeStructure(id, []);
      var res = mode === "reverse" ? calculateReverse(amount, fs) : calculateForward(amount, fs);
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
    var parts = absVal.toFixed(2).split(".");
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
    calculateAllPlatforms: calculateAllPlatforms,
    formatMoney: formatMoney,
    formatSignedMoney: formatSignedMoney,
    formatPercent: formatPercent
  };

  root.FeeEngine = FeeEngine;

  if (typeof document === "undefined") {
    return;
  }

  function initUI() {
    var themeToggle = document.getElementById("theme-toggle");
    var modeForwardBtn = document.getElementById("mode-forward");
    var modeReverseBtn = document.getElementById("mode-reverse");
    var presetSelect = document.getElementById("preset-select");
    var currencySelect = document.getElementById("currency-select");
    var amountInput = document.getElementById("amount-input");
    var amountLabel = document.getElementById("amount-label");
    var currencyPrefix = document.getElementById("currency-prefix");
    var customFields = document.getElementById("custom-fields");
    var customPctInput = document.getElementById("custom-pct");
    var customFixedInput = document.getElementById("custom-fixed");
    var addonsContainer = document.getElementById("addons-container");
    var presetNote = document.getElementById("preset-note");
    var errorMsg = document.getElementById("error-msg");

    var primaryLabel = document.getElementById("result-primary-label");
    var primaryValue = document.getElementById("result-primary-value");
    var effectiveBadge = document.getElementById("effective-badge");
    var resultWarning = document.getElementById("result-warning");

    var barNet = document.getElementById("bar-net");
    var barPlatform = document.getElementById("bar-platform");
    var barProc = document.getElementById("bar-proc");
    var legendNet = document.getElementById("legend-net");
    var legendPlatform = document.getElementById("legend-platform");
    var legendProc = document.getElementById("legend-proc");

    var labelGross = document.getElementById("label-gross");
    var rowGross = document.getElementById("val-gross");
    var rowPlatformLabel = document.getElementById("label-platform-fee");
    var rowPlatform = document.getElementById("val-platform-fee");
    var rowProcLabel = document.getElementById("label-proc-fee");
    var rowProc = document.getElementById("val-proc-fee");
    var rowTotalFee = document.getElementById("val-total-fee");
    var labelNet = document.getElementById("label-net");
    var rowNet = document.getElementById("val-net");
    var rowEffective = document.getElementById("val-effective");

    var copyBtn = document.getElementById("copy-btn");
    var shareBtn = document.getElementById("share-btn");
    var copyStatus = document.getElementById("copy-status");

    var affiliateBox = document.getElementById("affiliate-box");
    var affiliateHeadline = document.getElementById("affiliate-headline");
    var affiliateLink = document.getElementById("affiliate-link");

    var compareTbody = document.getElementById("compare-tbody");
    var compareSubtitle = document.getElementById("compare-subtitle");
    var colPrimaryHead = document.getElementById("col-primary-head");

    var kofiBox = document.getElementById("kofi-box");
    var kofiLink = document.getElementById("kofi-link");

    if (!presetSelect || !amountInput) return;

    var state = {
      mode: "forward",
      presetId: "gumroad_direct",
      currency: "USD",
      qty: 1,
      activeAddons: [],
      lastCopyText: ""
    };

    var cfg = root.SITE_CONFIG || {};

    // Theme toggle (stored only locally if user clicks)
    if (themeToggle && document.documentElement) {
      function applyTheme(dark) {
        if (dark) {
          document.documentElement.setAttribute("data-theme", "dark");
          themeToggle.textContent = "Light mode";
        } else {
          document.documentElement.removeAttribute("data-theme");
          themeToggle.textContent = "Dark mode";
        }
      }
      var prefersDark = false;
      try {
        prefersDark = root.matchMedia && root.matchMedia("(prefers-color-scheme: dark)").matches;
      } catch (e) {}
      applyTheme(prefersDark);
      themeToggle.addEventListener("click", function () {
        var isDark = document.documentElement.getAttribute("data-theme") === "dark";
        applyTheme(!isDark);
      });
    }

    // Hydrate initial state from URL query params if present
    try {
      if (root.location && root.location.search && typeof URLSearchParams !== "undefined") {
        var params = new URLSearchParams(root.location.search);
        var qMode = params.get("mode");
        var qPlatform = params.get("platform");
        var qAmount = params.get("amount");
        var qCurrency = params.get("currency");
        var qQty = Number(params.get("qty"));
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
      }
    } catch (e) {}

    // Initialize Ko-fi block safely from config.js
    if (kofiBox && kofiLink) {
      var kofiUrl = (cfg.KOFI_URL || "").trim();
      if (kofiUrl) {
        kofiLink.href = kofiUrl;
        kofiLink.textContent = cfg.KOFI_CTA_TEXT || "Support on Ko-fi";
        kofiBox.hidden = false;
      } else {
        kofiBox.hidden = true;
      }
    }

    function syncUrl() {
      try {
        if (!root.history || !root.history.replaceState || typeof URLSearchParams === "undefined") return;
        var params = new URLSearchParams();
        params.set("platform", state.presetId);
        params.set("mode", state.mode);
        params.set("amount", amountInput.value.trim() || "0");
        if (state.currency !== "USD") params.set("currency", state.currency);
        if (state.qty !== 1) params.set("qty", String(state.qty));
        root.history.replaceState(null, "", "?" + params.toString());
      } catch (e) {}
    }

    function renderAddons() {
      var preset = PRESETS[state.presetId] || PRESETS.gumroad_direct;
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
                  if (state.activeAddons.indexOf(addon.id) === -1) {
                    state.activeAddons.push(addon.id);
                  }
                } else {
                  state.activeAddons = state.activeAddons.filter(function (id) {
                    return id !== addon.id;
                  });
                }
                update();
              });
              var span = document.createElement("span");
              span.textContent = addon.label;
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

      if (presetNote) {
        presetNote.textContent = preset.note;
      }
    }

    function updateSplitBar(result) {
      if (!barNet || !barPlatform || !barProc) return;
      if (result.grossPrice <= 0) {
        barNet.style.width = "100%";
        barPlatform.style.width = "0%";
        barProc.style.width = "0%";
        if (legendNet) legendNet.textContent = "Keep 0.0%";
        if (legendPlatform) legendPlatform.textContent = "Platform 0.0%";
        if (legendProc) legendProc.textContent = "Processing 0.0%";
        return;
      }
      var netPct = Math.max(0, (result.netPayout / result.grossPrice) * 100);
      var platPct = Math.max(0, Math.min(100, (result.platformFee / result.grossPrice) * 100));
      var procPct = Math.max(0, Math.min(100 - platPct, (result.procFee / result.grossPrice) * 100));
      var sum = netPct + platPct + procPct;
      if (sum > 0) {
        barNet.style.width = ((netPct / sum) * 100).toFixed(2) + "%";
        barPlatform.style.width = ((platPct / sum) * 100).toFixed(2) + "%";
        barProc.style.width = ((procPct / sum) * 100).toFixed(2) + "%";
      }
      if (legendNet) legendNet.textContent = "Keep " + netPct.toFixed(1) + "%";
      if (legendPlatform) legendPlatform.textContent = "Platform " + platPct.toFixed(1) + "%";
      if (legendProc) legendProc.textContent = "Processing " + procPct.toFixed(1) + "%";
    }

    function updateComparisonTable(parsedAmount, currentResult) {
      if (!compareTbody || typeof document.createElement !== "function") return;
      var amountForTable = parsedAmount > 0 ? parsedAmount : 50;
      var qty = state.qty;

      if (compareSubtitle) {
        var modeDesc =
          state.mode === "forward"
            ? "For " + formatMoney(amountForTable, state.currency) + " sale"
            : "To net " + formatMoney(amountForTable, state.currency);
        var qtyDesc = qty > 1 ? " × " + qty + " sales" : "";
        compareSubtitle.textContent = modeDesc + qtyDesc + " (click any row to switch)";
      }
      if (colPrimaryHead) {
        colPrimaryHead.textContent = state.mode === "forward" ? "You Keep" : "Charge Price";
      }

      var rows = calculateAllPlatforms(amountForTable, state.mode);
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

          var tdName = document.createElement("td");
          tdName.textContent = row.preset.shortName;
          if (isSelected) {
            var tag = document.createElement("span");
            tag.className = "row-tag";
            tag.textContent = "Selected";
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
            if (savings > 0.005) {
              tdDelta.className = "num delta-pos";
            } else if (savings < -0.005) {
              tdDelta.className = "num delta-neg";
            }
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
      affiliateLink.textContent = cfg.AFFILIATE_CTA_TEXT || "Compare lower-fee platform";

      var altName = cfg.AFFILIATE_COMPARE_NAME || "Systeme.io Free";
      var altLabel = cfg.AFFILIATE_COMPARE_LABEL || "0% platform fee";
      if (!result.error && result.grossPrice > 0) {
        var cmp = calculateComparisonSavings(result.grossPrice, result.totalFee, cfg);
        if (cmp.savingsPerSale > 0.009) {
          var batchCount = state.qty > 1 ? state.qty : 100;
          var batchSavings = roundCents(cmp.savingsPerSale * batchCount);
          affiliateHeadline.textContent =
            "Save " +
            formatMoney(cmp.savingsPerSale, state.currency) +
            " per sale (" +
            formatMoney(batchSavings, state.currency) +
            " per " +
            batchCount +
            " sales) with " +
            altName +
            " (" +
            altLabel +
            " vs. current fees).";
        } else {
          affiliateHeadline.textContent =
            "Selling digital downloads with $0/month fixed cost? Compare " +
            altName +
            " (" +
            altLabel +
            " + standard processing).";
        }
      } else {
        affiliateHeadline.textContent =
          "Cut platform fees on digital downloads with " +
          altName +
          " ($0/month, " +
          altLabel +
          ").";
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

      var parsed = parseAmount(amountInput.value);
      var customPct = parseAmount(customPctInput ? customPctInput.value : "10");
      var customFixed = parseAmount(customFixedInput ? customFixedInput.value : "0.50");

      if (Number.isNaN(parsed) || parsed < 0) {
        errorMsg.textContent = "Please enter a valid non-negative number (e.g. 29 or 49.99).";
        errorMsg.hidden = false;
        return;
      }

      if (state.presetId === "custom" && (Number.isNaN(customPct) || Number.isNaN(customFixed))) {
        errorMsg.textContent = "Please enter valid numbers for custom percentage and fixed fee.";
        errorMsg.hidden = false;
        return;
      }

      var feeStruct = buildFeeStructure(state.presetId, state.activeAddons, {
        pct: customPct,
        fixed: customFixed
      });

      var result =
        state.mode === "forward"
          ? calculateForward(parsed, feeStruct)
          : calculateReverse(parsed, feeStruct);

      if (result.error) {
        errorMsg.textContent = result.error;
        errorMsg.hidden = false;
        return;
      }

      errorMsg.hidden = true;
      var qty = state.qty;
      var qtySuffix = qty > 1 ? " (" + qty + " sales)" : "";

      if (state.mode === "forward") {
        primaryLabel.textContent = "You Keep — Net Payout" + qtySuffix;
        primaryValue.textContent = formatMoney(roundCents(result.netPayout * qty), state.currency);
      } else {
        primaryLabel.textContent = qty > 1 ? "Charge Per Sale (to net " + formatMoney(roundCents(parsed * qty), state.currency) + " total)" : "Charge This Listing Price";
        primaryValue.textContent = formatMoney(result.grossPrice, state.currency);
      }

      if (effectiveBadge) {
        effectiveBadge.textContent = formatPercent(result.effectiveRate) + " total fee";
      }

      if (result.netPayout < 0) {
        primaryValue.classList.add("negative");
        resultWarning.textContent = "Sale price is lower than total fees, resulting in a net loss.";
        resultWarning.hidden = false;
      } else {
        primaryValue.classList.remove("negative");
        resultWarning.hidden = true;
      }

      if (labelGross) labelGross.textContent = qty > 1 ? "Total Gross Revenue (" + qty + " × " + formatMoney(result.grossPrice, state.currency) + ")" : "Listing Price (Gross)";
      if (labelNet) labelNet.textContent = "Net Payout" + qtySuffix;

      rowGross.textContent = formatMoney(roundCents(result.grossPrice * qty), state.currency);
      rowPlatformLabel.textContent = feeStruct.preset.platformLabel;
      rowPlatform.textContent = "-" + formatMoney(roundCents(result.platformFee * qty), state.currency);
      rowProcLabel.textContent = feeStruct.preset.procLabel;
      rowProc.textContent = "-" + formatMoney(roundCents(result.procFee * qty), state.currency);
      rowTotalFee.textContent = "-" + formatMoney(roundCents(result.totalFee * qty), state.currency);
      rowNet.textContent = formatMoney(roundCents(result.netPayout * qty), state.currency);
      rowEffective.textContent = formatPercent(result.effectiveRate);

      updateSplitBar(result);
      updateComparisonTable(parsed, result);
      updateAffiliateBox(result);
      syncUrl();

      var modeTitle =
        state.mode === "forward"
          ? "Forward (Sale Price -> Net Payout)"
          : "Reverse (Target Net -> Listing Price)";
      state.lastCopyText = [
        feeStruct.preset.name + " — " + modeTitle + qtySuffix,
        "Listing Price: " + formatMoney(result.grossPrice, state.currency) + (qty > 1 ? " (Total: " + formatMoney(roundCents(result.grossPrice * qty), state.currency) + ")" : ""),
        "Platform Fee: " + formatMoney(roundCents(result.platformFee * qty), state.currency),
        "Processing Fee: " + formatMoney(roundCents(result.procFee * qty), state.currency),
        "Total Fees: " + formatMoney(roundCents(result.totalFee * qty), state.currency) + " (" + formatPercent(result.effectiveRate) + ")",
        "Net Payout: " + formatMoney(roundCents(result.netPayout * qty), state.currency)
      ].join("\n");
    }

    function setMode(nextMode) {
      state.mode = nextMode;
      var isForward = nextMode === "forward";
      modeForwardBtn.setAttribute("aria-pressed", String(isForward));
      modeReverseBtn.setAttribute("aria-pressed", String(!isForward));
      amountLabel.textContent = isForward
        ? "Product Listing Price"
        : "Desired Net Payout (Per Sale)";
      update();
    }

    modeForwardBtn.addEventListener("click", function () {
      setMode("forward");
    });

    modeReverseBtn.addEventListener("click", function () {
      setMode("reverse");
    });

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

    var quickButtons = document.querySelectorAll("[data-quick-amount]");
    for (var q = 0; q < quickButtons.length; q++) {
      quickButtons[q].addEventListener("click", function (ev) {
        amountInput.value = ev.currentTarget.getAttribute("data-quick-amount");
        update();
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

    function copyText(text, label) {
      function showStatus() {
        copyStatus.textContent = label;
        setTimeout(function () {
          copyStatus.textContent = "";
        }, 2000);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(showStatus, function () {
          fallbackCopy(text);
          showStatus();
        });
      } else {
        fallbackCopy(text);
        showStatus();
      }
    }

    copyBtn.addEventListener("click", function () {
      if (!state.lastCopyText) return;
      copyText(state.lastCopyText, "Breakdown copied.");
    });

    if (shareBtn) {
      shareBtn.addEventListener("click", function () {
        var shareUrl = (root.location && root.location.href) ? root.location.href : (cfg.SITE_URL || "");
        copyText(shareUrl, "Share link copied.");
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
      try {
        document.execCommand("copy");
      } catch (e) {}
      document.body.removeChild(ta);
    }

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
