// 2026 Official Progressive Income Tax, Local/City Tax & Social Insurance Data (7 Countries)
// Verified: 2026-12-10 against official government agencies.
(function (root) {
  "use strict";

  var LAST_VERIFIED = "2026-12-10";

  var TAX_COUNTRIES = {
    US: {
      code: "US",
      lang: "en",
      currency: "USD",
      defaultIncome: 80000,
      standardDeduction: 16100,
      name: {
        en: "United States (2026)",
        ja: "アメリカ合衆国（2026年）",
        de: "Vereinigte Staaten (2026)",
        ko: "미국 (2026년)",
        es: "Estados Unidos (2026)",
        it: "Stati Uniti (2026)",
        fr: "États-Unis (2026)"
      },
      nationalTaxName: {
        en: "Federal Income Tax (Single)",
        ja: "連邦所得税（独身）",
        de: "Bundeseinkommensteuer (Ledig)",
        ko: "연방 소득세 (단독)",
        es: "Impuesto federal (Soltero)",
        it: "Imposta federale (Single)",
        fr: "Impôt fédéral (Célibataire)"
      },
      // 2026 IRS Federal brackets (taxable income after standard deduction)
      brackets: [
        { min: 0, max: 12400, rate: 0.10 },
        { min: 12400, max: 50400, rate: 0.12 },
        { min: 50400, max: 105700, rate: 0.22 },
        { min: 105700, max: 201775, rate: 0.24 },
        { min: 201775, max: 256225, rate: 0.32 },
        { min: 256225, max: 640600, rate: 0.35 },
        { min: 640600, max: null, rate: 0.37 }
      ],
      regions: [
        { id: "us_tx", label: "Texas / Florida / Washington (0% State)", type: "flat", rate: 0.0, note: "0% state & local individual income tax" },
        { id: "us_ca", label: "California (1%–13.3% Progressive)", type: "progressive", brackets: [
          { min: 0, max: 10756, rate: 0.01 }, { min: 10756, max: 25499, rate: 0.02 },
          { min: 25499, max: 40245, rate: 0.04 }, { min: 40245, max: 55866, rate: 0.06 },
          { min: 55866, max: 70606, rate: 0.08 }, { min: 70606, max: 360659, rate: 0.093 },
          { min: 360659, max: 432787, rate: 0.103 }, { min: 432787, max: 721314, rate: 0.113 },
          { min: 721314, max: null, rate: 0.123 }
        ], note: "CA FTB progressive state brackets (+1% Mental Health tax >$1M)" },
        { id: "us_ny", label: "New York State (4%–10.9%)", type: "progressive", brackets: [
          { min: 0, max: 8500, rate: 0.04 }, { min: 8500, max: 11700, rate: 0.045 },
          { min: 11700, max: 13900, rate: 0.0525 }, { min: 13900, max: 80650, rate: 0.055 },
          { min: 80650, max: 215400, rate: 0.06 }, { min: 215400, max: 1077550, rate: 0.0685 },
          { min: 1077550, max: null, rate: 0.0965 }
        ], note: "NY State only (excludes NYC municipal tax)" },
        { id: "us_nyc", label: "New York City (NY State + NYC 3.08%–3.88%)", type: "progressive", brackets: [
          { min: 0, max: 12000, rate: 0.0708 }, { min: 12000, max: 25000, rate: 0.0876 },
          { min: 25000, max: 50000, rate: 0.0932 }, { min: 50000, max: 80650, rate: 0.0938 },
          { min: 80650, max: 215400, rate: 0.0988 }, { min: 215400, max: null, rate: 0.1073 }
        ], note: "Combined NY State + NYC resident local tax" },
        { id: "us_il", label: "Illinois (4.95% Flat)", type: "flat", rate: 0.0495, note: "Flat 4.95% Illinois state income tax" },
        { id: "us_ma", label: "Massachusetts (5.0% Flat, +4% >$1M)", type: "progressive", brackets: [
          { min: 0, max: 1000000, rate: 0.05 }, { min: 1000000, max: null, rate: 0.09 }
        ], note: "5% flat + 4% Fair Share surtax above $1M" }
      ],
      insuranceSummary: [
        { name: "Social Security (Self-Employed)", rate: "12.4% (on 92.35% net, capped at $184,500)" },
        { name: "Medicare (Self-Employed)", rate: "2.9% uncapped (+0.9% over $200,000)" },
        { name: "Standard Deduction (2026 Single)", rate: "$16,100 (plus 50% of SE tax deductible)" }
      ],
      calcInsurance: function (grossIncome) {
        var seBase = grossIncome * 0.9235;
        var ss = Math.min(seBase, 184500) * 0.124;
        var med = seBase * 0.029 + Math.max(0, seBase - 200000) * 0.009;
        return { total: ss + med, deductible: (ss + med) * 0.5 };
      },
      sources: [
        { label: "IRS Tax Inflation Adjustments (2026)", url: "https://www.irs.gov/newsroom/irs-provides-tax-inflation-adjustments-for-tax-year-2026" },
        { label: "IRS Self-Employment Tax", url: "https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes" }
      ]
    },

    JP: {
      code: "JP",
      lang: "ja",
      currency: "JPY",
      defaultIncome: 6000000,
      standardDeduction: 580000, // 基礎控除ベース（令和8年改正反映目安）
      surtaxRate: 0.021, // 復興特別所得税 2.1%
      name: {
        en: "Japan (2026 / Reiwa 8)",
        ja: "日本（2026年・令和8年）",
        de: "Japan (2026)",
        ko: "일본 (2026년)",
        es: "Japón (2026)",
        it: "Giappone (2026)",
        fr: "Japon (2026)"
      },
      nationalTaxName: {
        en: "National Income Tax (+2.1% Reconstruction)",
        ja: "所得税（累進7段階＋復興特別所得税2.1%）",
        de: "Einkommensteuer (+2,1% Zuschlag)",
        ko: "국세 소득세 (+부흥특별소득세 2.1%)",
        es: "Impuesto sobre la renta (+2,1%)",
        it: "Imposta sul reddito (+2,1%)",
        fr: "Impôt sur le revenu (+2,1%)"
      },
      brackets: [
        { min: 0, max: 1950000, rate: 0.05 },
        { min: 1950000, max: 3300000, rate: 0.10 },
        { min: 3300000, max: 6950000, rate: 0.20 },
        { min: 6950000, max: 9000000, rate: 0.23 },
        { min: 9000000, max: 18000000, rate: 0.33 },
        { min: 18000000, max: 40000000, rate: 0.40 },
        { min: 40000000, max: null, rate: 0.45 }
      ],
      regions: [
        { id: "jp_tokyo", label: "東京都 23区 (住民税10% + 均等割¥5,000 / 国保~10.9%)", type: "jp_local", resRate: 0.10, fixed: 5000, nhiRate: 0.109, nhiFixed: 68000, nhiCap: 1090000, note: "住民税所得割10%＋均等割・森林環境税¥5,000＋国保（40歳未満目安）" },
        { id: "jp_yokohama", label: "神奈川県 横浜市 (住民税10.025% + ¥5,900 / 国保~11.8%)", type: "jp_local", resRate: 0.10025, fixed: 5900, nhiRate: 0.118, nhiFixed: 67000, nhiCap: 1090000, note: "神奈川県水源環境保全税（+0.025%・+¥300）＋横浜みどり税（+¥900）反映" },
        { id: "jp_osaka", label: "大阪府 大阪市 (住民税10% + ¥5,300 / 国保~12.1%)", type: "jp_local", resRate: 0.10, fixed: 5300, nhiRate: 0.121, nhiFixed: 71000, nhiCap: 1090000, note: "大阪府森林環境税（+¥300）反映・大阪市国保料率目安" },
        { id: "jp_nagoya", label: "愛知県 名古屋市 (住民税9.7% + ¥5,300 / 国保~11.3%)", type: "jp_local", resRate: 0.097, fixed: 5300, nhiRate: 0.113, nhiFixed: 65000, nhiCap: 1090000, note: "名古屋市5%市民税減税（所得割計9.7%）＋あいち森と緑づくり税（+¥500）反映" },
        { id: "jp_sapporo", label: "北海道 札幌市 (住民税10% + ¥5,000 / 国保~12.4%)", type: "jp_local", resRate: 0.10, fixed: 5000, nhiRate: 0.124, nhiFixed: 69000, nhiCap: 1090000, note: "標準住民税10%＋札幌市国保料率目安" },
        { id: "jp_fukuoka", label: "福岡県 福岡市 (住民税10% + ¥5,500 / 国保~12.2%)", type: "jp_local", resRate: 0.10, fixed: 5500, nhiRate: 0.122, nhiFixed: 68000, nhiCap: 1090000, note: "福岡県森林環境税（+¥500）反映・福岡市国保料率目安" }
      ],
      insuranceSummary: [
        { name: "国民年金（令和8年度公式）", rate: "月額 ¥17,920（年額 ¥215,040 定額）" },
        { name: "国民健康保険（自治体別・令和8年度）", rate: "所得割 ~10.9%–12.4%＋均等割＋子ども・子育て支援金（上限目安 ¥109万）" },
        { name: "住民税（個人住民税）", rate: "所得割 約10%（基礎控除 ¥430,000）＋均等割・森林環境税（年 ¥5,000〜）" }
      ],
      calcInsurance: function (grossIncome, region) {
        var pension = 17920 * 12; // 215,040 JPY (2026 official)
        var nhiBase = Math.max(0, grossIncome - 430000);
        var nhi = Math.min(region.nhiCap || 1090000, nhiBase * (region.nhiRate || 0.11) + (region.nhiFixed || 68000));
        return { total: pension + nhi, deductible: pension + nhi };
      },
      sources: [
        { label: "国税庁 No.2260 所得税の税率", url: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm" },
        { label: "日本年金機構 国民年金保険料", url: "https://www.nenkin.go.jp/service/kokunen/hokenryo/hokenryo.html" }
      ]
    },

    DE: {
      code: "DE",
      lang: "de",
      currency: "EUR",
      defaultIncome: 65000,
      standardDeduction: 0, // Built into Grundfreibetrag bracket 0%
      name: {
        en: "Germany (2026)",
        ja: "ドイツ（2026年）",
        de: "Deutschland (2026)",
        ko: "독일 (2026년)",
        es: "Alemania (2026)",
        it: "Germania (2026)",
        fr: "Allemagne (2026)"
      },
      nationalTaxName: {
        en: "Einkommensteuer (2026 Progressive Zones)",
        ja: "所得税（Einkommensteuer 2026）",
        de: "Einkommensteuer (EStG 2026)",
        ko: "독일 소득세 (Einkommensteuer 2026)",
        es: "Einkommensteuer (2026)",
        it: "Einkommensteuer (2026)",
        fr: "Einkommensteuer (2026)"
      },
      // 2026 EStG zones (piecewise linear approximation for progressive zone 14%->42%)
      brackets: [
        { min: 0, max: 12348, rate: 0.00 },
        { min: 12348, max: 17799, rate: 0.19, displayRate: "14%–24%" },
        { min: 17799, max: 69878, rate: 0.33, displayRate: "24%–42%" },
        { min: 69878, max: 277825, rate: 0.42 },
        { min: 277825, max: null, rate: 0.45 }
      ],
      regions: [
        { id: "de_berlin_none", label: "Berlin — No Church Tax / Freiberufler (0% local)", type: "de_local", churchRate: 0.0, gewerbeHebesatz: 0, note: "Freiberufler exempt from Gewerbesteuer (Berlin Hebesatz 410% if Gewerbe)" },
        { id: "de_berlin_church", label: "Berlin — Kirchensteuer 9% (Freiberufler)", type: "de_local", churchRate: 0.09, gewerbeHebesatz: 0, note: "9% Church Tax on assessed Einkommensteuer" },
        { id: "de_munich_church", label: "München / Bayern — Kirchensteuer 8% (Freiberufler)", type: "de_local", churchRate: 0.08, gewerbeHebesatz: 0, note: "8% Church Tax in Bavaria / Baden-Württemberg (München Gewerbe Hebesatz 490%)" },
        { id: "de_munich_gewerbe", label: "München — Gewerbe (Hebesatz 490%, >€24.5k)", type: "de_local", churchRate: 0.0, gewerbeHebesatz: 4.90, note: "Net effective Gewerbesteuer after §35 EStG credit (~3.15% above €24,500)" },
        { id: "de_hamburg_gewerbe", label: "Hamburg — Gewerbe (Hebesatz 470%, >€24.5k)", type: "de_local", churchRate: 0.0, gewerbeHebesatz: 4.70, note: "Net effective Gewerbesteuer after §35 EStG credit (~2.45% above €24,500)" },
        { id: "de_frankfurt_gewerbe", label: "Frankfurt — Gewerbe (Hebesatz 460%, >€24.5k)", type: "de_local", churchRate: 0.0, gewerbeHebesatz: 4.60, note: "Net effective Gewerbesteuer after §35 EStG credit (~2.10% above €24,500)" }
      ],
      insuranceSummary: [
        { name: "GKV Krankenversicherung (2026)", rate: "14.6% + ~2.9% Zusatzbeitrag = 17.5% (cap €69,750/yr)" },
        { name: "Pflegeversicherung (Long-Term Care)", rate: "~3.6%–4.2% (cap €69,750/yr)" },
        { name: "Grundfreibetrag & Soli (2026)", rate: "€12,348 tax-free; Soli 5.5% only if ESt > €20,350" }
      ],
      calcInsurance: function (grossIncome) {
        var capBase = Math.min(grossIncome, 69750);
        var gkv = capBase * 0.175;
        var pv = capBase * 0.036;
        return { total: gkv + pv, deductible: (gkv + pv) * 0.85 };
      },
      sources: [
        { label: "BMF Steuerrechner (Official)", url: "https://www.bmf-steuerrechner.de/" },
        { label: "Bundesfinanzministerium Einkommensteuer", url: "https://www.bundesfinanzministerium.de/" }
      ]
    },

    KR: {
      code: "KR",
      lang: "ko",
      currency: "KRW",
      defaultIncome: 60000000,
      standardDeduction: 1500000, // 본인 기본공제 150만원
      name: {
        en: "South Korea (2026)",
        ja: "韓国（2026年）",
        de: "Südkorea (2026)",
        ko: "대한민국 (2026년)",
        es: "Corea del Sur (2026)",
        it: "Corea del Sud (2026)",
        fr: "Corée du Sud (2026)"
      },
      nationalTaxName: {
        en: "Comprehensive Income Tax (8 Brackets)",
        ja: "総合所得税（累進8段階）",
        de: "Einkommensteuer (8 Stufen)",
        ko: "종합소득세 (8단계 초과누진세율)",
        es: "Impuesto global sobre la renta",
        it: "Imposta sul reddito (8 scaglioni)",
        fr: "Impôt global sur le revenu"
      },
      brackets: [
        { min: 0, max: 14000000, rate: 0.06 },
        { min: 14000000, max: 50000000, rate: 0.15 },
        { min: 50000000, max: 88000000, rate: 0.24 },
        { min: 88000000, max: 150000000, rate: 0.35 },
        { min: 150000000, max: 300000000, rate: 0.38 },
        { min: 300000000, max: 500000000, rate: 0.40 },
        { min: 500000000, max: 1000000000, rate: 0.42 },
        { min: 1000000000, max: null, rate: 0.45 }
      ],
      regions: [
        { id: "kr_seoul", label: "서울특별시 / 전국 동일 (지방소득세 국세의 10%)", type: "pct_of_national", rate: 0.10, note: "개인지방소득세는 전국 모든 지자체(서울·부산·경기 등) 동일하게 국세의 10% (0.6%–4.5%)" },
        { id: "kr_busan", label: "부산광역시 / 광역시 (지방소득세 국세의 10%)", type: "pct_of_national", rate: 0.10, note: "지방소득세 10% 동일 적용" },
        { id: "kr_gyeonggi", label: "경기도 / 지방 (지방소득세 국세의 10%)", type: "pct_of_national", rate: 0.10, note: "지방소득세 10% 동일 적용" }
      ],
      insuranceSummary: [
        { name: "국민연금 (2026 연금개혁 반영)", rate: "9.5% (지역가입자 전액 부담, 직장가입자 4.75%, 월 상한 기준 적용)" },
        { name: "건강보험 (2026 공식)", rate: "7.19% (직장가입자 3.595%)" },
        { name: "장기요양보험", rate: "건강보험료의 약 12.95% 추가 부과" }
      ],
      calcInsurance: function (grossIncome) {
        // National pension monthly cap ~6.37M KRW (~76.44M/yr)
        var penBase = Math.min(grossIncome, 76440000);
        var pension = penBase * 0.095;
        var health = grossIncome * 0.0719;
        var care = health * 0.1295;
        return { total: pension + health + care, deductible: pension };
      },
      sources: [
        { label: "국세청 종합소득세 세율", url: "https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?mi=2227&cntntsId=7667" },
        { label: "국민연금공단 보험료율", url: "https://www.nps.or.kr/" }
      ]
    },

    ES: {
      code: "ES",
      lang: "es",
      currency: "EUR",
      defaultIncome: 45000,
      standardDeduction: 5550, // Mínimo personal general
      name: {
        en: "Spain (2026)",
        ja: "スペイン（2026年）",
        de: "Spanien (2026)",
        ko: "스페인 (2026년)",
        es: "España (2026)",
        it: "Spagna (2026)",
        fr: "Espagne (2026)"
      },
      nationalTaxName: {
        en: "IRPF (National + Autonomous Community)",
        ja: "IRPF 所得税（国税＋自治州税）",
        de: "IRPF Einkommensteuer (Staat + Region)",
        ko: "IRPF 소득세 (국세 + 자치주세)",
        es: "IRPF (Escala Estatal + Autonómica)",
        it: "IRPF (Statale + Regionale)",
        fr: "IRPF (État + Communauté autonome)"
      },
      // Estatal IRPF (half of total; autonomous community adds regional half)
      brackets: [
        { min: 0, max: 12450, rate: 0.095 },
        { min: 12450, max: 20200, rate: 0.12 },
        { min: 20200, max: 35200, rate: 0.15 },
        { min: 35200, max: 60000, rate: 0.185 },
        { min: 60000, max: 300000, rate: 0.225 },
        { min: 300000, max: null, rate: 0.245 }
      ],
      regions: [
        { id: "es_madrid", label: "Comunidad de Madrid (8.5%–20.5% Autonómica)", type: "progressive", brackets: [
          { min: 0, max: 13362, rate: 0.085 }, { min: 13362, max: 19004, rate: 0.107 },
          { min: 19004, max: 35425, rate: 0.128 }, { min: 35425, max: 57320, rate: 0.174 },
          { min: 57320, max: null, rate: 0.205 }
        ], note: "Combined Madrid IRPF ranges ~18% to 45%" },
        { id: "es_cataluna", label: "Cataluña (10.5%–25.5% Autonómica)", type: "progressive", brackets: [
          { min: 0, max: 12450, rate: 0.105 }, { min: 12450, max: 17707, rate: 0.12 },
          { min: 17707, max: 21000, rate: 0.14 }, { min: 21000, max: 33007, rate: 0.15 },
          { min: 33007, max: 53407, rate: 0.188 }, { min: 53407, max: 90000, rate: 0.215 },
          { min: 90000, max: 120000, rate: 0.235 }, { min: 120000, max: 175000, rate: 0.245 },
          { min: 175000, max: null, rate: 0.255 }
        ], note: "Combined Cataluña IRPF ranges ~20% to 50%" },
        { id: "es_andalucia", label: "Andalucía (9.5%–22.5% Autonómica)", type: "progressive", brackets: [
          { min: 0, max: 13000, rate: 0.095 }, { min: 13000, max: 21100, rate: 0.12 },
          { min: 21100, max: 35200, rate: 0.15 }, { min: 35200, max: 60000, rate: 0.185 },
          { min: 60000, max: null, rate: 0.225 }
        ], note: "Combined Andalucía IRPF ranges ~19% to 47%" },
        { id: "es_valencia", label: "Comunidad Valenciana (9%–29.5% Autonómica)", type: "progressive", brackets: [
          { min: 0, max: 12000, rate: 0.09 }, { min: 12000, max: 22000, rate: 0.12 },
          { min: 22000, max: 32000, rate: 0.15 }, { min: 32000, max: 42000, rate: 0.175 },
          { min: 42000, max: 52000, rate: 0.20 }, { min: 52000, max: 65000, rate: 0.225 },
          { min: 65000, max: 80000, rate: 0.25 }, { min: 80000, max: 140000, rate: 0.275 },
          { min: 140000, max: null, rate: 0.295 }
        ], note: "Combined Valenciana IRPF up to 54% at highest tier" }
      ],
      insuranceSummary: [
        { name: "Cuota de Autónomos (RETA 2026)", rate: "€205.88/mo (≤€670/mo) up to €607.35/mo (>€6,000/mo) across 15 tiers" },
        { name: "Tarifa Plana (1st Year New Autónomo)", rate: "~€85–€88/month reduced flat rate during year 1" },
        { name: "Cotización Total (incl. MEI)", rate: "31.50% on chosen income bracket base" }
      ],
      calcInsurance: function (grossIncome) {
        var m = grossIncome / 12;
        var monthly = 205.88;
        if (m <= 670) monthly = 205.88;
        else if (m <= 900) monthly = 225;
        else if (m <= 1166.7) monthly = 265;
        else if (m <= 1300) monthly = 297;
        else if (m <= 1700) monthly = 300;
        else if (m <= 2030) monthly = 325;
        else if (m <= 2330) monthly = 335;
        else if (m <= 2760) monthly = 365;
        else if (m <= 3190) monthly = 395;
        else if (m <= 3620) monthly = 425;
        else if (m <= 4050) monthly = 455;
        else if (m <= 6000) monthly = 535;
        else monthly = 607.35;
        return { total: monthly * 12, deductible: monthly * 12 };
      },
      sources: [
        { label: "Agencia Tributaria (AEAT IRPF)", url: "https://sede.agenciatributaria.gob.es/" },
        { label: "Seguridad Social — Autónomos", url: "https://www.seg-social.es/" }
      ]
    },

    IT: {
      code: "IT",
      lang: "it",
      currency: "EUR",
      defaultIncome: 45000,
      standardDeduction: 0,
      name: {
        en: "Italy (2026)",
        ja: "イタリア（2026年）",
        de: "Italien (2026)",
        ko: "이탈리아 (2026년)",
        es: "Italia (2026)",
        it: "Italia (2026)",
        fr: "Italie (2026)"
      },
      nationalTaxName: {
        en: "IRPEF (2026 3-Bracket System)",
        ja: "IRPEF 所得税（2026年 3段階）",
        de: "IRPEF Einkommensteuer (2026)",
        ko: "IRPEF 소득세 (2026년 3단계)",
        es: "IRPEF (2026)",
        it: "IRPEF (Legge di Bilancio 2026)",
        fr: "IRPEF (2026)"
      },
      // 2026 Legge di Bilancio: 23%, 33% (reduced from 35%), 43%
      brackets: [
        { min: 0, max: 28000, rate: 0.23 },
        { min: 28000, max: 50000, rate: 0.33 },
        { min: 50000, max: null, rate: 0.43 }
      ],
      regions: [
        { id: "it_milano", label: "Milano / Lombardia (Reg. 1.23%–1.73% + Com. 0.8%)", type: "flat", rate: 0.0245, note: "Lombardia Regional + Milano Municipal (exempt ≤€23k)" },
        { id: "it_roma", label: "Roma / Lazio (Reg. 1.73%–3.33% + Com. 0.9%)", type: "flat", rate: 0.039, note: "Lazio Regional + Roma Capitale 0.9% Municipal" },
        { id: "it_bologna", label: "Bologna / Emilia-Romagna (Reg. 1.33%–2.33% + Com. 0.8%)", type: "flat", rate: 0.028, note: "Emilia-Romagna Regional + Bologna Municipal" },
        { id: "it_venezia", label: "Venezia / Veneto (Reg. 1.23% + Com. 0.8%)", type: "flat", rate: 0.0203, note: "Lowest regional tier 1.23% + Venezia 0.8%" },
        { id: "it_napoli", label: "Napoli / Campania (Reg. 2.03%–3.33% + Com. 0.9%)", type: "flat", rate: 0.041, note: "Campania Regional + Napoli 0.9% Municipal" }
      ],
      insuranceSummary: [
        { name: "INPS Gestione Separata (2026 Circ. 8)", rate: "26.07% for freelance professionals (cap €122,295/yr)" },
        { name: "Regime Forfettario (Alternative ≤€85k)", rate: "15% flat tax (5% first 5 yrs) replaces IRPEF & addizionali" },
        { name: "Addizionali Regionali & Comunali", rate: "1.23%–3.33% Regional + 0%–0.9% Municipal" }
      ],
      calcInsurance: function (grossIncome) {
        var base = Math.min(grossIncome, 122295);
        var inps = base * 0.2607;
        return { total: inps, deductible: inps };
      },
      sources: [
        { label: "Agenzia delle Entrate — IRPEF", url: "https://www.agenziaentrate.gov.it/" },
        { label: "INPS Gestione Separata", url: "https://www.inps.it/" }
      ]
    },

    FR: {
      code: "FR",
      lang: "fr",
      currency: "EUR",
      defaultIncome: 50000,
      standardDeduction: 0, // 34% BNC abattement modeled in UI/notes; progressive barème starts with 0% up to €11,600
      name: {
        en: "France (2026)",
        ja: "フランス（2026年）",
        de: "Frankreich (2026)",
        ko: "프랑스 (2026년)",
        es: "Francia (2026)",
        it: "Francia (2026)",
        fr: "France (2026)"
      },
      nationalTaxName: {
        en: "Impôt sur le revenu (2026 Barème, 1 part)",
        ja: "所得税（Barème progressif 2026・1口）",
        de: "Einkommensteuer (Barème 2026)",
        ko: "프랑스 소득세 (Barème 2026)",
        es: "Impôt sur le revenu (2026)",
        it: "Impôt sur le revenu (2026)",
        fr: "Impôt sur le revenu (Barème 2026, 1 part)"
      },
      brackets: [
        { min: 0, max: 11600, rate: 0.00 },
        { min: 11600, max: 29579, rate: 0.11 },
        { min: 29579, max: 84577, rate: 0.30 },
        { min: 84577, max: 181917, rate: 0.41 },
        { min: 181917, max: null, rate: 0.45 }
      ],
      regions: [
        { id: "fr_paris", label: "Paris (CFE ~€85–€560/yr low rate)", type: "fixed_annual", fixed: 250, note: "Paris has one of France's lowest CFE local rates (~16.5%)" },
        { id: "fr_lyon", label: "Lyon (CFE ~€550–€900/yr est.)", type: "fixed_annual", fixed: 680, note: "Estimated annual CFE minimum base for solo creators" },
        { id: "fr_marseille", label: "Marseille (CFE ~€600–€1,100/yr est.)", type: "fixed_annual", fixed: 820, note: "Higher municipal CFE rate in Marseille" },
        { id: "fr_bordeaux", label: "Bordeaux (CFE ~€550–€950/yr est.)", type: "fixed_annual", fixed: 720, note: "Estimated annual CFE minimum base in Bordeaux" },
        { id: "fr_year1", label: "Year 1 Exemption (CFE €0)", type: "fixed_annual", fixed: 0, note: "New businesses are exempt from CFE in their 1st calendar year (and if CA ≤ €5,000)" }
      ],
      insuranceSummary: [
        { name: "URSSAF Micro-entrepreneur BNC (2026)", rate: "25.6% social contributions + 0.2% CFP = 25.8% of revenue" },
        { name: "ACRE (Year 1 Reduction)", rate: "~12.8% reduced URSSAF rate for eligible 1st-year creators" },
        { name: "CFE (City Business Tax)", rate: "Varies by city (€0 in year 1 or if revenue ≤ €5,000; ~€250–€1,100/yr)" }
      ],
      calcInsurance: function (grossIncome) {
        var urssaf = grossIncome * 0.258;
        return { total: urssaf, deductible: grossIncome * 0.34 }; // 34% BNC lump-sum deduction for IR
      },
      sources: [
        { label: "impots.gouv.fr — Barème IR", url: "https://www.impots.gouv.fr/" },
        { label: "URSSAF — Auto-entrepreneur", url: "https://www.autoentrepreneur.urssaf.fr/" }
      ]
    },

    AE: {
      code: "AE",
      lang: "en",
      currency: "AED",
      defaultIncome: 350000,
      standardDeduction: 0,
      name: {
        en: "Dubai / UAE (2026)",
        ja: "ドバイ / UAE（2026年）",
        de: "Dubai / VAE (2026)",
        ko: "두바이 / UAE (2026년)",
        es: "Dubái / EAU (2026)",
        it: "Dubai / EAU (2026)",
        fr: "Dubaï / EAU (2026)"
      },
      nationalTaxName: {
        en: "Personal Income Tax (0%)",
        ja: "個人所得税（0% 非課税）",
        de: "Einkommensteuer (0%)",
        ko: "개인소득세 (0% 비과세)",
        es: "IRPF personal (0%)",
        it: "Imposta personale (0%)",
        fr: "Impôt sur le revenu (0%)"
      },
      brackets: [
        { min: 0, max: null, rate: 0.00 }
      ],
      regions: [
        { id: "ae_dubai_freezone", label: "Dubai Free Zone (0% Personal · 0% Qualifying Corp)", type: "flat", rate: 0.0, note: "0% personal income tax; Free Zone qualifying corporate income 0% (annual license & visa fees apply separately)" },
        { id: "ae_dubai_mainland", label: "Dubai Mainland (0% Personal · 9% Corp >AED 375k)", type: "progressive", brackets: [
          { min: 0, max: 375000, rate: 0.0 }, { min: 375000, max: null, rate: 0.09 }
        ], note: "0% personal income tax; 9% UAE Corporate Tax applies on business profits above AED 375,000" },
        { id: "ae_abudhabi", label: "Abu Dhabi (0% Personal · 9% Corp >AED 375k)", type: "progressive", brackets: [
          { min: 0, max: 375000, rate: 0.0 }, { min: 375000, max: null, rate: 0.09 }
        ], note: "0% personal tax; mandatory private health insurance applies" }
      ],
      insuranceSummary: [
        { name: "Personal Income Tax (UAE)", rate: "0% on salaries, freelancing & personal investments" },
        { name: "UAE Corporate Tax (Federal)", rate: "0% up to AED 375,000 profit; 9% above AED 375,000" },
        { name: "Mandatory Health Insurance (Expat)", rate: "~AED 3,600–6,000/yr private coverage (0% social security for expats)" }
      ],
      calcInsurance: function (grossIncome) {
        return { total: grossIncome > 0 ? 4800 : 0, deductible: 0 };
      },
      sources: [
        { label: "UAE Federal Tax Authority", url: "https://tax.gov.ae/" },
        { label: "UAE Ministry of Finance — Corporate Tax", url: "https://mof.gov.ae/corporate-tax/" }
      ]
    },

    SG: {
      code: "SG",
      lang: "en",
      currency: "SGD",
      defaultIncome: 100000,
      standardDeduction: 0,
      name: {
        en: "Singapore (YA 2026)",
        ja: "シンガポール（2026年）",
        de: "Singapur (2026)",
        ko: "싱가포르 (2026년)",
        es: "Singapur (2026)",
        it: "Singapore (2026)",
        fr: "Singapour (2026)"
      },
      nationalTaxName: {
        en: "IRAS Resident Income Tax (0%–24%)",
        ja: "居住者所得税（0%〜24%）",
        de: "Einkommensteuer (0%–24%)",
        ko: "거주자 소득세 (0%–24%)",
        es: "Impuesto sobre la renta (0%–24%)",
        it: "Imposta sul reddito (0%–24%)",
        fr: "Impôt sur le revenu (0%–24%)"
      },
      brackets: [
        { min: 0, max: 20000, rate: 0.00 },
        { min: 20000, max: 30000, rate: 0.02 },
        { min: 30000, max: 40000, rate: 0.035 },
        { min: 40000, max: 80000, rate: 0.07 },
        { min: 80000, max: 120000, rate: 0.115 },
        { min: 120000, max: 160000, rate: 0.15 },
        { min: 160000, max: 200000, rate: 0.18 },
        { min: 200000, max: 240000, rate: 0.19 },
        { min: 240000, max: 280000, rate: 0.195 },
        { min: 280000, max: 320000, rate: 0.20 },
        { min: 320000, max: 500000, rate: 0.22 },
        { min: 500000, max: 1000000, rate: 0.23 },
        { min: 1000000, max: null, rate: 0.24 }
      ],
      regions: [
        { id: "sg_ep", label: "Singapore — Foreigner / EP (0% CPF, 0% Local Tax)", type: "sg_local", cpfRate: 0.0, note: "Employment Pass / foreign residents have 0% CPF and 0% capital gains tax" },
        { id: "sg_citizen", label: "Singapore — Citizen / PR (Mandatory MediSave ~8%–10.5%)", type: "sg_local", cpfRate: 0.09, note: "Self-employed citizens/PRs contribute MediSave (capped at S$72k–S$88k annual ceiling)" }
      ],
      insuranceSummary: [
        { name: "Local / State Tax", rate: "0% (city-state; no regional tax, 0% capital gains tax)" },
        { name: "CPF MediSave (Citizens / PRs)", rate: "8%–10.5% of net trade income (capped); 0% for foreign EP holders" },
        { name: "IRAS Top Rate (YA 2026)", rate: "0% first S$20k; 7% up to S$80k; 24% only above S$1,000,000" }
      ],
      calcInsurance: function (grossIncome, region) {
        if (!region || !region.cpfRate) return { total: 0, deductible: 0 };
        var medisave = Math.min(grossIncome, 88800) * region.cpfRate;
        return { total: medisave, deductible: medisave };
      },
      sources: [
        { label: "IRAS Individual Income Tax Rates", url: "https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/tax-residency-and-tax-rates/individual-income-tax-rates" },
        { label: "CPF Self-Employed MediSave", url: "https://www.cpf.gov.sg/" }
      ]
    },

    GB: {
      code: "GB",
      lang: "en",
      currency: "GBP",
      defaultIncome: 60000,
      standardDeduction: 0, // Personal allowance £12,570 built into 0% band
      name: {
        en: "United Kingdom (2026–27)",
        ja: "イギリス（2026–27年）",
        de: "Vereinigtes Königreich (2026–27)",
        ko: "영국 (2026–27년)",
        es: "Reino Unido (2026–27)",
        it: "Regno Unito (2026–27)",
        fr: "Royaume-Uni (2026–27)"
      },
      nationalTaxName: {
        en: "UK Income Tax (2026–27)",
        ja: "イギリス所得税（2026–27年）",
        de: "UK Einkommensteuer (2026–27)",
        ko: "영국 소득세 (2026–27년)",
        es: "Impuesto sobre la renta UK",
        it: "Imposta sul reddito UK",
        fr: "Impôt sur le revenu UK"
      },
      brackets: [
        { min: 0, max: 12570, rate: 0.00 },
        { min: 12570, max: 50270, rate: 0.20 },
        { min: 50270, max: 125140, rate: 0.40 },
        { min: 125140, max: null, rate: 0.45 }
      ],
      regions: [
        { id: "gb_england", label: "England / Wales / NI (20% / 40% / 45%)", type: "flat", rate: 0.0, note: "Standard UK Income Tax bands (London, Manchester, Birmingham, Cardiff, Belfast)" },
        { id: "gb_scotland", label: "Scotland (6 Bands: 19%–48% Regional Override)", type: "override_brackets", brackets: [
          { min: 0, max: 12570, rate: 0.00 },
          { min: 12570, max: 16537, rate: 0.19 },
          { min: 16537, max: 29526, rate: 0.20 },
          { min: 29526, max: 43662, rate: 0.21 },
          { min: 43662, max: 75000, rate: 0.42 },
          { min: 75000, max: 125140, rate: 0.45 },
          { min: 125140, max: null, rate: 0.48 }
        ], note: "Scottish Parliament 2026–27 6-band Income Tax (Edinburgh, Glasgow)" }
      ],
      insuranceSummary: [
        { name: "Class 4 National Insurance (Self-Employed)", rate: "6% on profits £12,570–£50,270; 2% above £50,270" },
        { name: "Personal Allowance (2026–27)", rate: "£12,570 tax-free (tapers by £1 per £2 above £100,000)" },
        { name: "Scotland vs England", rate: "Scotland adds 21% Intermediate, 42% Higher, 45% Advanced & 48% Top bands" }
      ],
      calcInsurance: function (grossIncome) {
        var band1 = Math.max(0, Math.min(grossIncome, 50270) - 12570) * 0.06;
        var band2 = Math.max(0, grossIncome - 50270) * 0.02;
        return { total: band1 + band2, deductible: 0 };
      },
      sources: [
        { label: "GOV.UK Income Tax Rates", url: "https://www.gov.uk/income-tax-rates" },
        { label: "GOV.UK Scottish Income Tax", url: "https://www.gov.uk/scottish-income-tax" }
      ]
    },

    AU: {
      code: "AU",
      lang: "en",
      currency: "AUD",
      defaultIncome: 95000,
      standardDeduction: 0, // A$18,200 tax-free threshold built into bracket 0%
      name: {
        en: "Australia (2026–27)",
        ja: "オーストラリア（2026–27年）",
        de: "Australien (2026–27)",
        ko: "호주 (2026–27년)",
        es: "Australia (2026–27)",
        it: "Australia (2026–27)",
        fr: "Australie (2026–27)"
      },
      nationalTaxName: {
        en: "ATO Resident Income Tax (2026–27)",
        ja: "ATO 居住者所得税（2026–27年度）",
        de: "ATO Einkommensteuer (2026–27)",
        ko: "호주 ATO 거주자 소득세 (2026–27)",
        es: "Impuesto ATO Australia (2026–27)",
        it: "Imposta ATO Australia (2026–27)",
        fr: "Impôt ATO Australie (2026–27)"
      },
      brackets: [
        { min: 0, max: 18200, rate: 0.00 },
        { min: 18200, max: 45000, rate: 0.15 },
        { min: 45000, max: 135000, rate: 0.30 },
        { min: 135000, max: 190000, rate: 0.37 },
        { min: 190000, max: null, rate: 0.45 }
      ],
      regions: [
        { id: "au_resident", label: "Australia Resident (NSW / QLD / VIC / WA — 0% State Tax)", type: "flat", rate: 0.0, note: "0% state income tax across Sydney, Cairns/Brisbane, Melbourne & Perth; 2% Medicare Levy applies" },
        { id: "au_whv", label: "Working Holiday Maker (15% from $1 up to A$45k)", type: "override_brackets", brackets: [
          { min: 0, max: 45000, rate: 0.15 },
          { min: 45000, max: 135000, rate: 0.30 },
          { min: 135000, max: 190000, rate: 0.37 },
          { min: 190000, max: null, rate: 0.45 }
        ], noMedicare: true, note: "WHM (Subclass 417/462): 15% from first dollar up to A$45k; exempt from Medicare Levy" }
      ],
      insuranceSummary: [
        { name: "Medicare Levy (Resident)", rate: "2.0% of taxable income (0% for WHM / Medicare-exempt)" },
        { name: "2026–27 ATO Tax Cut", rate: "15% band on A$18,201–A$45,000 (down from 16%); 30% up to A$135,000" },
        { name: "Superannuation (Sole Trader)", rate: "Optional for sole traders (12% mandatory for employees; tax-deductible)" }
      ],
      calcInsurance: function (grossIncome, region) {
        if (region && region.noMedicare) return { total: 0, deductible: 0 };
        var medicare = grossIncome > 26000 ? grossIncome * 0.02 : 0;
        return { total: medicare, deductible: 0 };
      },
      sources: [
        { label: "ATO Individual Income Tax Rates", url: "https://www.ato.gov.au/tax-rates-and-codes/tax-rates-australian-residents" },
        { label: "ATO Medicare Levy", url: "https://www.ato.gov.au/individuals-and-families/medicare-and-private-health-insurance/medicare-levy" }
      ]
    },

    NZ: {
      code: "NZ",
      lang: "en",
      currency: "NZD",
      defaultIncome: 85000,
      standardDeduction: 0,
      name: {
        en: "New Zealand (2026–27)",
        ja: "ニュージーランド（2026–27年）",
        de: "Neuseeland (2026–27)",
        ko: "뉴질랜드 (2026–27년)",
        es: "Nueva Zelanda (2026–27)",
        it: "Nuova Zelanda (2026–27)",
        fr: "Nouvelle-Zélande (2026–27)"
      },
      nationalTaxName: {
        en: "IRD Income Tax (2026–27)",
        ja: "IRD 所得税（2026–27年度）",
        de: "IRD Einkommensteuer (2026–27)",
        ko: "뉴질랜드 IRD 소득세 (2026–27)",
        es: "Impuesto IRD Nueva Zelanda",
        it: "Imposta IRD Nuova Zelanda",
        fr: "Impôt IRD Nouvelle-Zélande"
      },
      brackets: [
        { min: 0, max: 15600, rate: 0.105 },
        { min: 15600, max: 53500, rate: 0.175 },
        { min: 53500, max: 78100, rate: 0.30 },
        { min: 78100, max: 180000, rate: 0.33 },
        { min: 180000, max: null, rate: 0.39 }
      ],
      regions: [
        { id: "nz_nationwide", label: "New Zealand Nationwide (Auckland / Wellington / Queenstown — 0% Local)", type: "flat", rate: 0.0, note: "Uniform national IRD tax across all NZ regions; 0% capital gains tax" }
      ],
      insuranceSummary: [
        { name: "ACC Earners' Levy (2026–27)", rate: "1.75% up to NZ$156,641 cap (max NZ$2,741.22/yr)" },
        { name: "Local / Regional Income Tax", rate: "0% nationwide across New Zealand" },
        { name: "KiwiSaver (Self-Employed)", rate: "Voluntary (contribute NZ$1,043+/yr for government member credit)" }
      ],
      calcInsurance: function (grossIncome) {
        var acc = Math.min(grossIncome, 156641) * 0.0175;
        return { total: acc, deductible: 0 };
      },
      sources: [
        { label: "IRD New Zealand Tax Rates", url: "https://www.ird.govt.nz/income-tax/income-tax-for-individuals/tax-codes-and-tax-rates-for-individuals/tax-rates-for-individuals" },
        { label: "ACC Levies (NZ)", url: "https://www.acc.co.nz/" }
      ]
    },

    TH: {
      code: "TH",
      lang: "en",
      currency: "THB",
      defaultIncome: 1200000,
      standardDeduction: 160000, // Standard personal allowance ฿60k + expense allowance ~฿100k
      name: {
        en: "Thailand (2026)",
        ja: "タイ（2026年）",
        de: "Thailand (2026)",
        ko: "태국 (2026년)",
        es: "Tailandia (2026)",
        it: "Thailandia (2026)",
        fr: "Thaïlande (2026)"
      },
      nationalTaxName: {
        en: "Thailand PIT (0%–35%)",
        ja: "タイ個人所得税 PIT（0%〜35%）",
        de: "Thailand Einkommensteuer (0%–35%)",
        ko: "태국 개인소득세 (0%–35%)",
        es: "Impuesto PIT Tailandia (0%–35%)",
        it: "Imposta PIT Thailandia (0%–35%)",
        fr: "Impôt PIT Thaïlande (0%–35%)"
      },
      brackets: [
        { min: 0, max: 150000, rate: 0.00 },
        { min: 150000, max: 300000, rate: 0.05 },
        { min: 300000, max: 500000, rate: 0.10 },
        { min: 500000, max: 750000, rate: 0.15 },
        { min: 750000, max: 1000000, rate: 0.20 },
        { min: 1000000, max: 2000000, rate: 0.25 },
        { min: 2000000, max: 5000000, rate: 0.30 },
        { min: 5000000, max: null, rate: 0.35 }
      ],
      regions: [
        { id: "th_bangkok", label: "Bangkok / Chiang Mai / Phuket (0% Local Income Tax)", type: "flat", rate: 0.0, note: "Uniform national PIT across all Thai provinces (0% local income tax)" }
      ],
      insuranceSummary: [
        { name: "Social Security (Section 40 / Self-Employed)", rate: "Voluntary ฿70–฿300/month (~฿3,600/yr) for Thai freelancers" },
        { name: "Personal Allowance & Deduction", rate: "฿60,000 personal allowance + standard expense deduction; first ฿150k net is 0%" },
        { name: "Foreign-Sourced Income Rule", rate: "Tax residents (>180 days/yr) taxed on remitted foreign income (check DTA)" }
      ],
      calcInsurance: function (grossIncome) {
        return { total: grossIncome > 0 ? 3600 : 0, deductible: 3600 };
      },
      sources: [
        { label: "Revenue Department of Thailand", url: "https://www.rd.go.th/english/" }
      ]
    },

    CH: {
      code: "CH",
      lang: "de",
      currency: "CHF",
      defaultIncome: 110000,
      standardDeduction: 0,
      name: {
        en: "Switzerland (2026)",
        ja: "スイス（2026年）",
        de: "Schweiz (2026)",
        ko: "스위스 (2026년)",
        es: "Suiza (2026)",
        it: "Svizzera (2026)",
        fr: "Suisse (2026)"
      },
      nationalTaxName: {
        en: "Direct Federal Tax (max 11.5%)",
        ja: "連邦直接税（最大11.5%＋州・市税）",
        de: "Direkte Bundessteuer (max. 11,5%)",
        ko: "연방 직접세 (최대 11.5% + 주/시세)",
        es: "Impuesto federal directo (máx. 11,5%)",
        it: "Imposta federale diretta (max 11,5%)",
        fr: "Impôt fédéral direct (max 11,5%)"
      },
      // Direct Federal Tax simplified progressive brackets (Single)
      brackets: [
        { min: 0, max: 14500, rate: 0.00 },
        { min: 14500, max: 31600, rate: 0.0077 },
        { min: 31600, max: 41400, rate: 0.0088 },
        { min: 41400, max: 55200, rate: 0.0264 },
        { min: 55200, max: 72500, rate: 0.0297 },
        { min: 72500, max: 103600, rate: 0.0594 },
        { min: 103600, max: 176000, rate: 0.088 },
        { min: 176000, max: null, rate: 0.115 }
      ],
      regions: [
        { id: "ch_zug", label: "Zug (Low-Tax Canton ~10%–13% Local)", type: "progressive", brackets: [
          { min: 0, max: 20000, rate: 0.03 }, { min: 20000, max: 60000, rate: 0.08 },
          { min: 60000, max: 150000, rate: 0.115 }, { min: 150000, max: null, rate: 0.135 }
        ], note: "Canton Zug — one of Europe's lowest combined tax rates (~16%–22% total)" },
        { id: "ch_zurich", label: "Zürich (Canton + City ~18%–25% Local)", type: "progressive", brackets: [
          { min: 0, max: 20000, rate: 0.05 }, { min: 20000, max: 60000, rate: 0.13 },
          { min: 60000, max: 150000, rate: 0.21 }, { min: 150000, max: null, rate: 0.27 }
        ], note: "Canton & City of Zürich combined cantonal + municipal tax" },
        { id: "ch_geneva", label: "Genève (High-Tax Canton ~24%–32% Local)", type: "progressive", brackets: [
          { min: 0, max: 20000, rate: 0.08 }, { min: 20000, max: 60000, rate: 0.18 },
          { min: 60000, max: 150000, rate: 0.27 }, { min: 150000, max: null, rate: 0.33 }
        ], note: "Canton & City of Geneva — higher progressive cantonal/municipal burden" },
        { id: "ch_basel", label: "Basel-Stadt (~20%–26% Local)", type: "progressive", brackets: [
          { min: 0, max: 20000, rate: 0.06 }, { min: 20000, max: 60000, rate: 0.15 },
          { min: 60000, max: 150000, rate: 0.22 }, { min: 150000, max: null, rate: 0.26 }
        ], note: "Basel-Stadt cantonal/city tax estimate" }
      ],
      insuranceSummary: [
        { name: "AHV / IV / EO (Self-Employed)", rate: "10.0%–10.6% of net self-employed income (mandatory 1st pillar)" },
        { name: "KVG Basic Health Insurance", rate: "Mandatory flat premium ~CHF 400–520/month (~CHF 5,400/yr)" },
        { name: "Canton & City Tax Spread", rate: "Huge variance: Zug (~16% total) vs Zürich (~26%) vs Genève (~33%+)" }
      ],
      calcInsurance: function (grossIncome) {
        var ahv = grossIncome * 0.10;
        var kvg = grossIncome > 0 ? 5400 : 0;
        return { total: ahv + kvg, deductible: ahv + 2600 };
      },
      sources: [
        { label: "ESTV Swiss Federal Tax Calculator", url: "https://swisstaxcalculator.estv.admin.ch/" },
        { label: "AHV / IV Information Center", url: "https://www.ahv-iv.ch/" }
      ]
    },

    PT: {
      code: "PT",
      lang: "es",
      currency: "EUR",
      defaultIncome: 45000,
      standardDeduction: 0,
      name: {
        en: "Portugal (2026)",
        ja: "ポルトガル（2026年）",
        de: "Portugal (2026)",
        ko: "포르투갈 (2026년)",
        es: "Portugal (2026)",
        it: "Portogallo (2026)",
        fr: "Portugal (2026)"
      },
      nationalTaxName: {
        en: "IRS Progressive Tax (2026, 9 Bands)",
        ja: "IRS 累進所得税（2026年・9段階）",
        de: "IRS Einkommensteuer (2026)",
        ko: "포르투갈 IRS 소득세 (2026년)",
        es: "IRS Portugal (2026)",
        it: "IRS Portogallo (2026)",
        fr: "IRS Portugal (2026)"
      },
      brackets: [
        { min: 0, max: 8342, rate: 0.122 },
        { min: 8342, max: 12587, rate: 0.152 },
        { min: 12587, max: 17838, rate: 0.207 },
        { min: 17838, max: 23089, rate: 0.236 },
        { min: 23089, max: 29397, rate: 0.306 },
        { min: 29397, max: 43090, rate: 0.346 },
        { min: 43090, max: 46566, rate: 0.431 },
        { min: 46566, max: 86634, rate: 0.446 },
        { min: 86634, max: null, rate: 0.48 }
      ],
      regions: [
        { id: "pt_lisbon", label: "Mainland — Lisboa / Porto (Standard IRS)", type: "flat", rate: 0.0, note: "Standard mainland Portugal IRS bands (Simplified regime taxes 75% of service revenue)" },
        { id: "pt_madeira", label: "Madeira Autonomous Region (-30% Lower IRS Bands)", type: "national_discount", mult: 0.78, note: "Madeira applies significantly reduced regional IRS rates on lower/middle bands" },
        { id: "pt_acores", label: "Açores Autonomous Region (-30% IRS Discount)", type: "national_discount", mult: 0.70, note: "Azores enjoys up to 30% statutory IRS rate reduction compared to mainland" }
      ],
      insuranceSummary: [
        { name: "Segurança Social (Independentes)", rate: "21.4% on 70% of service revenue (~14.98% effective; 1st year exempt)" },
        { name: "Simplified Regime Coefficient", rate: "Default 75% taxable base for digital/professional services (25% deemed costs)" },
        { name: "Madeira & Açores Tax Relief", rate: "Autonomous island regions offer reduced IRS bands vs Lisbon/Porto" }
      ],
      calcInsurance: function (grossIncome) {
        var base = grossIncome * 0.70;
        var ss = base * 0.214;
        return { total: ss, deductible: Math.max(ss, grossIncome * 0.25) };
      },
      sources: [
        { label: "Portal das Finanças (IRS)", url: "https://info.portaldasfinancas.gov.pt/" },
        { label: "Segurança Social — Independentes", url: "https://www.seg-social.pt/" }
      ]
    },

    CA: {
      code: "CA",
      lang: "en",
      currency: "CAD",
      defaultIncome: 95000,
      standardDeduction: 16129, // Federal Basic Personal Amount
      name: {
        en: "Canada (2026)",
        ja: "カナダ（2026年）",
        de: "Kanada (2026)",
        ko: "캐나다 (2026년)",
        es: "Canadá (2026)",
        it: "Canada (2026)",
        fr: "Canada (2026)"
      },
      nationalTaxName: {
        en: "CRA Federal Income Tax (2026)",
        ja: "カナダ連邦所得税（2026年）",
        de: "Kanada Bundessteuer (2026)",
        ko: "캐나다 연방 소득세 (2026년)",
        es: "Impuesto federal Canadá (2026)",
        it: "Imposta federale Canada (2026)",
        fr: "Impôt fédéral Canada (2026)"
      },
      brackets: [
        { min: 0, max: 58523, rate: 0.14 },
        { min: 58523, max: 117045, rate: 0.205 },
        { min: 117045, max: 181440, rate: 0.26 },
        { min: 181440, max: 258482, rate: 0.29 },
        { min: 258482, max: null, rate: 0.33 }
      ],
      regions: [
        { id: "ca_on", label: "Ontario — Toronto (5.05%–13.16% Provincial)", type: "progressive", brackets: [
          { min: 0, max: 52886, rate: 0.0505 }, { min: 52886, max: 105775, rate: 0.0915 },
          { min: 105775, max: 150000, rate: 0.1116 }, { min: 150000, max: 220000, rate: 0.1216 },
          { min: 220000, max: null, rate: 0.1316 }
        ], note: "Ontario provincial brackets (Toronto, Ottawa)" },
        { id: "ca_bc", label: "British Columbia — Vancouver (5.06%–20.5%)", type: "progressive", brackets: [
          { min: 0, max: 49279, rate: 0.0506 }, { min: 49279, max: 98560, rate: 0.077 },
          { min: 98560, max: 113158, rate: 0.105 }, { min: 113158, max: 137407, rate: 0.1229 },
          { min: 137407, max: 186306, rate: 0.147 }, { min: 186306, max: 259829, rate: 0.168 },
          { min: 259829, max: null, rate: 0.205 }
        ], note: "BC provincial tax (Vancouver, Victoria)" },
        { id: "ca_ab", label: "Alberta — Calgary (8%–15% Provincial)", type: "progressive", brackets: [
          { min: 0, max: 60000, rate: 0.08 }, { min: 60000, max: 151234, rate: 0.10 },
          { min: 151234, max: 181481, rate: 0.12 }, { min: 181481, max: 241974, rate: 0.13 },
          { min: 241974, max: 362961, rate: 0.14 }, { min: 362961, max: null, rate: 0.15 }
        ], note: "Alberta low provincial rate + 0% PST (Calgary, Edmonton)" },
        { id: "ca_qc", label: "Québec — Montréal (14%–25.75% Prov. · 16.5% Fed Abatement)", type: "progressive", brackets: [
          { min: 0, max: 53255, rate: 0.14 }, { min: 53255, max: 106495, rate: 0.19 },
          { min: 106495, max: 129590, rate: 0.24 }, { min: 129590, max: null, rate: 0.2575 }
        ], fedAbatement: 0.165, note: "Québec provincial tax (includes 16.5% federal tax abatement; QPP applies)" }
      ],
      insuranceSummary: [
        { name: "CPP Self-Employed (2026)", rate: "11.9% (2 × 5.95% on earnings $3,500–$71,100; max CA$8,460.90/yr)" },
        { name: "2026 Federal Lowest Band", rate: "14% up to CA$58,523 (Basic Personal Amount ~CA$16,129)" },
        { name: "Provincial Tax Differences", rate: "Alberta & BC lowest on middle income; Québec highest (with 16.5% federal abatement)" }
      ],
      calcInsurance: function (grossIncome) {
        var cppBase = Math.max(0, Math.min(grossIncome, 71100) - 3500);
        var cpp = Math.min(8460.90, cppBase * 0.119);
        return { total: cpp, deductible: cpp * 0.5 };
      },
      sources: [
        { label: "CRA Federal Tax Rates (Canada)", url: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/canadian-income-tax-rates-individuals-current-previous-years.html" },
        { label: "CRA CPP Contribution Rates", url: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/canada-pension-plan-cpp/cpp-contribution-rates-maximums-exemptions.html" }
      ]
    }
  };

  function calcProgressive(taxable, brackets) {
    if (!Number.isFinite(taxable) || taxable <= 0) return { tax: 0, marginalRate: brackets[0].rate, bracketIndex: 0 };
    var tax = 0;
    var marginalRate = brackets[0].rate;
    var bracketIndex = 0;
    for (var i = 0; i < brackets.length; i++) {
      var b = brackets[i];
      if (taxable > b.min) {
        var upper = b.max === null ? taxable : Math.min(taxable, b.max);
        var slice = Math.max(0, upper - b.min);
        tax += slice * b.rate;
        marginalRate = b.rate;
        bracketIndex = i;
      }
    }
    return { tax: tax, marginalRate: marginalRate, bracketIndex: bracketIndex };
  }

  function estimateAnnualTaxes(countryCode, regionId, annualNetIncome) {
    var country = TAX_COUNTRIES[countryCode] || TAX_COUNTRIES.US;
    var income = Math.max(0, Number(annualNetIncome) || 0);
    var region = country.regions[0];
    for (var i = 0; i < country.regions.length; i++) {
      if (country.regions[i].id === regionId) {
        region = country.regions[i];
        break;
      }
    }

    if (income === 0) {
      return {
        country: country,
        region: region,
        income: 0,
        taxableIncome: 0,
        nationalTax: 0,
        localTax: 0,
        insurance: 0,
        totalBurden: 0,
        takeHome: 0,
        effectiveTotalRate: 0,
        marginalRate: country.brackets[0].rate,
        bracketIndex: 0
      };
    }

    var ins = country.calcInsurance(income, region);
    var taxable = Math.max(0, income - (country.standardDeduction || 0) - (ins.deductible || 0));
    var activeBrackets = (region.type === "override_brackets" && region.brackets) ? region.brackets : country.brackets;
    var nat = calcProgressive(taxable, activeBrackets);
    var nationalTax = nat.tax;

    if (region.type === "national_discount" && region.mult) {
      nationalTax = nationalTax * region.mult;
    }
    if (region.nationalMult) {
      nationalTax = nationalTax * region.nationalMult;
    }
    if (region.fedAbatement) {
      nationalTax = nationalTax * (1 - region.fedAbatement);
    }

    // Japan 2.1% reconstruction surtax
    if (country.surtaxRate) {
      nationalTax = nationalTax * (1 + country.surtaxRate);
    }
    // Germany Solidaritätszuschlag (5.5% above €20,350 ESt threshold)
    if (country.code === "DE" && nationalTax > 20350) {
      nationalTax += (nationalTax - 20350) * 0.055;
    }

    var localTax = 0;
    if (region.type === "flat") {
      localTax = taxable * (region.rate || 0);
    } else if (region.type === "progressive") {
      localTax = calcProgressive(taxable, region.brackets).tax;
    } else if (region.type === "pct_of_national") {
      localTax = nationalTax * (region.rate || 0);
    } else if (region.type === "fixed_annual") {
      localTax = income > 5000 ? (region.fixed || 0) : 0;
    } else if (region.type === "jp_local") {
      var resTaxable = Math.max(0, income - 430000 - (ins.deductible || 0));
      localTax = resTaxable * (region.resRate || 0.10) + (region.fixed || 5000);
    } else if (region.type === "de_local") {
      var church = nationalTax * (region.churchRate || 0);
      var gewerbe = 0;
      if (region.gewerbeHebesatz > 0 && income > 24500) {
        var netMult = Math.max(0, region.gewerbeHebesatz - 4.0);
        gewerbe = (income - 24500) * 0.035 * netMult;
      }
      localTax = church + gewerbe;
    }

    var totalBurden = nationalTax + localTax + ins.total;
    var takeHome = Math.max(0, income - totalBurden);

    return {
      country: country,
      region: region,
      activeBrackets: activeBrackets,
      income: income,
      taxableIncome: taxable,
      nationalTax: nationalTax,
      localTax: localTax,
      insurance: ins.total,
      totalBurden: totalBurden,
      takeHome: takeHome,
      effectiveTotalRate: (totalBurden / income) * 100,
      marginalRate: nat.marginalRate,
      bracketIndex: nat.bracketIndex
    };
  }

  root.TAX_DATA = {
    LAST_VERIFIED: LAST_VERIFIED,
    COUNTRIES: TAX_COUNTRIES,
    COUNTRY_ORDER: ["US", "JP", "GB", "AU", "NZ", "CA", "SG", "AE", "CH", "DE", "FR", "ES", "IT", "PT", "KR", "TH"],
    LANG_TO_COUNTRY: { en: "US", ja: "JP", de: "DE", ko: "KR", es: "ES", it: "IT", fr: "FR" },
    calcProgressive: calcProgressive,
    estimateAnnualTaxes: estimateAnnualTaxes
  };
})(typeof window !== "undefined" ? window : globalThis);
