// Automated calculation & edge-case test suite (run via Apple JavaScriptCore `jsc`)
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

// 1. Parsing edge cases
assertEq(E.parseAmount(""), 0, "Empty string parses to 0");
assertEq(E.parseAmount("0"), 0, "Zero string parses to 0");
assertEq(E.parseAmount("1,250.50"), 1250.5, "Comma-formatted decimal parses cleanly");
assertEq(E.parseAmount("  49.99 "), 49.99, "Trimmed decimal parses cleanly");
assert(Number.isNaN(E.parseAmount("abc")), "Alphabetic input returns NaN");
assert(Number.isNaN(E.parseAmount("12.34.56")), "Double decimal returns NaN");
assertEq(E.parseAmount("-5"), -5, "Negative parses so validator rejects it");

// 2. Gumroad Direct $50 baseline (10% + $0.50 = $5.50; 2.9% + $0.30 = $1.75; total = $7.25; net = $42.75)
var gd = E.buildFeeStructure("gumroad_direct", []);
var r50 = E.calculateForward(50, gd);
assertEq(r50.error, null, "Gumroad Direct $50 no error");
assertEq(r50.platformFee, 5.5, "Gumroad Direct $50 platformFee = 5.50");
assertEq(r50.procFee, 1.75, "Gumroad Direct $50 procFee = 1.75");
assertEq(r50.totalFee, 7.25, "Gumroad Direct $50 totalFee = 7.25");
assertEq(r50.netPayout, 42.75, "Gumroad Direct $50 netPayout = 42.75");
assertEq(E.formatPercent(r50.effectiveRate), "14.50%", "Gumroad Direct $50 effectiveRate = 14.50%");

// 3. Zero amount edge case (forward & reverse)
var r0 = E.calculateForward(0, gd);
assertEq(r0.totalFee, 0, "Forward $0 totalFee = 0");
assertEq(r0.netPayout, 0, "Forward $0 netPayout = 0");
assertEq(r0.effectiveRate, 0, "Forward $0 effectiveRate = 0");

var rev0 = E.calculateReverse(0, gd);
assertEq(rev0.grossPrice, 0, "Reverse $0 grossPrice = 0");
assertEq(rev0.totalFee, 0, "Reverse $0 totalFee = 0");

// 4. Tiny amount edge case ($0.50 -> fees exceed price -> negative net payout)
var rTiny = E.calculateForward(0.5, gd);
assertEq(rTiny.error, null, "Tiny $0.50 produces no error");
assert(rTiny.netPayout < 0, "Tiny $0.50 yields negative netPayout");
assertEq(rTiny.platformFee, 0.55, "Tiny $0.50 platformFee = 0.55");
assertEq(rTiny.procFee, 0.31, "Tiny $0.50 procFee = 0.31");
assertEq(rTiny.netPayout, -0.36, "Tiny $0.50 netPayout = -0.36");

// 5. Negative amount & invalid custom fee (>= 100%)
assert(E.calculateForward(-10, gd).error !== null, "Negative forward rejected");
assert(E.calculateReverse(-10, gd).error !== null, "Negative reverse rejected");
var badCustom = E.buildFeeStructure("custom", [], { pct: 100, fixed: 0 });
assert(E.calculateForward(50, badCustom).error !== null, "100% custom fee rejected forward");
assert(E.calculateReverse(50, badCustom).error !== null, "100% custom fee rejected reverse");

// 6. High amount edge case ($1,000,000)
var rHigh = E.calculateForward(1000000, gd);
assertEq(rHigh.platformFee, 100000.5, "High $1M platformFee exact");
assertEq(rHigh.procFee, 29000.3, "High $1M procFee exact");
assertEq(rHigh.totalFee, 129000.8, "High $1M totalFee exact");
assertEq(rHigh.netPayout, 870999.2, "High $1M netPayout exact");
assertEq(E.formatMoney(rHigh.netPayout, "USD"), "$870,999.20", "High $1M formatted with commas");

// 7. All presets at $50 match SEO comparison table
var rDiscover = E.calculateForward(50, E.buildFeeStructure("gumroad_discover", []));
assertEq(rDiscover.totalFee, 15.0, "Discover $50 totalFee = 15.00");
assertEq(rDiscover.netPayout, 35.0, "Discover $50 netPayout = 35.00");

var rVol = E.calculateForward(50, E.buildFeeStructure("gumroad_volume", []));
assertEq(rVol.totalFee, 4.75, "Gumroad >20k $50 totalFee = 4.75");
assertEq(rVol.netPayout, 45.25, "Gumroad >20k $50 netPayout = 45.25");

var rPayhip = E.calculateForward(50, E.buildFeeStructure("payhip_free", []));
assertEq(rPayhip.totalFee, 4.25, "Payhip Free $50 totalFee = 4.25");
assertEq(rPayhip.netPayout, 45.75, "Payhip Free $50 netPayout = 45.75");

var rLS = E.calculateForward(50, E.buildFeeStructure("lemonsqueezy", []));
assertEq(rLS.totalFee, 3.0, "Lemon Squeezy US $50 totalFee = 3.00");
assertEq(rLS.netPayout, 47.0, "Lemon Squeezy US $50 netPayout = 47.00");

// Lemon Squeezy stacked addons: 5% + 1.5% intl + 1.5% paypal + 0.5% sub = 8.5% + $0.50 -> $4.75 on $50
var rLSStack = E.calculateForward(50, E.buildFeeStructure("lemonsqueezy", ["ls_intl", "ls_paypal", "ls_sub"]));
assertEq(rLSStack.totalFee, 4.75, "Lemon Squeezy all addons stacked = 4.75");

var rPayPal = E.calculateForward(50, E.buildFeeStructure("paypal_us", []));
assertEq(rPayPal.totalFee, 2.24, "PayPal US $50 totalFee = 2.24");
assertEq(rPayPal.netPayout, 47.76, "PayPal US $50 netPayout = 47.76");

var rStripe = E.calculateForward(50, E.buildFeeStructure("stripe_us", []));
assertEq(rStripe.totalFee, 1.75, "Stripe US $50 totalFee = 1.75");
assertEq(rStripe.netPayout, 48.25, "Stripe US $50 netPayout = 48.25");

// 8. Reverse calculation exactness invariant across presets & tricky decimal targets
var presetIds = ["gumroad_direct", "gumroad_discover", "gumroad_volume", "lemonsqueezy", "payhip_free", "stripe_us", "paypal_us"];
var targets = [0.01, 0.99, 1, 9.99, 19.95, 29, 49.99, 50, 100, 333.33, 1234.56, 25000, 500000];

for (var p = 0; p < presetIds.length; p++) {
  var fs = E.buildFeeStructure(presetIds[p], []);
  for (var t = 0; t < targets.length; t++) {
    var target = targets[t];
    var rev = E.calculateReverse(target, fs);
    assertEq(rev.error, null, "Reverse no error " + presetIds[p] + " @" + target);
    var fwd = E.calculateForward(rev.grossPrice, fs);
    assert(fwd.netPayout >= target, "Reverse meets target " + presetIds[p] + " @" + target + " got=" + fwd.netPayout);
    if (rev.grossPrice > 0.01) {
      var prevFwd = E.calculateForward(E.roundCents(rev.grossPrice - 0.01), fs);
      assert(prevFwd.netPayout < target, "Reverse is penny-minimal " + presetIds[p] + " @" + target);
    }
  }
}

// 9. Verify FAQ reverse example: Gumroad Direct target $50 -> $58.32 (exact $50.00 net!)
var rev50 = E.calculateReverse(50, gd);
assertEq(rev50.grossPrice, 58.32, "FAQ example: Reverse $50 on Gumroad Direct = $58.32");
assertEq(rev50.netPayout, 50, "FAQ example nets exact $50.00");

// 10. Affiliate comparison savings math ($50 Gumroad Direct vs Payhip Free -> saves $3.00 / $300 per 100)
var cmp = E.calculateComparisonSavings(50, r50.totalFee, {
  AFFILIATE_COMPARE_PLATFORM_PCT: 0.05,
  AFFILIATE_COMPARE_PLATFORM_FIXED: 0,
  AFFILIATE_COMPARE_PROC_PCT: 0.029,
  AFFILIATE_COMPARE_PROC_FIXED: 0.30
});
assertEq(cmp.altTotalFee, 4.25, "Compare Payhip Free altTotalFee = 4.25");
assertEq(cmp.savingsPerSale, 3.0, "Compare savings per sale = 3.00");
assertEq(cmp.savingsPer100, 300.0, "Compare savings per 100 sales = 300.00");

print("TESTS COMPLETE: passed=" + passed + " failed=" + failed);
if (failed > 0) {
  throw new Error(failed + " tests failed");
}
