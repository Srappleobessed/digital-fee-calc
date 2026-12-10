// Complete 2026 administrative divisions (prefectures, states, provinces, cantons, regions)
// across all 16 supported countries. Hydrates window.TAX_DATA.COUNTRIES[*].regions.
(function (root) {
  "use strict";
  var TAX = root.TAX_DATA;
  if (!TAX || !TAX.COUNTRIES) return;
  var C = TAX.COUNTRIES;

  // Helper to build JP 47 Prefectures (2026 inhabitant tax + representative municipal NHI rates)
  // Tuple: [id, jpName, enName, resRate, fixedLevy, nhiRate, note]
  var JP_PREFS = [
    ["jp_tokyo", "東京都（23区）", "Tokyo", 0.10, 5000, 0.109, "住民税10%＋均等割¥5,000 / 23区国保 目安約10.9%"],
    ["jp_yokohama", "神奈川県（横浜）", "Kanagawa (Yokohama)", 0.10025, 5300, 0.118, "神奈川県超過課税10.025%＋水源保全¥300 / 横浜国保 目安約11.8%"],
    ["jp_osaka", "大阪府（大阪）", "Osaka", 0.10, 5300, 0.124, "住民税10%＋森林環境税¥300 / 大阪市国保 目安約12.4%"],
    ["jp_nagoya", "愛知県（名古屋）", "Aichi (Nagoya)", 0.097, 5500, 0.114, "名古屋市民税5%減税（9.7%相当）＋あいち森と緑¥500 / 国保約11.4%"],
    ["jp_hokkaido", "北海道（札幌）", "Hokkaido (Sapporo)", 0.10, 5000, 0.122, "住民税10%＋均等割¥5,000 / 札幌国保 目安約12.2%"],
    ["jp_fukuoka", "福岡県（福岡）", "Fukuoka", 0.10, 5500, 0.119, "住民税10%＋森林環境税¥500 / 福岡市国保 目安約11.9%"],
    ["jp_okinawa", "沖縄県（那覇）", "Okinawa (Naha)", 0.10, 5000, 0.121, "住民税10%＋均等割¥5,000 / 那覇国保 目安約12.1%"],
    ["jp_kyoto", "京都府（京都）", "Kyoto", 0.10, 5600, 0.117, "住民税10%＋豊かな森を育てる府民税¥600 / 京都国保 約11.7%"],
    ["jp_hyogo", "兵庫県（神戸）", "Hyogo (Kobe)", 0.10, 5800, 0.120, "住民税10%＋県民緑税¥800 / 神戸国保 約12.0%"],
    ["jp_saitama", "埼玉県（さいたま）", "Saitama", 0.10, 5000, 0.108, "住民税10%＋均等割¥5,000 / さいたま国保 約10.8%"],
    ["jp_chiba", "千葉県（千葉）", "Chiba", 0.10, 5000, 0.110, "住民税10%＋均等割¥5,000 / 千葉市国保 約11.0%"],
    ["jp_aomori", "青森県", "Aomori", 0.10, 5000, 0.116, "住民税10%＋均等割¥5,000 / 青森国保 目安約11.6%"],
    ["jp_iwate", "岩手県", "Iwate", 0.10, 6000, 0.108, "住民税10%＋いわての森林づくり県民税¥1,000 / 国保約10.8%"],
    ["jp_miyagi", "宮城県（仙台）", "Miyagi (Sendai)", 0.10, 6200, 0.115, "住民税10%＋みやぎ環境税¥1,200 / 仙台国保 約11.5%"],
    ["jp_akita", "秋田県", "Akita", 0.10, 5800, 0.114, "住民税10%＋秋田県水と緑の森づくり税¥800 / 国保約11.4%"],
    ["jp_yamagata", "山形県", "Yamagata", 0.10, 6000, 0.109, "住民税10%＋やまがた緑環境税¥1,000 / 国保約10.9%"],
    ["jp_fukushima", "福島県", "Fukushima", 0.10, 6000, 0.112, "住民税10%＋福島県森林環境税¥1,000 / 国保約11.2%"],
    ["jp_ibaraki", "茨城県", "Ibaraki", 0.10, 6000, 0.111, "住民税10%＋森林湖沼環境税¥1,000 / 国保約11.1%"],
    ["jp_tochigi", "栃木県", "Tochigi", 0.10, 5700, 0.107, "住民税10%＋とちぎの元気な森づくり県民税¥700 / 国保約10.7%"],
    ["jp_gunma", "群馬県", "Gunma", 0.10, 5700, 0.109, "住民税10%＋ぐんま緑の県民税¥700 / 国保約10.9%"],
    ["jp_niigata", "新潟県", "Niigata", 0.10, 5000, 0.106, "住民税10%＋均等割¥5,000 / 新潟国保 約10.6%"],
    ["jp_toyama", "富山県", "Toyama", 0.10, 5500, 0.099, "住民税10%＋水と緑の森づくり税¥500 / 富山国保 約9.9%"],
    ["jp_ishikawa", "石川県（金沢）", "Ishikawa (Kanazawa)", 0.10, 5500, 0.102, "住民税10%＋いしかわ森林環境税¥500 / 金沢国保 約10.2%"],
    ["jp_fukui", "福井県", "Fukui", 0.10, 5000, 0.101, "住民税10%＋均等割¥5,000 / 福井国保 約10.1%"],
    ["jp_yamanashi", "山梨県", "Yamanashi", 0.10, 5500, 0.106, "住民税10%＋森林環境税¥500 / 山梨国保 約10.6%"],
    ["jp_nagano", "長野県", "Nagano", 0.10, 5500, 0.098, "住民税10%＋長野県森林づくり県民税¥500 / 長野国保 約9.8%"],
    ["jp_gifu", "岐阜県", "Gifu", 0.10, 6000, 0.107, "住民税10%＋清流の国ぎふ森林・環境税¥1,000 / 国保約10.7%"],
    ["jp_shizuoka", "静岡県", "Shizuoka", 0.10, 5400, 0.108, "住民税10%＋ふじのくに森づくり県民税¥400 / 国保約10.8%"],
    ["jp_mie", "三重県", "Mie", 0.10, 6000, 0.109, "住民税10%＋みえ森と緑の県民税¥1,000 / 国保約10.9%"],
    ["jp_shiga", "滋賀県", "Shiga", 0.10, 5800, 0.105, "住民税10%＋琵琶湖森林づくり県民税¥800 / 国保約10.5%"],
    ["jp_nara", "奈良県", "Nara", 0.10, 5500, 0.115, "住民税10%＋森林環境税¥500 / 奈良国保 約11.5%"],
    ["jp_wakayama", "和歌山県", "Wakayama", 0.10, 5500, 0.117, "住民税10%＋紀の国森づくり税¥500 / 国保約11.7%"],
    ["jp_tottori", "鳥取県", "Tottori", 0.10, 5500, 0.112, "住民税10%＋森林環境保全税¥500 / 国保約11.2%"],
    ["jp_shimane", "島根県", "Shimane", 0.10, 5500, 0.110, "住民税10%＋水と緑の森づくり税¥500 / 国保約11.0%"],
    ["jp_okayama", "岡山県", "Okayama", 0.10, 5500, 0.114, "住民税10%＋おかやま森づくり県民税¥500 / 国保約11.4%"],
    ["jp_hiroshima", "広島県（広島）", "Hiroshima", 0.10, 5500, 0.115, "住民税10%＋ひろしまの森づくり県民税¥500 / 国保約11.5%"],
    ["jp_yamaguchi", "山口県", "Yamaguchi", 0.10, 5500, 0.116, "住民税10%＋やまぐち森林づくり県民税¥500 / 国保約11.6%"],
    ["jp_tokushima", "徳島県", "Tokushima", 0.10, 5000, 0.118, "住民税10%＋均等割¥5,000 / 徳島国保 約11.8%"],
    ["jp_kagawa", "香川県（高松）", "Kagawa (Takamatsu)", 0.10, 5000, 0.115, "住民税10%＋均等割¥5,000 / 高松国保 約11.5%"],
    ["jp_ehime", "愛媛県（松山）", "Ehime (Matsuyama)", 0.10, 5700, 0.116, "住民税10%＋森林環境税¥700 / 松山国保 約11.6%"],
    ["jp_kochi", "高知県", "Kochi", 0.10, 5500, 0.119, "住民税10%＋森林環境税¥500 / 高知国保 約11.9%"],
    ["jp_saga", "佐賀県", "Saga", 0.10, 5500, 0.114, "住民税10%＋佐賀県森林環境税¥500 / 国保約11.4%"],
    ["jp_nagasaki", "長崎県", "Nagasaki", 0.10, 5500, 0.117, "住民税10%＋ながさき森林環境税¥500 / 国保約11.7%"],
    ["jp_kumamoto", "熊本県", "Kumamoto", 0.10, 5500, 0.115, "住民税10%＋水とみどりの森づくり税¥500 / 国保約11.5%"],
    ["jp_oita", "大分県", "Oita", 0.10, 5500, 0.116, "住民税10%＋大分県森林環境税¥500 / 国保約11.6%"],
    ["jp_miyazaki", "宮崎県", "Miyazaki", 0.10, 5500, 0.115, "住民税10%＋森林環境税¥500 / 国保約11.5%"],
    ["jp_kagoshima", "鹿児島県", "Kagoshima", 0.10, 5500, 0.118, "住民税10%＋森林環境税¥500 / 国保約11.8%"]
  ];

  C.JP.regions = JP_PREFS.map(function (p) {
    return {
      id: p[0],
      label: p[2] + " / " + p[1],
      type: "jp_local",
      resRate: p[3],
      fixed: p[4],
      nhiRate: p[5],
      note: p[6]
    };
  });

  // KR: All 17 Metropolitan Cities & Provinces (대한민국 17개 광역자치단체 전체)
  var KR_REGIONS = [
    ["kr_seoul", "Seoul / 서울특별시", "서울특별시 — 지방소득세는 종합소득세의 10% (전국 동일) + 국민연금·건강보험"],
    ["kr_busan", "Busan / 부산광역시", "부산광역시 — 지방소득세 10% (종합소득세의 10%)"],
    ["kr_gyeonggi", "Gyeonggi / 경기도", "경기도 — 지방소득세 10% (수원·성남·용인 등)"],
    ["kr_incheon", "Incheon / 인천광역시", "인천광역시 — 지방소득세 10%"],
    ["kr_daegu", "Daegu / 대구광역시", "대구광역시 — 지방소득세 10%"],
    ["kr_daejeon", "Daejeon / 대전광역시", "대전광역시 — 지방소득세 10%"],
    ["kr_gwangju", "Gwangju / 광주광역시", "광주광역시 — 지방소득세 10%"],
    ["kr_ulsan", "Ulsan / 울산광역시", "울산광역시 — 지방소득세 10%"],
    ["kr_sejong", "Sejong / 세종특별자치시", "세종특별자치시 — 지방소득세 10%"],
    ["kr_gangwon", "Gangwon / 강원특별자치도", "강원특별자치도 — 지방소득세 10%"],
    ["kr_chungbuk", "Chungbuk / 충청북도", "충청북도 — 지방소득세 10%"],
    ["kr_chungnam", "Chungnam / 충청남도", "충청남도 — 지방소득세 10%"],
    ["kr_jeonbuk", "Jeonbuk / 전북특별자치도", "전북특별자치도 — 지방소득세 10%"],
    ["kr_jeonnam", "Jeonnam / 전라남도", "전라남도 — 지방소득세 10%"],
    ["kr_gyeongbuk", "Gyeongbuk / 경상북도", "경상북도 — 지방소득세 10%"],
    ["kr_gyeongnam", "Gyeongnam / 경상남도", "경상남도 — 지방소득세 10%"],
    ["kr_jeju", "Jeju / 제주특별자치도", "제주특별자치도 — 지방소득세 10%"]
  ];

  C.KR.regions = KR_REGIONS.map(function (r) {
    return {
      id: r[0],
      label: r[1],
      type: "pct_of_national",
      rate: 0.10,
      note: r[2]
    };
  });

  // US: All 50 States + Washington D.C. + NYC (52 jurisdictions, 2026 rates)
  // Keep exact progressive schedules for CA & NYC, plus exact 2026 flat / representative effective rates for all states
  var existingUS = {};
  for (var ui = 0; ui < C.US.regions.length; ui++) existingUS[C.US.regions[ui].id] = C.US.regions[ui];

  var US_EXTRA = [
    ["us_fl", "Florida (0% state tax)", 0.0, "No state personal income tax"],
    ["us_wa", "Washington (0% wage tax)", 0.0, "No state tax on wages/self-employment (high capital gains taxed separately)"],
    ["us_nv", "Nevada (0% state tax)", 0.0, "No state personal income tax"],
    ["us_ny", "New York State (ex-NYC, ~5.85%)", 0.0585, "NY State progressive 4%–10.9% (no NYC city tax)"],
    ["us_al", "Alabama (2%–5%)", 0.048, "AL graduated 2%–5% (top bracket starts at $3,000)"],
    ["us_ak", "Alaska (0% state tax)", 0.0, "No state personal income tax"],
    ["us_az", "Arizona (2.5% flat)", 0.025, "AZ flat 2.5% state income tax"],
    ["us_ar", "Arkansas (2%–3.9%)", 0.036, "AR graduated up to 3.9% (2026)"],
    ["us_co", "Colorado (4.4% flat)", 0.044, "CO flat 4.4% state income tax"],
    ["us_ct", "Connecticut (2%–6.99%)", 0.055, "CT graduated 2%–6.99%"],
    ["us_de", "Delaware (2.2%–6.6%)", 0.056, "DE graduated 2.2%–6.6% (no sales tax)"],
    ["us_dc", "Washington, D.C. (4%–10.75%)", 0.075, "DC graduated 4%–10.75%"],
    ["us_ga", "Georgia (5.19% flat)", 0.0519, "GA 2026 flat 5.19% state income tax"],
    ["us_hi", "Hawaii (1.4%–11%)", 0.076, "HI graduated 1.4%–11%"],
    ["us_id", "Idaho (5.3% flat)", 0.053, "ID flat 5.3% state income tax"],
    ["us_il", "Illinois (4.95% flat)", 0.0495, "IL flat 4.95% state income tax"],
    ["us_in", "Indiana (2.95% flat + ~1.5% county)", 0.0445, "IN 2026 flat 2.95% state + ~1.5% county avg"],
    ["us_ia", "Iowa (3.8% flat)", 0.038, "IA flat 3.8% state income tax"],
    ["us_ks", "Kansas (5.2%–5.58%)", 0.054, "KS two-bracket 5.2% / 5.58%"],
    ["us_ky", "Kentucky (3.5% flat)", 0.035, "KY 2026 flat 3.5% state income tax"],
    ["us_la", "Louisiana (3.0% flat)", 0.030, "LA flat 3.0% state income tax"],
    ["us_me", "Maine (5.8%–7.15%)", 0.065, "ME graduated 5.8%–7.15%"],
    ["us_md", "Maryland (2%–5.75% + ~3.1% local)", 0.082, "MD state + county/Baltimore piggyback tax (~3.1% avg)"],
    ["us_ma", "Massachusetts (5% flat; +4% >$1M)", 0.050, "MA 5.0% flat (+4% millionaire surtax above ~$1.08M)"],
    ["us_mi", "Michigan (4.25% flat)", 0.0425, "MI flat 4.25% state income tax"],
    ["us_mn", "Minnesota (5.35%–9.85%)", 0.072, "MN graduated 5.35%–9.85%"],
    ["us_ms", "Mississippi (4.0% flat)", 0.040, "MS 2026 flat 4.0% above $10,000"],
    ["us_mo", "Missouri (2%–4.7%)", 0.045, "MO graduated up to 4.7%"],
    ["us_mt", "Montana (4.7%–5.9%)", 0.054, "MT two-bracket 4.7% / 5.9%"],
    ["us_ne", "Nebraska (2.46%–4.55%)", 0.042, "NE 2026 graduated up to 4.55%"],
    ["us_nh", "New Hampshire (0% state tax)", 0.0, "No state personal income tax (I&D tax fully repealed)"],
    ["us_nj", "New Jersey (1.4%–10.75%)", 0.058, "NJ graduated 1.4%–10.75%"],
    ["us_nm", "New Mexico (1.5%–5.9%)", 0.047, "NM graduated 1.5%–5.9%"],
    ["us_nc", "North Carolina (3.99% flat)", 0.0399, "NC 2026 flat 3.99% state income tax"],
    ["us_nd", "North Dakota (0%–2.5%)", 0.019, "ND low graduated 0% / 1.95% / 2.5%"],
    ["us_oh", "Ohio (2.75% flat + ~2% muni)", 0.045, "OH 2026 flat 2.75% above $26,050 + local municipal avg"],
    ["us_ok", "Oklahoma (0.25%–4.75%)", 0.045, "OK graduated up to 4.75%"],
    ["us_or", "Oregon (4.75%–9.9%)", 0.084, "OR graduated 4.75%–9.9% (no sales tax)"],
    ["us_pa", "Pennsylvania (3.07% flat + ~1% local)", 0.0407, "PA flat 3.07% + ~1% earned income tax (Philadelphia 3.75%)"],
    ["us_ri", "Rhode Island (3.75%–5.99%)", 0.048, "RI graduated 3.75%–5.99%"],
    ["us_sc", "South Carolina (0%–6.0%)", 0.052, "SC graduated up to 6.0%"],
    ["us_sd", "South Dakota (0% state tax)", 0.0, "No state personal income tax"],
    ["us_tn", "Tennessee (0% state tax)", 0.0, "No state personal income tax"],
    ["us_ut", "Utah (4.5% flat)", 0.045, "UT flat 4.5% state income tax"],
    ["us_vt", "Vermont (3.35%–8.75%)", 0.062, "VT graduated 3.35%–8.75%"],
    ["us_va", "Virginia (2%–5.75%)", 0.053, "VA graduated 2%–5.75%"],
    ["us_wv", "West Virginia (2.22%–4.82%)", 0.044, "WV graduated up to 4.82%"],
    ["us_wi", "Wisconsin (3.5%–7.65%)", 0.054, "WI graduated 3.5%–7.65%"],
    ["us_wy", "Wyoming (0% state tax)", 0.0, "No state personal income tax"]
  ];

  var usList = [];
  if (existingUS.us_tx) usList.push(existingUS.us_tx);
  if (existingUS.us_ca) usList.push(existingUS.us_ca);
  if (existingUS.us_nyc) usList.push(existingUS.us_nyc);
  for (var ux = 0; ux < US_EXTRA.length; ux++) {
    var st = US_EXTRA[ux];
    usList.push({ id: st[0], label: st[1], type: "flat", rate: st[2], note: st[3] });
  }
  C.US.regions = usList;

  // DE: All 16 Bundesländer (+ church tax variants for Berlin & Bayern)
  var DE_STATES = [
    ["de_berlin_none", "Berlin (No Church Tax / Freiberufler)", 0.0, 0.0, "Berlin — 0% Kirchensteuer (non-member), Freiberufler exempt from Gewerbesteuer"],
    ["de_munich_church", "Bayern / Munich (8% Church Tax)", 0.08, 0.0, "Bavaria — 8% Kirchensteuer (if church member); Hebesatz Munich 490% for Gewerbe"],
    ["de_berlin_church", "Berlin (9% Church Tax)", 0.09, 0.0, "Berlin — 9% Kirchensteuer (if church member)"],
    ["de_bw", "Baden-Württemberg / Stuttgart (8% Church opt.)", 0.0, 0.0, "Baden-Württemberg — 8% Kirchensteuer if member; 0% if non-member"],
    ["de_by", "Bayern / Munich (No Church Tax)", 0.0, 0.0, "Bayern — 0% Kirchensteuer (non-member); 8% if member"],
    ["de_hh", "Hamburg (No Church / 9% opt.)", 0.0, 0.0, "Hamburg — Freiberufler 0% Gewerbesteuer; 9% Kirchensteuer if member"],
    ["de_nrw", "Nordrhein-Westfalen / Köln & Düsseldorf", 0.0, 0.0, "NRW — 9% Kirchensteuer if member; Hebesatz Köln 475% for Gewerbe"],
    ["de_he", "Hessen / Frankfurt am Main", 0.0, 0.0, "Hessen — 9% Kirchensteuer if member; Hebesatz Frankfurt 460% for Gewerbe"],
    ["de_sn", "Sachsen / Leipzig & Dresden", 0.0, 0.0, "Sachsen — 9% Kirchensteuer if member"],
    ["de_ni", "Niedersachsen / Hannover", 0.0, 0.0, "Niedersachsen — 9% Kirchensteuer if member"],
    ["de_hb", "Bremen", 0.0, 0.0, "Bremen — 9% Kirchensteuer if member"],
    ["de_sh", "Schleswig-Holstein / Kiel", 0.0, 0.0, "Schleswig-Holstein — 9% Kirchensteuer if member"],
    ["de_bb", "Brandenburg / Potsdam", 0.0, 0.0, "Brandenburg — 9% Kirchensteuer if member"],
    ["de_rp", "Rheinland-Pfalz / Mainz", 0.0, 0.0, "Rheinland-Pfalz — 9% Kirchensteuer if member"],
    ["de_sl", "Saarland / Saarbrücken", 0.0, 0.0, "Saarland — 9% Kirchensteuer if member"],
    ["de_st", "Sachsen-Anhalt / Magdeburg", 0.0, 0.0, "Sachsen-Anhalt — 9% Kirchensteuer if member"],
    ["de_th", "Thüringen / Erfurt", 0.0, 0.0, "Thüringen — 9% Kirchensteuer if member"],
    ["de_mv", "Mecklenburg-Vorpommern / Schwerin", 0.0, 0.0, "Mecklenburg-Vorpommern — 9% Kirchensteuer if member"]
  ];

  C.DE.regions = DE_STATES.map(function (s) {
    return {
      id: s[0],
      label: s[1],
      type: "de_local",
      churchRate: s[2],
      gewerbeHebesatz: s[3],
      note: s[4]
    };
  });

  // ES: All 17 Comunidades Autónomas + Ceuta & Melilla (19 total)
  var ES_REGIONS = [
    ["es_madrid", "Comunidad de Madrid (Lower regional IRPF)", 0.0, 0.96, "Madrid — lower tramo autonómico (~8.5%–20.5%), saving ~4% on IRPF vs national baseline"],
    ["es_cataluna", "Cataluña / Barcelona (Higher regional IRPF)", 0.025, 1.0, "Cataluña — higher tramo autonómico (~10.5%–25.5%), ~2.5% above national baseline"],
    ["es_andalucia", "Andalucía / Sevilla & Málaga", 0.0, 0.975, "Andalucía — reduced regional IRPF brackets (max ~22.5%)"],
    ["es_valencia", "Comunidad Valenciana / Valencia", 0.028, 1.0, "Comunidad Valenciana — higher upper regional brackets (up to 29.5% top regional)"],
    ["es_galicia", "Galicia / A Coruña & Vigo", 0.0, 0.985, "Galicia — moderate tramo autonómico (9%–22.5%)"],
    ["es_pais_vasco", "País Vasco / Bilbao & San Sebastián (Foral)", 0.005, 1.0, "Hacienda Foral (Bizkaia/Gipuzkoa/Álava) — autonomous Basque IRPF scale"],
    ["es_navarra", "Comunidad Foral de Navarra / Pamplona", 0.018, 1.0, "Hacienda Foral de Navarra — own progressive IRPF scale (up to 52% combined)"],
    ["es_cyl", "Castilla y León / Valladolid", 0.0, 0.98, "Castilla y León — lower starting regional rate (9%–21.5%)"],
    ["es_clm", "Castilla-La Mancha / Toledo", 0.0, 1.0, "Castilla-La Mancha — close to general state IRPF scale"],
    ["es_canarias", "Islas Canarias / Tenerife & Gran Canaria", 0.004, 1.0, "Canarias — regional IRPF (~9%–26%); IGIC 7% instead of 21% IVA"],
    ["es_murcia", "Región de Murcia", 0.0, 0.99, "Murcia — moderate regional IRPF (9.5%–22.5%)"],
    ["es_aragon", "Aragón / Zaragoza", 0.012, 1.0, "Aragón — slightly higher mid/top regional brackets (up to 25.5%)"],
    ["es_extremadura", "Extremadura / Mérida & Badajoz", 0.008, 1.0, "Extremadura — low entry 8%, higher top 25% regional"],
    ["es_baleares", "Islas Baleares / Palma de Mallorca", 0.002, 1.0, "Baleares — 9%–24.75% regional IRPF"],
    ["es_asturias", "Principado de Asturias / Oviedo", 0.015, 1.0, "Asturias — higher regional IRPF (10%–25.5%)"],
    ["es_cantabria", "Cantabria / Santander", 0.004, 1.0, "Cantabria — regional IRPF (8.5%–24.5%)"],
    ["es_rioja", "La Rioja / Logroño", 0.008, 1.0, "La Rioja — regional IRPF (8%–27%)"],
    ["es_ceuta", "Ceuta (-60% IRPF deduction)", 0.0, 0.40, "Ciudad Autónoma de Ceuta — 60% statutory IRPF deduction for residents"],
    ["es_melilla", "Melilla (-60% IRPF deduction)", 0.0, 0.40, "Ciudad Autónoma de Melilla — 60% statutory IRPF deduction for residents"]
  ];

  C.ES.regions = ES_REGIONS.map(function (r) {
    return {
      id: r[0],
      label: r[1],
      type: "flat",
      rate: r[2],
      nationalMult: r[3] !== 1.0 ? r[3] : undefined,
      note: r[4]
    };
  });

  // IT: All 20 Regioni (2026 Addizionale Regionale + Addizionale Comunale capoluogo)
  var IT_REGIONS = [
    ["it_milano", "Lombardia (Milano) ~2.53%", 0.0253, "Addizionale regionale Lombardia (~1.73%) + comunale Milano (0.8%)"],
    ["it_roma", "Lazio (Roma) ~4.23%", 0.0423, "Addizionale regionale Lazio (~3.33% mid/high) + comunale Roma (0.9%)"],
    ["it_campania", "Campania (Napoli) ~3.93%", 0.0393, "Addizionale regionale Campania (~3.03%) + comunale Napoli (0.9%)"],
    ["it_sicilia", "Sicilia (Palermo) ~2.53%", 0.0253, "Addizionale regionale Sicilia (~1.73%) + comunale Palermo (0.8%)"],
    ["it_veneto", "Veneto (Venezia) ~2.03%", 0.0203, "Addizionale regionale Veneto (1.23%) + comunale Venezia (0.8%)"],
    ["it_emilia", "Emilia-Romagna (Bologna) ~3.13%", 0.0313, "Addizionale regionale Emilia-Romagna (~2.33%) + comunale Bologna (0.8%)"],
    ["it_piemonte", "Piemonte (Torino) ~3.55%", 0.0355, "Addizionale regionale Piemonte (~2.75%) + comunale Torino (0.8%)"],
    ["it_puglia", "Puglia (Bari) ~2.53%", 0.0253, "Addizionale regionale Puglia (~1.73%) + comunale Bari (0.8%)"],
    ["it_toscana", "Toscana (Firenze) ~2.48%", 0.0248, "Addizionale regionale Toscana (~1.68%) + comunale Firenze (0.8%)"],
    ["it_calabria", "Calabria (Catanzaro) ~2.53%", 0.0253, "Addizionale regionale Calabria (1.73%) + comunale (0.8%)"],
    ["it_sardegna", "Sardegna (Cagliari) ~2.03%", 0.0203, "Addizionale regionale Sardegna (1.23%) + comunale Cagliari (0.8%)"],
    ["it_liguria", "Liguria (Genova) ~3.13%", 0.0313, "Addizionale regionale Liguria (~2.33%) + comunale Genova (0.8%)"],
    ["it_marche", "Marche (Ancona) ~2.53%", 0.0253, "Addizionale regionale Marche (~1.73%) + comunale Ancona (0.8%)"],
    ["it_abruzzo", "Abruzzo (L'Aquila) ~2.53%", 0.0253, "Addizionale regionale Abruzzo (~1.73%) + comunale (0.8%)"],
    ["it_fvg", "Friuli-Venezia Giulia (Trieste) ~1.83%", 0.0183, "Addizionale regionale FVG (1.23%) + comunale Trieste (~0.6%)"],
    ["it_trentino", "Trentino-Alto Adige (Trento/Bolzano) ~1.43%", 0.0143, "Lowest addizionale regionale (~1.23% with high exemption) + low municipal"],
    ["it_umbria", "Umbria (Perugia) ~2.83%", 0.0283, "Addizionale regionale Umbria (~2.03%) + comunale Perugia (0.8%)"],
    ["it_basilicata", "Basilicata (Potenza) ~2.03%", 0.0203, "Addizionale regionale Basilicata (1.23%) + comunale (0.8%)"],
    ["it_molise", "Molise (Campobasso) ~3.13%", 0.0313, "Addizionale regionale Molise (~2.33%) + comunale (0.8%)"],
    ["it_vda", "Valle d'Aosta (Aosta) ~1.23%", 0.0123, "Addizionale regionale Valle d'Aosta (1.23%) + minimal comunale"]
  ];

  C.IT.regions = IT_REGIONS.map(function (r) {
    return { id: r[0], label: r[1], type: "flat", rate: r[2], note: r[3] };
  });

  // FR: All 18 Régions (13 Métropole + 5 Outre-mer DROM with -30% / -40% statutory IR abattement!)
  var FR_REGIONS = [
    ["fr_paris", "Île-de-France (Paris) — CFE ~€500/yr", 500, 1.0, "Paris — low municipal CFE base (~€500/yr); national IR scale"],
    ["fr_marseille", "Provence-Alpes-Côte d'Azur (Marseille/Nice) — CFE ~€950/yr", 950, 1.0, "PACA — higher municipal CFE (~€950/yr); national IR scale"],
    ["fr_ara", "Auvergne-Rhône-Alpes (Lyon) — CFE ~€700/yr", 700, 1.0, "Lyon / Grenoble — mid municipal CFE (~€700/yr)"],
    ["fr_naq", "Nouvelle-Aquitaine (Bordeaux) — CFE ~€750/yr", 750, 1.0, "Bordeaux / Biarritz — municipal CFE (~€750/yr)"],
    ["fr_occ", "Occitanie (Toulouse/Montpellier) — CFE ~€800/yr", 800, 1.0, "Toulouse / Montpellier — municipal CFE (~€800/yr)"],
    ["fr_hdf", "Hauts-de-France (Lille) — CFE ~€780/yr", 780, 1.0, "Lille — municipal CFE (~€780/yr)"],
    ["fr_ges", "Grand Est (Strasbourg) — CFE ~€680/yr", 680, 1.0, "Strasbourg / Nancy — municipal CFE (~€680/yr)"],
    ["fr_pdl", "Pays de la Loire (Nantes) — CFE ~€700/yr", 700, 1.0, "Nantes — municipal CFE (~€700/yr)"],
    ["fr_bre", "Bretagne (Rennes) — CFE ~€650/yr", 650, 1.0, "Rennes / Brest — municipal CFE (~€650/yr)"],
    ["fr_nor", "Normandie (Rouen) — CFE ~€720/yr", 720, 1.0, "Rouen / Caen — municipal CFE (~€720/yr)"],
    ["fr_bfc", "Bourgogne-Franche-Comté (Dijon) — CFE ~€640/yr", 640, 1.0, "Dijon — municipal CFE (~€640/yr)"],
    ["fr_cvl", "Centre-Val de Loire (Orléans/Tours) — CFE ~€640/yr", 640, 1.0, "Orléans / Tours — municipal CFE (~€640/yr)"],
    ["fr_cor", "Corse (Ajaccio/Bastia) — CFE ~€550/yr", 550, 1.0, "Corse — reduced TVA & municipal CFE (~€550/yr)"],
    ["fr_gua", "Guadeloupe (Outre-mer -30% IR)", 400, 0.70, "DROM — 30% statutory Income Tax reduction (capped at €2,450/yr)"],
    ["fr_mtq", "Martinique (Outre-mer -30% IR)", 400, 0.70, "DROM — 30% statutory Income Tax reduction (capped at €2,450/yr)"],
    ["fr_reu", "La Réunion (Outre-mer -30% IR)", 400, 0.70, "DROM — 30% statutory Income Tax reduction (capped at €2,450/yr)"],
    ["fr_guy", "Guyane (Outre-mer -40% IR)", 350, 0.60, "DROM — 40% statutory Income Tax reduction (capped at €4,050/yr)"],
    ["fr_may", "Mayotte (Outre-mer -40% IR)", 300, 0.60, "DROM — 40% statutory Income Tax reduction (capped at €4,050/yr)"]
  ];

  C.FR.regions = FR_REGIONS.map(function (r) {
    return {
      id: r[0],
      label: r[1],
      type: "fixed_annual",
      fixed: r[2],
      nationalMult: r[3] !== 1.0 ? r[3] : undefined,
      note: r[4]
    };
  });

  // AE: All 7 Emirates (+ Dubai Free Zone & Mainland)
  C.AE.regions = [
    { id: "ae_dubai_freezone", label: "Dubai — Free Zone (IFZA / DMCC / Meydan)", type: "flat", rate: 0.0, note: "0% personal income tax; 0% corporate tax on qualifying Free Zone income; DHA health insurance mandatory" },
    { id: "ae_dubai_mainland", label: "Dubai — Mainland", type: "flat", rate: 0.0, note: "0% personal income tax; 9% corporate tax only on business profits > AED 375k; DHA health insurance mandatory" },
    { id: "ae_abudhabi", label: "Abu Dhabi (ADGM / Mainland)", type: "flat", rate: 0.0, note: "0% personal income tax; DOH mandatory health insurance" },
    { id: "ae_sharjah", label: "Sharjah (SHAMS / Mainland)", type: "flat", rate: 0.0, note: "0% personal income tax; popular low-cost freelance/creator free zones" },
    { id: "ae_ajman", label: "Ajman (AFZ / Mainland)", type: "flat", rate: 0.0, note: "0% personal income tax; Ajman Free Zone freelance permits" },
    { id: "ae_uaq", label: "Umm Al Quwain (UAQ FTZ)", type: "flat", rate: 0.0, note: "0% personal income tax; UAQ Free Trade Zone" },
    { id: "ae_rak", label: "Ras Al Khaimah (RAKEZ)", type: "flat", rate: 0.0, note: "0% personal income tax; RAKEZ freelance/e-commerce licenses" },
    { id: "ae_fujairah", label: "Fujairah (Creative City)", type: "flat", rate: 0.0, note: "0% personal income tax; Fujairah Creative City media/creator hub" }
  ];

  // SG: All 5 Community Development Council Districts + Non-Resident
  var existingSG = {};
  for (var si = 0; si < C.SG.regions.length; si++) existingSG[C.SG.regions[si].id] = C.SG.regions[si];
  C.SG.regions = [
    { id: "sg_central", label: "Central Singapore (Resident 0%–24%)", type: "flat", rate: 0.0, note: "Uniform IRAS progressive tax across all of Singapore (CBD, Orchard, Marina Bay)" },
    { id: "sg_northeast", label: "North East Singapore (Resident 0%–24%)", type: "flat", rate: 0.0, note: "Uniform IRAS progressive tax (Tampines, Punggol, Serangoon)" },
    { id: "sg_northwest", label: "North West Singapore (Resident 0%–24%)", type: "flat", rate: 0.0, note: "Uniform IRAS progressive tax (Woodlands, Bukit Timah)" },
    { id: "sg_southeast", label: "South East Singapore (Resident 0%–24%)", type: "flat", rate: 0.0, note: "Uniform IRAS progressive tax (Bedok, Marine Parade, Changi)" },
    { id: "sg_southwest", label: "South West Singapore (Resident 0%–24%)", type: "flat", rate: 0.0, note: "Uniform IRAS progressive tax (Jurong, Clementi, Sentosa)" },
    existingSG.sg_nonres || { id: "sg_nonres", label: "Non-Resident (Flat 15%–24%)", type: "override_brackets", brackets: [{ min: 0, max: null, rate: 0.24 }], note: "Non-resident self-employed / director rate (24%)" }
  ];

  // GB: All 4 UK Nations + All 9 English Regions
  var scotlandRegion = null;
  for (var gi = 0; gi < C.GB.regions.length; gi++) {
    if (C.GB.regions[gi].id === "gb_scotland") scotlandRegion = C.GB.regions[gi];
  }
  C.GB.regions = [
    { id: "gb_england", label: "England — London (20% / 40% / 45%)", type: "flat", rate: 0.0, note: "Standard UK Income Tax bands (2026–27) — Greater London" },
    scotlandRegion,
    { id: "gb_wales", label: "Wales (Cardiff — 20% / 40% / 45%)", type: "flat", rate: 0.0, note: "Welsh Rates of Income Tax (aligned with England 20% / 40% / 45% for 2026–27)" },
    { id: "gb_ni", label: "Northern Ireland (Belfast — 20% / 40% / 45%)", type: "flat", rate: 0.0, note: "Standard UK Income Tax bands — Northern Ireland" },
    { id: "gb_se", label: "England — South East (Brighton / Oxford)", type: "flat", rate: 0.0, note: "Standard UK Income Tax bands — South East England" },
    { id: "gb_sw", label: "England — South West (Bristol / Bath)", type: "flat", rate: 0.0, note: "Standard UK Income Tax bands — South West England" },
    { id: "gb_nw", label: "England — North West (Manchester / Liverpool)", type: "flat", rate: 0.0, note: "Standard UK Income Tax bands — North West England" },
    { id: "gb_wm", label: "England — West Midlands (Birmingham)", type: "flat", rate: 0.0, note: "Standard UK Income Tax bands — West Midlands" },
    { id: "gb_em", label: "England — East Midlands (Nottingham)", type: "flat", rate: 0.0, note: "Standard UK Income Tax bands — East Midlands" },
    { id: "gb_ee", label: "England — East of England (Cambridge)", type: "flat", rate: 0.0, note: "Standard UK Income Tax bands — East of England" },
    { id: "gb_yh", label: "England — Yorkshire & Humber (Leeds / York)", type: "flat", rate: 0.0, note: "Standard UK Income Tax bands — Yorkshire & the Humber" },
    { id: "gb_ne", label: "England — North East (Newcastle)", type: "flat", rate: 0.0, note: "Standard UK Income Tax bands — North East England" }
  ];

  // AU: All 6 States + 2 Territories + Working Holiday Maker
  var auWhvRegion = null;
  for (var ai = 0; ai < C.AU.regions.length; ai++) {
    if (C.AU.regions[ai].id === "au_whv") auWhvRegion = C.AU.regions[ai];
  }
  C.AU.regions = [
    { id: "au_resident", label: "New South Wales (Sydney) — Resident", type: "flat", rate: 0.0, note: "NSW — uniform federal ATO income tax + 2% Medicare Levy (no state income tax)" },
    { id: "au_vic", label: "Victoria (Melbourne) — Resident", type: "flat", rate: 0.0, note: "VIC — uniform federal ATO income tax + 2% Medicare Levy" },
    { id: "au_qld", label: "Queensland (Brisbane / Cairns) — Resident", type: "flat", rate: 0.0, note: "QLD — uniform federal ATO income tax + 2% Medicare Levy" },
    { id: "au_wa", label: "Western Australia (Perth) — Resident", type: "flat", rate: 0.0, note: "WA — uniform federal ATO income tax + 2% Medicare Levy" },
    { id: "au_sa", label: "South Australia (Adelaide) — Resident", type: "flat", rate: 0.0, note: "SA — uniform federal ATO income tax + 2% Medicare Levy" },
    { id: "au_tas", label: "Tasmania (Hobart) — Resident", type: "flat", rate: 0.0, note: "TAS — uniform federal ATO income tax + 2% Medicare Levy" },
    { id: "au_act", label: "Australian Capital Territory (Canberra) — Resident", type: "flat", rate: 0.0, note: "ACT — uniform federal ATO income tax + 2% Medicare Levy" },
    { id: "au_nt", label: "Northern Territory (Darwin) — Resident", type: "flat", rate: 0.0, note: "NT — uniform federal ATO income tax + 2% Medicare Levy" },
    auWhvRegion
  ];

  // NZ: All 16 Regions of New Zealand
  var NZ_REGIONS = [
    ["nz_national", "Auckland", "Auckland — uniform NZ IRD rates + 1.75% ACC earners' levy"],
    ["nz_wellington", "Wellington", "Wellington — uniform NZ IRD rates + 1.75% ACC levy"],
    ["nz_canterbury", "Canterbury (Christchurch)", "Canterbury — uniform NZ IRD rates + 1.75% ACC levy"],
    ["nz_waikato", "Waikato (Hamilton)", "Waikato — uniform NZ IRD rates + 1.75% ACC levy"],
    ["nz_bop", "Bay of Plenty (Tauranga)", "Bay of Plenty — uniform NZ IRD rates + 1.75% ACC levy"],
    ["nz_otago", "Otago (Queenstown / Dunedin)", "Otago — uniform NZ IRD rates + 1.75% ACC levy"],
    ["nz_northland", "Northland (Whangārei)", "Northland — uniform NZ IRD rates + 1.75% ACC levy"],
    ["nz_manawatu", "Manawatū-Whanganui", "Manawatū-Whanganui — uniform NZ IRD rates + 1.75% ACC levy"],
    ["nz_hawkesbay", "Hawke's Bay (Napier)", "Hawke's Bay — uniform NZ IRD rates + 1.75% ACC levy"],
    ["nz_taranaki", "Taranaki (New Plymouth)", "Taranaki — uniform NZ IRD rates + 1.75% ACC levy"],
    ["nz_southland", "Southland (Invercargill)", "Southland — uniform NZ IRD rates + 1.75% ACC levy"],
    ["nz_nelson", "Nelson", "Nelson — uniform NZ IRD rates + 1.75% ACC levy"],
    ["nz_tasman", "Tasman", "Tasman — uniform NZ IRD rates + 1.75% ACC levy"],
    ["nz_marlborough", "Marlborough", "Marlborough — uniform NZ IRD rates + 1.75% ACC levy"],
    ["nz_gisborne", "Gisborne", "Gisborne — uniform NZ IRD rates + 1.75% ACC levy"],
    ["nz_westcoast", "West Coast", "West Coast — uniform NZ IRD rates + 1.75% ACC levy"]
  ];

  C.NZ.regions = NZ_REGIONS.map(function (r) {
    return { id: r[0], label: r[1], type: "flat", rate: 0.0, note: r[2] };
  });

  // TH: All 77 Provinces of Thailand (Bangkok + 76 Changwat)
  var TH_PROVINCES = [
    ["th_bangkok", "Bangkok / กรุงเทพมหานคร"],
    ["th_chiangmai", "Chiang Mai / เชียงใหม่"],
    ["th_phuket", "Phuket / ภูเก็ต"],
    ["th_chonburi", "Chonburi (Pattaya) / ชลบุรี"],
    ["th_nonthaburi", "Nonthaburi / นนทบุรี"],
    ["th_pathumthani", "Pathum Thani / ปทุมธานี"],
    ["th_samutprakan", "Samut Prakan / สมุทรปราการ"],
    ["th_suratthani", "Surat Thani (Koh Samui) / สุราษฎร์ธานี"],
    ["th_krabi", "Krabi / กระบี่"],
    ["th_chiangrai", "Chiang Rai / เชียงราย"],
    ["th_rayong", "Rayong / ระยอง"],
    ["th_nakhonratchasima", "Nakhon Ratchasima / นครราชสีมา"],
    ["th_khonkaen", "Khon Kaen / ขอนแก่น"],
    ["th_udonthani", "Udon Thani / อุดรธานี"],
    ["th_songkhla", "Songkhla (Hat Yai) / สงขลา"],
    ["th_ayutthaya", "Phra Nakhon Si Ayutthaya / พระนครศรีอยุธยา"],
    ["th_prachuap", "Prachuap Khiri Khan (Hua Hin) / ประจวบคีรีขันธ์"],
    ["th_amnatcharoen", "Amnat Charoen / อำนาจเจริญ"],
    ["th_angthong", "Ang Thong / อ่างทอง"],
    ["th_buengkan", "Bueng Kan / บึงกาฬ"],
    ["th_buriram", "Buri Ram / บุรีรัมย์"],
    ["th_chachoengsao", "Chachoengsao / ฉะเชิงเทรา"],
    ["th_chainat", "Chai Nat / ชัยนาท"],
    ["th_chaiyaphum", "Chaiyaphum / ชัยภูมิ"],
    ["th_chanthaburi", "Chanthaburi / จันทบุรี"],
    ["th_chumphon", "Chumphon / ชุมพร"],
    ["th_kalasin", "Kalasin / กาฬสินธุ์"],
    ["th_kamphaengphet", "Kamphaeng Phet / กำแพงเพชร"],
    ["th_kanchanaburi", "Kanchanaburi / กาญจนบุรี"],
    ["th_lampang", "Lampang / ลำปาง"],
    ["th_lamphun", "Lamphun / ลำพูน"],
    ["th_loei", "Loei / เลย"],
    ["th_lopburi", "Lop Buri / ลพบุรี"],
    ["th_maehongson", "Mae Hong Son / แม่ฮ่องสอน"],
    ["th_mahasarakham", "Maha Sarakham / มหาสารคาม"],
    ["th_mukdahan", "Mukdahan / มุกดาหาร"],
    ["th_nakhonnayok", "Nakhon Nayok / นครนายก"],
    ["th_nakhonpathom", "Nakhon Pathom / นครปฐม"],
    ["th_nakhonphanom", "Nakhon Phanom / นครพนม"],
    ["th_nakhonsawan", "Nakhon Sawan / นครสวรรค์"],
    ["th_nakhonsithammarat", "Nakhon Si Thammarat / นครศรีธรรมราช"],
    ["th_nan", "Nan / น่าน"],
    ["th_narathiwat", "Narathiwat / นราธิวาส"],
    ["th_nongbualamphu", "Nong Bua Lam Phu / หนองบัวลำภู"],
    ["th_nongkhai", "Nong Khai / หนองคาย"],
    ["th_pattani", "Pattani / ปัตตานี"],
    ["th_phangnga", "Phang Nga / พังงา"],
    ["th_phatthalung", "Phatthalung / พัทลุง"],
    ["th_phayao", "Phayao / พะเยา"],
    ["th_phetchabun", "Phetchabun / เพชรบูรณ์"],
    ["th_phetchaburi", "Phetchaburi / เพชรบุรี"],
    ["th_phichit", "Phichit / พิจิตร"],
    ["th_phitsanulok", "Phitsanulok / พิษณุโลก"],
    ["th_phrae", "Phrae / แพร่"],
    ["th_prachinburi", "Prachin Buri / ปราจีนบุรี"],
    ["th_ranong", "Ranong / ระนอง"],
    ["th_ratchaburi", "Ratchaburi / ราชบุรี"],
    ["th_roiet", "Roi Et / ร้อยเอ็ด"],
    ["th_sakaeo", "Sa Kaeo / สระแก้ว"],
    ["th_sakonnakhon", "Sakon Nakhon / สกลนคร"],
    ["th_samutsakhon", "Samut Sakhon / สมุทรสาคร"],
    ["th_samutsongkhram", "Samut Songkhram / สมุทรสงคราม"],
    ["th_saraburi", "Saraburi / สระบุรี"],
    ["th_satun", "Satun / สตูล"],
    ["th_singburi", "Sing Buri / สิงห์บุรี"],
    ["th_sisaket", "Si Sa Ket / ศรีสะเกษ"],
    ["th_sukhothai", "Sukhothai / สุโขทัย"],
    ["th_suphanburi", "Suphan Buri / สุพรรณบุรี"],
    ["th_surin", "Surin / สุรินทร์"],
    ["th_tak", "Tak / ตาก"],
    ["th_trang", "Trang / ตรัง"],
    ["th_trat", "Trat / ตราด"],
    ["th_ubonratchathani", "Ubon Ratchathani / อุบลราชธานี"],
    ["th_uthaithani", "Uthai Thani / อุทัยธานี"],
    ["th_uttaradit", "Uttaradit / อุตรดิตถ์"],
    ["th_yala", "Yala / ยะลา"],
    ["th_yasothon", "Yasothon / ยโสธร"]
  ];

  C.TH.regions = TH_PROVINCES.map(function (p) {
    return {
      id: p[0],
      label: p[1],
      type: "flat",
      rate: 0.0,
      note: p[1] + " — Uniform Thailand Revenue Department PIT (0%–35%) + Social Security Sec 40"
    };
  });

  // CH: All 26 Swiss Cantons (2026 cantonal + municipal effective tax rate profiles)
  var CH_CANTONS = [
    ["ch_zug", "Zug / ZG (~11.8% cantonal+muni)", 0.118, "Lowest-tax Swiss canton — cantonal + municipal ~11.8%"],
    ["ch_zurich", "Zürich / ZH (~17.5% cantonal+muni)", 0.175, "Canton Zürich — mid-rate cantonal + municipal (~17.5%)"],
    ["ch_geneva", "Genève / GE (~25.5% cantonal+muni)", 0.255, "Canton Geneva — highest-tax major Swiss canton (~25.5%)"],
    ["ch_basel", "Basel-Stadt / BS (~22.2% cantonal+muni)", 0.222, "Basel-Stadt — urban cantonal + municipal (~22.2%)"],
    ["ch_schwyz", "Schwyz / SZ (~13.0% cantonal+muni)", 0.130, "Canton Schwyz — very low tax (~13.0%)"],
    ["ch_nidwalden", "Nidwalden / NW (~13.8% cantonal+muni)", 0.138, "Canton Nidwalden — low tax (~13.8%)"],
    ["ch_obwalden", "Obwalden / OW (~14.5% cantonal+muni)", 0.145, "Canton Obwalden — low flat-oriented tax (~14.5%)"],
    ["ch_ai", "Appenzell Innerrhoden / AI (~14.8%)", 0.148, "Appenzell Innerrhoden — low tax (~14.8%)"],
    ["ch_uri", "Uri / UR (~15.5% cantonal+muni)", 0.155, "Canton Uri — low-mid tax (~15.5%)"],
    ["ch_luzern", "Luzern / LU (~16.5% cantonal+muni)", 0.165, "Canton Luzern — competitive central Swiss rate (~16.5%)"],
    ["ch_glarus", "Glarus / GL (~17.2% cantonal+muni)", 0.172, "Canton Glarus (~17.2%)"],
    ["ch_schaffhausen", "Schaffhausen / SH (~17.8%)", 0.178, "Canton Schaffhausen (~17.8%)"],
    ["ch_thurgau", "Thurgau / TG (~18.0%)", 0.180, "Canton Thurgau (~18.0%)"],
    ["ch_ar", "Appenzell Ausserrhoden / AR (~18.5%)", 0.185, "Appenzell Ausserrhoden (~18.5%)"],
    ["ch_graubunden", "Graubünden / GR (~18.5%)", 0.185, "Canton Graubünden (~18.5%)"],
    ["ch_aargau", "Aargau / AG (~18.8%)", 0.188, "Canton Aargau (~18.8%)"],
    ["ch_stgallen", "St. Gallen / SG (~19.5%)", 0.195, "Canton St. Gallen (~19.5%)"],
    ["ch_solothurn", "Solothurn / SO (~20.0%)", 0.200, "Canton Solothurn (~20.0%)"],
    ["ch_valais", "Valais / Wallis / VS (~20.5%)", 0.205, "Canton Valais/Wallis (~20.5%)"],
    ["ch_ticino", "Ticino / TI (~21.0%)", 0.210, "Canton Ticino / Lugano (~21.0%)"],
    ["ch_fribourg", "Fribourg / FR (~21.5%)", 0.215, "Canton Fribourg (~21.5%)"],
    ["ch_bl", "Basel-Landschaft / BL (~21.8%)", 0.218, "Canton Basel-Landschaft (~21.8%)"],
    ["ch_bern", "Bern / BE (~23.5% cantonal+muni)", 0.235, "Canton Bern — higher cantonal + municipal (~23.5%)"],
    ["ch_jura", "Jura / JU (~24.0%)", 0.240, "Canton Jura (~24.0%)"],
    ["ch_neuchatel", "Neuchâtel / NE (~24.5%)", 0.245, "Canton Neuchâtel (~24.5%)"],
    ["ch_vaud", "Vaud / VD (Lausanne ~25.0%)", 0.250, "Canton Vaud / Lausanne — higher French-speaking canton (~25.0%)"]
  ];

  C.CH.regions = CH_CANTONS.map(function (c) {
    return { id: c[0], label: c[1], type: "flat", rate: c[2], note: c[3] };
  });

  // PT: All 18 Mainland Districts + 2 Autonomous Regions (20 total)
  var PT_MAINLAND = [
    ["pt_lisbon", "Lisboa (Mainland IRS)"],
    ["pt_porto", "Porto (Mainland IRS)"],
    ["pt_faro", "Faro / Algarve (Mainland IRS)"],
    ["pt_braga", "Braga (Mainland IRS)"],
    ["pt_aveiro", "Aveiro (Mainland IRS)"],
    ["pt_setubal", "Setúbal (Mainland IRS)"],
    ["pt_coimbra", "Coimbra (Mainland IRS)"],
    ["pt_leiria", "Leiria (Mainland IRS)"],
    ["pt_santarem", "Santarém (Mainland IRS)"],
    ["pt_viseu", "Viseu (Mainland IRS)"],
    ["pt_viana", "Viana do Castelo (Mainland IRS)"],
    ["pt_vilareal", "Vila Real (Mainland IRS)"],
    ["pt_braganca", "Bragança (Mainland IRS)"],
    ["pt_guarda", "Guarda (Mainland IRS)"],
    ["pt_castelobranco", "Castelo Branco (Mainland IRS)"],
    ["pt_portalegre", "Portalegre (Mainland IRS)"],
    ["pt_evora", "Évora (Mainland IRS)"],
    ["pt_beja", "Beja (Mainland IRS)"]
  ];

  var ptList = [
    { id: "pt_lisbon", label: "Lisboa (Mainland IRS)", type: "flat", rate: 0.0, note: "Standard 2026 Portugal Mainland 9-band IRS" },
    { id: "pt_madeira", label: "Região Autónoma da Madeira (-10% to -30% IRS)", type: "national_discount", mult: 0.85, note: "Madeira — reduced regional IRS brackets (approx. 15% avg saving)" },
    { id: "pt_acores", label: "Região Autónoma dos Açores (-30% IRS)", type: "national_discount", mult: 0.70, note: "Azores — full 30% regional IRS reduction across brackets" }
  ];
  for (var pi = 1; pi < PT_MAINLAND.length; pi++) {
    ptList.push({
      id: PT_MAINLAND[pi][0],
      label: PT_MAINLAND[pi][1],
      type: "flat",
      rate: 0.0,
      note: PT_MAINLAND[pi][1] + " — Standard 2026 Portugal Mainland 9-band IRS"
    });
  }
  C.PT.regions = ptList;

  // CA: All 10 Provinces + 3 Territories (13 total, 2026 CRA progressive rates)
  var existingCA = {};
  for (var ci = 0; ci < C.CA.regions.length; ci++) existingCA[C.CA.regions[ci].id] = C.CA.regions[ci];

  C.CA.regions = [
    existingCA.ca_on,
    existingCA.ca_bc,
    existingCA.ca_ab,
    existingCA.ca_qc,
    { id: "ca_mb", label: "Manitoba (10.8%–17.4%)", type: "progressive", brackets: [
      { min: 0, max: 47564, rate: 0.108 }, { min: 47564, max: 101200, rate: 0.1275 }, { min: 101200, max: null, rate: 0.174 }
    ], note: "Manitoba 2026 provincial tax (10.8% / 12.75% / 17.4%)" },
    { id: "ca_sk", label: "Saskatchewan (10.5%–14.5%)", type: "progressive", brackets: [
      { min: 0, max: 53463, rate: 0.105 }, { min: 53463, max: 152750, rate: 0.125 }, { min: 152750, max: null, rate: 0.145 }
    ], note: "Saskatchewan 2026 provincial tax (10.5% / 12.5% / 14.5%)" },
    { id: "ca_ns", label: "Nova Scotia (8.79%–21%)", type: "progressive", brackets: [
      { min: 0, max: 30507, rate: 0.0879 }, { min: 30507, max: 61015, rate: 0.1495 }, { min: 61015, max: 95883, rate: 0.1667 }, { min: 95883, max: 154650, rate: 0.175 }, { min: 154650, max: null, rate: 0.21 }
    ], note: "Nova Scotia 2026 provincial tax (8.79%–21%)" },
    { id: "ca_nb", label: "New Brunswick (9.4%–19.5%)", type: "progressive", brackets: [
      { min: 0, max: 51306, rate: 0.094 }, { min: 51306, max: 102614, rate: 0.14 }, { min: 102614, max: 190060, rate: 0.16 }, { min: 190060, max: null, rate: 0.195 }
    ], note: "New Brunswick 2026 provincial tax (9.4%–19.5%)" },
    { id: "ca_nl", label: "Newfoundland & Labrador (8.7%–21.8%)", type: "progressive", brackets: [
      { min: 0, max: 44192, rate: 0.087 }, { min: 44192, max: 88382, rate: 0.145 }, { min: 88382, max: 157792, rate: 0.158 }, { min: 157792, max: 220910, rate: 0.178 }, { min: 220910, max: null, rate: 0.218 }
    ], note: "Newfoundland & Labrador 2026 provincial tax (8.7%–21.8%)" },
    { id: "ca_pe", label: "Prince Edward Island (9.5%–18.75%)", type: "progressive", brackets: [
      { min: 0, max: 33328, rate: 0.095 }, { min: 33328, max: 64656, rate: 0.1347 }, { min: 64656, max: 105000, rate: 0.166 }, { min: 105000, max: null, rate: 0.1875 }
    ], note: "Prince Edward Island 2026 provincial tax (9.5%–18.75%)" },
    { id: "ca_yt", label: "Yukon (6.4%–15%)", type: "progressive", brackets: [
      { min: 0, max: 58523, rate: 0.064 }, { min: 58523, max: 117045, rate: 0.09 }, { min: 117045, max: 181440, rate: 0.109 }, { min: 181440, max: 500000, rate: 0.128 }, { min: 500000, max: null, rate: 0.15 }
    ], note: "Yukon 2026 territorial tax (6.4%–15%)" },
    { id: "ca_nt", label: "Northwest Territories (5.9%–14.05%)", type: "progressive", brackets: [
      { min: 0, max: 51964, rate: 0.059 }, { min: 51964, max: 103930, rate: 0.086 }, { min: 103930, max: 168967, rate: 0.122 }, { min: 168967, max: null, rate: 0.1405 }
    ], note: "Northwest Territories 2026 territorial tax (5.9%–14.05%)" },
    { id: "ca_nu", label: "Nunavut (4%–11.5%)", type: "progressive", brackets: [
      { min: 0, max: 54707, rate: 0.04 }, { min: 54707, max: 109413, rate: 0.07 }, { min: 109413, max: 177881, rate: 0.09 }, { min: 177881, max: null, rate: 0.115 }
    ], note: "Nunavut 2026 territorial tax (4%–11.5% — lowest in Canada)" }
  ];
})(typeof window !== "undefined" ? window : globalThis);
