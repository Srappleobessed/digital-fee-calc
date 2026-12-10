// Automated calculation, unit-cost, goal-planner & 7-language i18n test suite
load("i18n.js");
load("calculator.js");

var passed = 0;
var failed = 0;

function assert(condition, message) {
  if (condition) {
    passed++;
  } else {
    failed++;
    print("FAIL: " + message);
  }
}

function assertEq(actual, expected, message) {
  if (actual === expected) {
    passed++;
  } else {
    failed++;
    print("FAIL: " + message + " | expected=" + JSON.stringify(expected) + " actual=" + JSON.stringify(actual));
  }
}

var E = globalThis.FeeEngine;
var I18N = globalThis.APP_I18N;

// 1. Parsing edge cases
assertEq(E.parseAmount(""), 0, "Empty string parses to 0");
assertEq(E.parseAmount("0"), 0, "Zero string parses to 0");
assertEq(E.parseAmount("1,250.50"), 1250.5, "Comma-formatted decimal parses cleanly");
assertEq(E.parseAmount("  49.99 "), 49.99, "Trimmed decimal parses cleanly");
assert(Number.isNaN(E.parseAmount("abc")), "Alphabetic input returns NaN");
assert(Number.isNaN(E.parseAmount("12.34.56")), "Double decimal returns NaN");
assertEq(E.parseAmount("-5"), -5, "Negative parses so validator rejects it");

// 2. Gumroad Direct $50 baseline
var gd = E.buildFeeStructure("gumroad_direct", []);
var r50 = E.calculateForward(50, gd);
assertEq(r50.error, null, "Gumroad Direct $50 no error");
assertEq(r50.platformFee, 5.5, "Gumroad Direct $50 platformFee = 5.50");
assertEq(r50.procFee, 1.75, "Gumroad Direct $50 procFee = 1.75");
assertEq(r50.totalFee, 7.25, "Gumroad Direct $50 totalFee = 7.25");
assertEq(r50.netPayout, 42.75, "Gumroad Direct $50 netPayout = 42.75");
assertEq(E.formatPercent(r50.effectiveRate), "14.50%", "Gumroad Direct $50 effectiveRate = 14.50%");

// 3. Zero amount edge case
var r0 = E.calculateForward(0, gd);
assertEq(r0.totalFee, 0, "Forward $0 totalFee = 0");
assertEq(r0.netPayout, 0, "Forward $0 netPayout = 0");
var rev0 = E.calculateReverse(0, gd);
assertEq(rev0.grossPrice, 0, "Reverse $0 grossPrice = 0");

// 4. Tiny amount edge case ($0.50 -> negative net)
var rTiny = E.calculateForward(0.5, gd);
assertEq(rTiny.error, null, "Tiny $0.50 produces no error");
assertEq(rTiny.netPayout, -0.36, "Tiny $0.50 netPayout = -0.36");

// 5. Negative amount, negative cost & invalid custom fee (>= 100%)
assert(E.calculateForward(-10, gd).error !== null, "Negative forward rejected");
assert(E.calculateReverse(-10, gd).error !== null, "Negative reverse rejected");
assert(E.calculateForward(50, gd, -5).error !== null, "Negative unit cost rejected");
var badCustom = E.buildFeeStructure("custom", [], { pct: 100, fixed: 0 });
assert(E.calculateForward(50, badCustom).error !== null, "100% custom fee rejected forward");
assert(E.calculateReverse(50, badCustom).error !== null, "100% custom fee rejected reverse");

// 6. High amount ($1,000,000) & JPY/KRW 0-decimal formatting
var rHigh = E.calculateForward(1000000, gd);
assertEq(rHigh.netPayout, 870999.2, "High $1M netPayout exact");
assertEq(E.formatMoney(rHigh.netPayout, "USD"), "$870,999.20", "USD formatting");
assertEq(E.formatMoney(5000, "JPY"), "¥5,000", "JPY 0-decimal formatting");
assertEq(E.formatMoney(50000, "KRW"), "₩50,000", "KRW 0-decimal formatting");

// 7. Unit Cost / Profit Margin forward & reverse exactness
var rCost = E.calculateForward(50, gd, 10);
assertEq(rCost.totalFee, 7.25, "Unit cost does not alter fees");
assertEq(rCost.netPayout, 32.75, "Forward $50 with $10 cost = $32.75 net profit");
assertEq(E.formatPercent(rCost.profitMargin), "65.50%", "Forward $50 with $10 cost = 65.50% margin");

var revCost = E.calculateReverse(50, gd, 10);
assert(revCost.netPayout >= 50, "Reverse $50 net with $10 cost meets target");
var revCostPrev = E.calculateForward(E.roundCents(revCost.grossPrice - 0.01), gd, 10);
assert(revCostPrev.netPayout < 50, "Reverse with unit cost is penny-minimal");

// 8. Monthly Income Goal Planner
var goalPlan = E.calculateGoalPlan(1000, r50, {
  AFFILIATE_COMPARE_PLATFORM_PCT: 0,
  AFFILIATE_COMPARE_PLATFORM_FIXED: 0,
  AFFILIATE_COMPARE_PROC_PCT: 0.029,
  AFFILIATE_COMPARE_PROC_FIXED: 0.30
});
assert(goalPlan !== null, "Goal plan computed for positive payout");
assertEq(goalPlan.salesNeeded, 24, "Need 24 sales at $42.75 net to hit $1,000");
assertEq(goalPlan.grossNeeded, 1200, "Gross revenue for 24 sales = $1,200");
assertEq(goalPlan.feesPaid, 174, "Fees for 24 sales = $174");
assertEq(goalPlan.extraSales, 3, "Extra sales vs 0% platform fee = 3 (24 vs 21)");
assertEq(E.calculateGoalPlan(1000, rTiny), null, "Goal plan returns null for negative net");

// 9. Reverse exactness invariant across all presets & targets
var presetIds = ["gumroad_direct", "gumroad_discover", "gumroad_volume", "lemonsqueezy", "payhip_free", "stripe_us", "paypal_us"];
var targets = [0.01, 0.99, 1, 9.99, 19.95, 29, 49.99, 50, 100, 333.33, 1234.56, 25000, 500000];

for (var p = 0; p < presetIds.length; p++) {
  var fs = E.buildFeeStructure(presetIds[p], []);
  for (var t = 0; t < targets.length; t++) {
    var target = targets[t];
    var rev = E.calculateReverse(target, fs);
    assertEq(rev.error, null, "Reverse no error " + presetIds[p] + " @" + target);
    var fwd = E.calculateForward(rev.grossPrice, fs);
    assert(fwd.netPayout >= target, "Reverse meets target " + presetIds[p] + " @" + target);
    if (rev.grossPrice > 0.01) {
      var prevFwd = E.calculateForward(E.roundCents(rev.grossPrice - 0.01), fs);
      assert(prevFwd.netPayout < target, "Reverse penny-minimal " + presetIds[p] + " @" + target);
    }
  }
}

// 10. 7-Language completeness check (ZERO missing keys across en, ja, de, ko, es, it, fr)
var expectedLangs = ["en", "ja", "de", "ko", "es", "it", "fr"];
var enKeys = Object.keys(I18N.DICT.en);
for (var l = 0; l < expectedLangs.length; l++) {
  var code = expectedLangs[l];
  var dict = I18N.DICT[code];
  assert(Boolean(dict), "Language exists: " + code);
  for (var k = 0; k < enKeys.length; k++) {
    var key = enKeys[k];
    assert(dict[key] !== undefined && dict[key] !== "", "Key " + key + " present in " + code);
  }
  assertEq(dict.faqs.length, 5, "5 FAQs present in " + code);
}
assertEq(I18N.detectLang(null, "ja-JP"), "ja", "Detect ja-JP -> ja");
assertEq(I18N.detectLang(null, "de-DE"), "de", "Detect de-DE -> de");
assertEq(I18N.detectLang(null, "ko-KR"), "ko", "Detect ko-KR -> ko");
assertEq(I18N.detectLang(null, "es-MX"), "es", "Detect es-MX -> es");
assertEq(I18N.detectLang(null, "it-IT"), "it", "Detect it-IT -> it");
assertEq(I18N.detectLang(null, "fr-CA"), "fr", "Detect fr-CA -> fr");
assertEq(I18N.detectLang("ja", "en-US"), "ja", "Explicit lang param overrides browser lang");

print("TESTS COMPLETE: passed=" + passed + " failed=" + failed);
if (failed > 0) {
  throw new Error(failed + " tests failed");
}
