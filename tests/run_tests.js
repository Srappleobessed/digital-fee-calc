// Automated calculation, unit-cost, goal-planner, 7-country tax & 7-language i18n test suite
load("i18n.js");
load("pages-i18n.js");
load("tax-data.js");
load("tax-regions-all.js");
load("i18n-extra-langs.js");
load("ads.js");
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
assertEq(I18N.DEFAULT_LANG, "en", "Default base language is English");
assertEq(I18N.detectLang(null, "ja-JP"), "en", "No explicit lang stays English even on ja-JP browser");
assertEq(I18N.detectLang(null, "de-DE"), "en", "No explicit lang stays English even on de-DE browser");
assertEq(I18N.detectLang(null, "ko-KR"), "en", "No explicit lang stays English even on ko-KR browser");
assertEq(I18N.detectLang("", "fr-CA"), "en", "Empty explicit lang stays English");
assertEq(I18N.detectLang("ja", "en-US"), "ja", "Explicit ?lang=ja selects Japanese");
assertEq(I18N.detectLang("de", "en-US"), "de", "Explicit ?lang=de selects German");
assertEq(I18N.detectLang("ko", "en-US"), "ko", "Explicit ?lang=ko selects Korean");
assertEq(I18N.detectLang("es", "en-US"), "es", "Explicit ?lang=es selects Spanish");
assertEq(I18N.detectLang("it", "en-US"), "it", "Explicit ?lang=it selects Italian");
assertEq(I18N.detectLang("fr", "en-US"), "fr", "Explicit ?lang=fr selects French");

// 11. 7-Country Progressive Tax, Regional/City Tax & Social Insurance Verification
var TAX = globalThis.TAX_DATA;
var countries = ["US", "JP", "DE", "KR", "ES", "IT", "FR"];
for (var c = 0; c < countries.length; c++) {
  var cc = countries[c];
  var cObj = TAX.COUNTRIES[cc];
  assert(Boolean(cObj), "Tax country exists: " + cc);
  assert(cObj.brackets.length >= 3, cc + " has progressive brackets");
  assert(cObj.regions.length >= 3, cc + " has regional/city presets");
  assert(cObj.sources.length >= 2, cc + " has official sources");
  var est = TAX.estimateAnnualTaxes(cc, cObj.regions[0].id, cObj.defaultIncome);
  assert(est.nationalTax >= 0 && est.localTax >= 0 && est.insurance > 0, cc + " positive tax/insurance breakdown");
  assert(est.takeHome > 0 && est.takeHome < cObj.defaultIncome, cc + " take-home < gross");
  var est0 = TAX.estimateAnnualTaxes(cc, cObj.regions[0].id, 0);
  assertEq(est0.totalBurden, 0, cc + " zero income yields 0 total burden");
}

// Verify real regional/city tax differences!
var usTx = TAX.estimateAnnualTaxes("US", "us_tx", 100000);
var usCa = TAX.estimateAnnualTaxes("US", "us_ca", 100000);
var usNyc = TAX.estimateAnnualTaxes("US", "us_nyc", 100000);
assertEq(usTx.localTax, 0, "US Texas has $0 state tax");
assert(usCa.localTax > 0 && usNyc.localTax > usCa.localTax, "US NYC local+state > CA > TX");

var jpTokyo = TAX.estimateAnnualTaxes("JP", "jp_tokyo", 6000000);
var jpNagoya = TAX.estimateAnnualTaxes("JP", "jp_nagoya", 6000000);
var jpYokohama = TAX.estimateAnnualTaxes("JP", "jp_yokohama", 6000000);
assert(jpNagoya.localTax < jpTokyo.localTax, "JP Nagoya 9.7% resident tax < Tokyo 10%");
assert(jpYokohama.insurance > jpTokyo.insurance && jpYokohama.totalBurden > jpTokyo.totalBurden, "JP Yokohama higher NHI + local surtax => higher total burden than Tokyo");

var esMadrid = TAX.estimateAnnualTaxes("ES", "es_madrid", 60000);
var esCat = TAX.estimateAnnualTaxes("ES", "es_cataluna", 60000);
assert(esCat.localTax > esMadrid.localTax, "ES Catalonia regional IRPF > Madrid");

var itMilano = TAX.estimateAnnualTaxes("IT", "it_milano", 50000);
var itRoma = TAX.estimateAnnualTaxes("IT", "it_roma", 50000);
assert(itRoma.localTax > itMilano.localTax, "IT Roma addizionali > Milano");

var frParis = TAX.estimateAnnualTaxes("FR", "fr_paris", 50000);
var frMarseille = TAX.estimateAnnualTaxes("FR", "fr_marseille", 50000);
assert(frMarseille.localTax > frParis.localTax, "FR Marseille CFE > Paris CFE");

var deBerlin0 = TAX.estimateAnnualTaxes("DE", "de_berlin_none", 80000);
var deMunichChurch = TAX.estimateAnnualTaxes("DE", "de_munich_church", 80000);
assert(deMunichChurch.localTax > deBerlin0.localTax, "DE Munich church tax > Berlin 0%");

// 12. Tax Freedom Day calculation across languages
var tfdEn = E.calculateTaxFreedomDate(30, "en");
var tfdJa = E.calculateTaxFreedomDate(30, "ja");
var tfdKo = E.calculateTaxFreedomDate(30, "ko");
assert(tfdEn !== null && tfdEn.dayOfYear === 110 && tfdEn.label === "Apr 20", "Tax Freedom Day 30% EN = Apr 20");
assert(tfdJa !== null && tfdJa.label === "4月20日", "Tax Freedom Day 30% JA = 4月20日");
assert(tfdKo !== null && tfdKo.label === "4월 20일", "Tax Freedom Day 30% KO = 4월 20일");
assertEq(E.calculateTaxFreedomDate(0, "en"), null, "Tax Freedom Day 0% returns null");

// 13. Full 7-language currency mapping, FX fixed-fee scaling & cross-currency conversion
assertEq(E.LANG_TO_CURRENCY.en, "USD", "en -> USD");
assertEq(E.LANG_TO_CURRENCY.ja, "JPY", "ja -> JPY");
assertEq(E.LANG_TO_CURRENCY.de, "EUR", "de -> EUR");
assertEq(E.LANG_TO_CURRENCY.ko, "KRW", "ko -> KRW");
assertEq(E.LANG_TO_CURRENCY.es, "EUR", "es -> EUR");
assertEq(E.LANG_TO_CURRENCY.it, "EUR", "it -> EUR");
assertEq(E.LANG_TO_CURRENCY.fr, "EUR", "fr -> EUR");
assert(Boolean(E.CURRENCIES.CHF), "CHF currency supported");

var gdJpy = E.buildFeeStructure("gumroad_direct", [], null, "JPY");
assertEq(gdJpy.platformFixed, 75, "Gumroad JPY fixed fee = ¥75 ($0.50 * 150)");
assertEq(gdJpy.procFixed, 45, "Card JPY fixed fee = ¥45 ($0.30 * 150)");
var rJpy = E.calculateForward(5000, gdJpy);
assertEq(rJpy.totalFee, 765, "Gumroad Direct ¥5,000 total fee = ¥765");
assertEq(rJpy.netPayout, 4235, "Gumroad Direct ¥5,000 net = ¥4,235");

var gdKrw = E.buildFeeStructure("gumroad_direct", [], null, "KRW");
assertEq(gdKrw.platformFixed, 700, "Gumroad KRW fixed fee = ₩700 ($0.50 * 1400)");
assertEq(gdKrw.procFixed, 420, "Card KRW fixed fee = ₩420 ($0.30 * 1400)");

var gdEur = E.buildFeeStructure("gumroad_direct", [], null, "EUR");
assertEq(gdEur.platformFixed, 0.46, "Gumroad EUR fixed fee = €0.46");
assertEq(E.convertCurrency(100, "USD", "JPY"), 15000, "Convert $100 -> ¥15,000");
assertEq(E.convertCurrency(15000, "JPY", "USD"), 100, "Convert ¥15,000 -> $100");

// 14. 7-Country Local Payment Systems & Multilingual Country Search
var jpSearch = E.filterPresets("ALL", "日本");
assert(jpSearch.indexOf("booth_jp") !== -1 && jpSearch.indexOf("stripe_jp") !== -1 && jpSearch.indexOf("base_jp") !== -1, "Search '日本' surfaces JP local systems");
assert(jpSearch.indexOf("booth_jp") < jpSearch.indexOf("gumroad_direct"), "Local JP systems appear before global");

var deSearch = E.filterPresets("ALL", "Deutschland");
assert(deSearch.indexOf("stripe_eu") !== -1 && deSearch.indexOf("paypal_de") !== -1 && deSearch.indexOf("digistore24_de") !== -1, "Search 'Deutschland' surfaces DE systems");

var krSearch = E.filterPresets("ALL", "한국");
assert(krSearch.indexOf("toss_kr_micro") !== -1 && krSearch.indexOf("naver_smartstore_kr") !== -1, "Search '한국' surfaces KR systems");

var esSearch = E.filterPresets("ALL", "España");
assert(esSearch.indexOf("paypal_es") !== -1 && esSearch.indexOf("hotmart_es") !== -1 && esSearch.indexOf("stripe_eu") !== -1, "Search 'España' surfaces ES systems");

var itSearch = E.filterPresets("ALL", "Italia");
assert(itSearch.indexOf("satispay_it") !== -1 && itSearch.indexOf("paypal_it") !== -1 && itSearch.indexOf("stripe_eu") !== -1, "Search 'Italia' surfaces IT systems");

var frSearch = E.filterPresets("ALL", "France");
assert(frSearch.indexOf("paypal_fr") !== -1 && frSearch.indexOf("sumup_fr") !== -1 && frSearch.indexOf("stripe_eu") !== -1, "Search 'France' surfaces FR systems");

// Exact native-currency local calculations
var boothFs = E.buildFeeStructure("booth_jp", [], null, "JPY");
assertEq(boothFs.platformFixed, 45, "BOOTH native JPY fixed fee = exact ¥45");
var booth5k = E.calculateForward(5000, boothFs);
assertEq(booth5k.totalFee, 325, "BOOTH ¥5,000 fee = ¥325 (5.6% + ¥45)");
assertEq(booth5k.netPayout, 4675, "BOOTH ¥5,000 net = ¥4,675");

var stripeEuFs = E.buildFeeStructure("stripe_eu", [], null, "EUR");
assertEq(stripeEuFs.procFixed, 0.25, "Stripe EU native EUR fixed fee = exact €0.25");
var eu100 = E.calculateForward(100, stripeEuFs);
assertEq(eu100.totalFee, 1.75, "Stripe EU €100 fee = €1.75 (1.5% + €0.25)");

var tossFs = E.buildFeeStructure("toss_kr_micro", [], null, "KRW");
var toss100k = E.calculateForward(100000, tossFs);
assertEq(toss100k.totalFee, 750, "Toss micro ₩100,000 fee = ₩750 (0.75%)");

var satispayFs = E.buildFeeStructure("satispay_it", [], null, "EUR");
var sat50 = E.calculateForward(50, satispayFs);
assertEq(sat50.totalFee, 0.5, "Satispay €50 fee = €0.50 (1.0%)");

// 15. 9 New Countries (AE, SG, GB, AU, NZ, TH, CH, PT, CA) Taxes, Currencies & Search
var newCountries = ["AE", "SG", "GB", "AU", "NZ", "TH", "CH", "PT", "CA"];
for (var nc = 0; nc < newCountries.length; nc++) {
  var ncc = newCountries[nc];
  var ncObj = TAX.COUNTRIES[ncc];
  assert(Boolean(ncObj), "New tax country exists: " + ncc);
  var ncEst = TAX.estimateAnnualTaxes(ncc, ncObj.regions[0].id, ncObj.defaultIncome);
  assert(ncEst.takeHome > 0 && ncEst.takeHome <= ncObj.defaultIncome, ncc + " valid take-home");
  var ncPresets = E.filterPresets(ncc, "");
  assert(ncPresets.length >= 6, ncc + " has local + global payment presets");
}

// Verify standout regional tax differences across new countries
var aeFree = TAX.estimateAnnualTaxes("AE", "ae_dubai_freezone", 500000);
assertEq(aeFree.nationalTax, 0, "Dubai personal income tax = 0");
var gbEng = TAX.estimateAnnualTaxes("GB", "gb_england", 80000);
var gbSco = TAX.estimateAnnualTaxes("GB", "gb_scotland", 80000);
assert(gbSco.nationalTax > gbEng.nationalTax, "UK Scotland higher income tax than England at £80k");
var chZug = TAX.estimateAnnualTaxes("CH", "ch_zug", 120000);
var chGva = TAX.estimateAnnualTaxes("CH", "ch_geneva", 120000);
assert(chGva.localTax > chZug.localTax, "Switzerland Geneva tax > Zug");
var ptLis = TAX.estimateAnnualTaxes("PT", "pt_lisbon", 50000);
var ptAco = TAX.estimateAnnualTaxes("PT", "pt_acores", 50000);
assert(ptAco.nationalTax < ptLis.nationalTax, "Portugal Azores IRS discount < Lisbon");
var auRes = TAX.estimateAnnualTaxes("AU", "au_resident", 90000);
assert(auRes.insurance > 0, "Australia resident pays 2% Medicare levy");
var auWhv = TAX.estimateAnnualTaxes("AU", "au_whv", 45000);
assertEq(auWhv.insurance, 0, "Australia WHM exempt from Medicare levy");

// Verify multilingual search hits all 9 new countries
assert(E.filterPresets("ALL", "ドバイ").indexOf("stripe_ae") !== -1, "Search ドバイ -> stripe_ae");
assert(E.filterPresets("ALL", "シンガポール").indexOf("paynow_sg") !== -1, "Search シンガポール -> paynow_sg");
assert(E.filterPresets("ALL", "イギリス").indexOf("stripe_gb") !== -1, "Search イギリス -> stripe_gb");
assert(E.filterPresets("ALL", "オーストラリア").indexOf("stripe_au") !== -1, "Search オーストラリア -> stripe_au");
assert(E.filterPresets("ALL", "ニュージーランド").indexOf("stripe_nz") !== -1, "Search ニュージーランド -> stripe_nz");
assert(E.filterPresets("ALL", "タイ").indexOf("promptpay_th") !== -1, "Search タイ -> promptpay_th");
assert(E.filterPresets("ALL", "スイス").indexOf("twint_ch") !== -1, "Search スイス -> twint_ch");
assert(E.filterPresets("ALL", "ポルトガル").indexOf("mbway_pt") !== -1, "Search ポルトガル -> mbway_pt");
assert(E.filterPresets("ALL", "カナダ").indexOf("stripe_ca") !== -1, "Search カナダ -> stripe_ca");
assertEq(E.detectCountryFromQuery("Australia"), "AU", "Search Australia -> AU (not US)");
assertEq(E.detectCountryFromQuery("Switzerland"), "CH", "Search Switzerland -> CH");
assertEq(E.detectCountryFromQuery("Deutschland"), "DE", "Search Deutschland -> DE (not CH)");
assertEq(E.detectCountryFromQuery("Thailand"), "TH", "Search Thailand -> TH");
assertEq(E.detectCountryFromQuery("Canada"), "CA", "Search Canada -> CA");
assertEq(E.detectCountryFromQuery("uk stripe"), "GB", "Search 'uk stripe' -> GB");

// 16. Complete Administrative Divisions Across All 16 Countries
var expectedCounts = {
  JP: 47, KR: 17, US: 52, DE: 18, ES: 19, IT: 20, FR: 18,
  AE: 8, SG: 6, GB: 12, AU: 9, NZ: 16, TH: 77, CH: 26, PT: 20, CA: 13
};
var totalRegions = 0;
var expCodes = Object.keys(expectedCounts);
for (var ec = 0; ec < expCodes.length; ec++) {
  var code = expCodes[ec];
  var cObj2 = TAX.COUNTRIES[code];
  assertEq(cObj2.regions.length, expectedCounts[code], code + " has all " + expectedCounts[code] + " administrative divisions");
  var seenIds = {};
  for (var ri = 0; ri < cObj2.regions.length; ri++) {
    var reg = cObj2.regions[ri];
    assert(Boolean(reg && reg.id && reg.label), code + " region[" + ri + "] valid");
    assert(!seenIds[reg.id], code + " unique region id: " + reg.id);
    seenIds[reg.id] = true;
    var rEst = TAX.estimateAnnualTaxes(code, reg.id, cObj2.defaultIncome);
    assert(Number.isFinite(rEst.takeHome) && rEst.takeHome > 0 && rEst.takeHome <= cObj2.defaultIncome, code + "/" + reg.id + " valid tax calc");
    totalRegions++;
  }
}
assertEq(totalRegions, 378, "Total administrative divisions across 16 countries = 378");

// Verify DROM & Ceuta statutory discounts
var frParisEst = TAX.estimateAnnualTaxes("FR", "fr_paris", 60000);
var frGuyaneEst = TAX.estimateAnnualTaxes("FR", "fr_guy", 60000);
assert(frGuyaneEst.nationalTax < frParisEst.nationalTax, "France Guyane DROM -40% IR < Paris");
var esCeutaEst = TAX.estimateAnnualTaxes("ES", "es_ceuta", 60000);
var esMadEst = TAX.estimateAnnualTaxes("ES", "es_madrid", 60000);
assert(esCeutaEst.nationalTax < esMadEst.nationalTax, "Spain Ceuta -60% IRPF < Madrid");

// 17. Thousands-Separator Input Formatting
assertEq(E.formatGroupedNumber(17500), "17,500", "Format 17500 -> 17,500");
assertEq(E.formatGroupedNumber(80000), "80,000", "Format 80000 -> 80,000");
assertEq(E.formatGroupedNumber(6000000), "6,000,000", "Format 6000000 -> 6,000,000");
assertEq(E.formatGroupedNumber("1234567.50"), "1,234,567.50", "Format decimals with trailing zero preserved");
assertEq(E.formatGroupedNumber("1000."), "1,000.", "Preserve trailing decimal point while typing");
assertEq(E.formatGroupedNumber("1,000,000"), "1,000,000", "Idempotent on already-formatted input");
assertEq(E.parseAmount(E.formatGroupedNumber(12345678.9)), 12345678.9, "Round-trip parseAmount(formatGroupedNumber)");

// 18. Card Brands, PayPay, Japan QR/IC & Global Wallets/BNPL
var brandIds = [
  "card_visa", "card_mastercard", "card_amex", "card_jcb", "card_diners", "card_unionpay",
  "paypay_jp", "paypay_lite_jp", "rakutenpay_jp", "dbarai_jp", "suica_ic_jp", "airpay_jp",
  "apple_google_pay", "alipay_wechat", "klarna", "afterpay", "kakaopay_kr", "grabpay_sea",
  "tabby_ae", "interac_ca", "sepa_eu"
];
for (var bi = 0; bi < brandIds.length; bi++) {
  var bid = brandIds[bi];
  var bp = E.PRESETS[bid];
  assert(Boolean(bp), "Preset exists: " + bid);
  var bfs = E.buildFeeStructure(bid, [], null, bp.nativeCurrency);
  var bfRes = E.calculateForward(10000, bfs);
  assert(!bfRes.error && bfRes.totalFee > 0 && bfRes.netPayout < 10000, "Valid calc for " + bid);
}
// Exact PayPay math check: ¥10,000 * 1.98% = ¥198, Lite 1.60% = ¥160
assertEq(E.calculateForward(10000, E.buildFeeStructure("paypay_jp", [], null, "JPY")).totalFee, 198, "PayPay ¥10,000 = ¥198 (1.98%)");
assertEq(E.calculateForward(10000, E.buildFeeStructure("paypay_lite_jp", [], null, "JPY")).totalFee, 160, "PayPay Lite ¥10,000 = ¥160 (1.60%)");
assertEq(E.calculateForward(10000, E.buildFeeStructure("card_jcb", [], null, "JPY")).totalFee, 325, "JCB ¥10,000 = ¥325 (3.25%)");
// Search hits in Japanese katakana & English
assert(E.filterPresets("ALL", "ペイペイ").indexOf("paypay_jp") !== -1, "Search ペイペイ -> paypay_jp");
assert(E.filterPresets("ALL", "ヴィザ").indexOf("card_visa") !== -1, "Search ヴィザ -> card_visa");
assert(E.filterPresets("ALL", "ビザ").indexOf("card_visa") !== -1, "Search ビザ -> card_visa");
assert(E.filterPresets("ALL", "マスターカード").indexOf("card_mastercard") !== -1, "Search マスターカード -> card_mastercard");
assert(E.filterPresets("ALL", "アメックス").indexOf("card_amex") !== -1, "Search アメックス -> card_amex");
assert(E.filterPresets("ALL", "jcb").indexOf("card_jcb") !== -1, "Search jcb -> card_jcb");
assert(E.filterPresets("ALL", "銀聯").indexOf("card_unionpay") !== -1, "Search 銀聯 -> card_unionpay");
assert(E.filterPresets("ALL", "スイカ").indexOf("suica_ic_jp") !== -1, "Search スイカ -> suica_ic_jp");
assert(E.filterPresets("ALL", "楽天ペイ").indexOf("rakutenpay_jp") !== -1, "Search 楽天ペイ -> rakutenpay_jp");
assert(E.filterPresets("ALL", "klarna").indexOf("klarna") !== -1, "Search klarna -> klarna");
assert(E.filterPresets("ALL", "afterpay").indexOf("afterpay") !== -1, "Search afterpay -> afterpay");
assert(E.filterPresets("ALL", "tabby").indexOf("tabby_ae") !== -1, "Search tabby -> tabby_ae");
assert(E.filterPresets("ALL", "interac").indexOf("interac_ca") !== -1, "Search interac -> interac_ca");
assert(E.filterPresets("ALL", "sepa").indexOf("sepa_eu") !== -1, "Search sepa -> sepa_eu");

// 19. About & Privacy Pages Full 7-Language Coverage
var PI = globalThis.PAGES_I18N;
assert(Boolean(PI), "PAGES_I18N loaded");
var enPageKeys = Object.keys(PI.DICT.en);
for (var pl = 0; pl < PI.SUPPORTED.length; pl++) {
  var pCode = PI.SUPPORTED[pl];
  var pDict = PI.DICT[pCode];
  assert(Boolean(pDict), "Subpage dict exists: " + pCode);
  for (var pk = 0; pk < enPageKeys.length; pk++) {
    assert(typeof pDict[enPageKeys[pk]] === "string" && pDict[enPageKeys[pk]].length > 0, "Subpage key " + pCode + "." + enPageKeys[pk]);
  }
}
assertEq(PI.detectLang(null), "en", "Subpages default to English");
assertEq(PI.detectLang("ja"), "ja", "Subpages honor ?lang=ja");
assertEq(PI.detectLang("fr"), "fr", "Subpages honor ?lang=fr");

// 20. Major Marketplaces & EC (Mercari, Yahoo, Rakuma, minne, STORES, note, eBay, Etsy, Amazon, Shopify, Poshmark, Depop, Shopee, Coupang, Noon)
var marketIds = [
  "mercari_jp", "yahoo_fleamarket_jp", "yahoo_auctions_jp", "rakuma_jp", "minne_jp",
  "stores_jp", "note_jp", "amazon_jp", "ebay", "etsy", "amazon_global", "shopify_basic",
  "poshmark", "depop_grailed", "shopee_sea", "coupang_kr", "noon_ae"
];
for (var mi = 0; mi < marketIds.length; mi++) {
  var mid = marketIds[mi];
  var mp = E.PRESETS[mid];
  assert(Boolean(mp), "Marketplace preset exists: " + mid);
  var mfs = E.buildFeeStructure(mid, [], null, mp.nativeCurrency);
  var mRes = E.calculateForward(10000, mfs);
  assert(!mRes.error && mRes.totalFee > 0 && mRes.netPayout < 10000, "Valid calc for " + mid);
}
// Exact Mercari & Yahoo!フリマ & eBay math checks
assertEq(E.calculateForward(10000, E.buildFeeStructure("mercari_jp", [], null, "JPY")).totalFee, 1000, "Mercari ¥10,000 = ¥1,000 (10%)");
assertEq(E.calculateForward(10000, E.buildFeeStructure("yahoo_fleamarket_jp", [], null, "JPY")).totalFee, 500, "Yahoo!フリマ ¥10,000 = ¥500 (5%)");
assertEq(E.calculateForward(100, E.buildFeeStructure("ebay", [], null, "USD")).totalFee, 14, "eBay $100 = $14.00 (13.6% + $0.40)");
// Search hits
assert(E.filterPresets("ALL", "メルカリ").indexOf("mercari_jp") !== -1, "Search メルカリ -> mercari_jp");
assert(E.filterPresets("ALL", "ヤフオク").indexOf("yahoo_auctions_jp") !== -1, "Search ヤフオク -> yahoo_auctions_jp");
assert(E.filterPresets("ALL", "ラクマ").indexOf("rakuma_jp") !== -1, "Search ラクマ -> rakuma_jp");
assert(E.filterPresets("ALL", "ebay").indexOf("ebay") !== -1, "Search ebay -> ebay");
assert(E.filterPresets("ALL", "イーベイ").indexOf("ebay") !== -1, "Search イーベイ -> ebay");
assert(E.filterPresets("ALL", "etsy").indexOf("etsy") !== -1, "Search etsy -> etsy");
assert(E.filterPresets("ALL", "アマゾン").indexOf("amazon_jp") !== -1, "Search アマゾン -> amazon_jp");
assert(E.filterPresets("ALL", "ショッピファイ").indexOf("shopify_basic") !== -1, "Search ショッピファイ -> shopify_basic");
assert(E.filterPresets("ALL", "쿠팡").indexOf("coupang_kr") !== -1, "Search 쿠팡 -> coupang_kr");
assert(E.filterPresets("ALL", "shopee").indexOf("shopee_sea") !== -1, "Search shopee -> shopee_sea");
assert(E.filterPresets("ALL", "noon").indexOf("noon_ae") !== -1, "Search noon -> noon_ae");

// 21. Full 10-Language Coverage (EN, JA, DE, KO, ES, IT, FR, PT, TH, AR) & Zero Mixed-Language Leak
assertEq(I18N.SUPPORTED.length, 10, "APP_I18N supports all 10 languages");
assertEq(PI.SUPPORTED.length, 10, "PAGES_I18N supports all 10 languages");
assertEq(I18N.detectLang("pt"), "pt", "Detect explicit pt");
assertEq(I18N.detectLang("th"), "th", "Detect explicit th");
assertEq(I18N.detectLang("ar"), "ar", "Detect explicit ar");

for (var l10 = 0; l10 < I18N.SUPPORTED.length; l10++) {
  var lc10 = I18N.SUPPORTED[l10];
  assert(Boolean(I18N.DICT[lc10] && I18N.DICT[lc10].title && I18N.DICT[lc10].taxTitle), "UI dict complete: " + lc10);
  assert(Boolean(I18N.getToken(lc10, "docTitle") && I18N.getToken(lc10, "formulaBody")), "Tokens complete: " + lc10);
  // Check Mercari, eBay, PayPay & Visa localize cleanly
  var locMerc = I18N.localizePreset(E.PRESETS.mercari_jp, lc10, "10%");
  var locEbay = I18N.localizePreset(E.PRESETS.ebay, lc10, "13.6% + $0.40");
  assert(Boolean(locMerc.shortName && locMerc.platformLabel && locMerc.note), "Mercari localized in " + lc10);
  assert(Boolean(locEbay.shortName && locEbay.platformLabel && locEbay.note), "eBay localized in " + lc10);
  // Check all 16 countries have localized names & insurance summaries
  for (var c16 = 0; c16 < TAX.COUNTRY_ORDER.length; c16++) {
    var cc16 = TAX.COUNTRY_ORDER[c16];
    var co16 = TAX.COUNTRIES[cc16];
    assert(Boolean(co16.name[lc10]), cc16 + " country name in " + lc10);
    var ins10 = I18N.localizeInsuranceSummary(co16, lc10);
    assert(ins10.length >= 2 && ins10[0].name.length > 0, cc16 + " insurance localized in " + lc10);
    var rNote10 = I18N.localizeRegionNote(co16.regions[0], co16, lc10);
    assert(typeof rNote10 === "string" && rNote10.length > 5, cc16 + " region note localized in " + lc10);
  }
}
// Verify zero JP leak in EN for Mercari & Japan regions, and JA output for US/Dubai
assert(!/[ぁ-んァ-ン一-龥]/.test(I18N.localizePreset(E.PRESETS.mercari_jp, "en", "10%").platformLabel), "No JP chars in EN Mercari label");
assert(!/[ぁ-んァ-ン一-龥]/.test(I18N.localizeRegionLabel(TAX.COUNTRIES.JP.regions[0], "JP", "en")), "No JP chars in EN Tokyo label");
assert(/[ぁ-んァ-ン一-龥]/.test(I18N.localizeRegionNote(TAX.COUNTRIES.AE.regions[0], TAX.COUNTRIES.AE, "ja")), "JA Dubai note in Japanese");
assert(/[ก-ฮ]/.test(I18N.localizeRegionNote(TAX.COUNTRIES.TH.regions[0], TAX.COUNTRIES.TH, "th")), "TH Thailand note in Thai");
assert(/[\u0600-\u06FF]/.test(I18N.localizeRegionNote(TAX.COUNTRIES.AE.regions[0], TAX.COUNTRIES.AE, "ar")), "AR Dubai note in Arabic");

// 22. Plug-and-Play Display Ad Engine (A-Ads / Adsterra / AdSense / Safe Hide)
var AD = globalThis.AD_ENGINE;
assert(Boolean(AD), "AD_ENGINE loaded");
assertEq(AD.buildAdConfig({ AD_PROVIDER: "", AD_UNIT_MID: "" }).active, false, "Ads stay hidden when unconfigured");
assertEq(AD.buildAdConfig({ AD_PROVIDER: "a-ads", AD_UNIT_MID: "2345678" }).active, true, "A-Ads active when unit ID set");
assertEq(AD.getAAdsIframeSrc("2345678", false), "https://ad.a-ads.com/2345678?size=728x90", "A-Ads desktop 728x90 iframe URL");
assertEq(AD.getAAdsIframeSrc("2345678", true), "https://ad.a-ads.com/2345678?size=320x100", "A-Ads mobile 320x100 iframe URL");
for (var al = 0; al < I18N.SUPPORTED.length; al++) {
  assert(Boolean(AD.getAdLabel(I18N.SUPPORTED[al])), "Ad disclosure label exists for " + I18N.SUPPORTED[al]);
}

print("TESTS COMPLETE: passed=" + passed + " failed=" + failed);
if (failed > 0) {
  throw new Error(failed + " tests failed");
}
