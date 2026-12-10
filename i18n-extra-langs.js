// Extends APP_I18N to all 10 languages covering all 16 supported countries:
// EN, JA, DE, KO, ES, IT, FR + PT (Portugal), TH (Thailand), AR (UAE/Dubai)
// AND provides 100% dynamic localization for all 81 payment presets, add-ons,
// 378 tax regions, and 16-country insurance summaries so nothing mixes languages.
(function (root) {
  "use strict";

  var I18N_MOD = root.APP_I18N;
  var TAX = root.TAX_DATA;
  if (!I18N_MOD || !I18N_MOD.DICT) return;

  // Register PT, TH, AR in SUPPORTED & LANG_LABELS
  var extraLangs = ["pt", "th", "ar"];
  for (var e = 0; e < extraLangs.length; e++) {
    if (I18N_MOD.SUPPORTED.indexOf(extraLangs[e]) === -1) {
      I18N_MOD.SUPPORTED.push(extraLangs[e]);
    }
  }
  I18N_MOD.LANG_LABELS.pt = "Português";
  I18N_MOD.LANG_LABELS.th = "ภาษาไทย";
  I18N_MOD.LANG_LABELS.ar = "العربية";

  // 1. Full UI Dictionaries for PT (Português), TH (ภาษาไทย), AR (العربية)
  I18N_MOD.DICT.pt = {
    brandTag: "Veja quanto realmente cai no seu bolso.",
    navCalc: "Calculadora",
    navAbout: "Fontes",
    navPrivacy: "Privacidade",
    darkMode: "Escuro",
    lightMode: "Claro",
    title: "Quanto fica realmente consigo?",
    lead: "Deslize o controlo, alterne entre direto ou inverso e veja o que os impostos, cartões e plataformas realmente descontam.",
    noscript: "Ative o JavaScript para usar os controlos interativos e a calculadora em tempo real.",
    modeForward: "Preço → Líquido",
    modeReverse: "Líquido → Preço",
    labelPlatform: "Escolha a plataforma ou pagamento",
    labelMarketSearch: "Onde está a vender?",
    marketSearchPlaceholder: "Pesquise país ou serviço (Portugal, MB WAY, Visa, eBay, Stripe...)",
    marketAll: "Todos",
    marketCount: "{n} opções",
    marketNoMatches: "Nenhum país ou serviço encontrado — limpe a pesquisa ou escolha Personalizado.",
    labelCurrency: "Moeda",
    labelCustomPct: "Taxa percentual (%)",
    labelCustomFixed: "Taxa fixa",
    labelAmountForward: "Preço de venda",
    labelAmountReverse: "Líquido desejado",
    labelCostToggle: "Tem custos unitários ou anúncios?",
    labelUnitCost: "Custo por venda",
    unitCostHint: "Subtraído após taxas para lucro real. No modo inverso, incluído no preço.",
    primaryForward: "Cai no seu bolso",
    primaryForwardProfit: "Lucro real no bolso",
    primaryReverse: "Venda a este preço",
    primaryReverseMulti: "Preço unitário (para {total} líq.)",
    totalFeeBadge: "{rate} em taxas",
    marginBadge: "{rate} margem",
    lossWarning: "Atenção — as taxas e custos superam o valor da venda.",
    legendKeep: "Seu {pct}%",
    legendPlatform: "Plataforma {pct}%",
    legendProc: "Cartão {pct}%",
    legendCost: "Custo {pct}%",
    volumeLabel: "Escalar:",
    saleUnit: "{n} venda",
    salesUnit: "{n} vendas",
    rowGross: "Preço de venda",
    rowGrossMulti: "Total bruto ({n} × {price})",
    rowTotalFees: "Total de taxas",
    rowUnitCost: "Custos / anúncios",
    rowNet: "Valor líquido",
    rowProfit: "Lucro real",
    rowEffective: "Taxa efetiva",
    rowMargin: "Margem de lucro",
    btnCopy: "Copiar valores",
    btnShare: "Partilhar link",
    btnCsv: "CSV",
    copiedBreakdown: "Copiado!",
    copiedShare: "Link copiado!",
    exportedCsv: "CSV guardado!",
    realityFree: "Zero taxas numa venda de 0 — limpo e simples.",
    realityTiny: "Em {count} vendas, paga {total} em taxas — cerca de {coffees} cafés.",
    realityMid: "Em {count} vendas, vão {total} em taxas — praticamente uma escapadinha de fim de semana.",
    realityBig: "Em {count} vendas, as taxas levam {total} — o preço de um portátil novo.",
    affKicker: "Fique com mais em cada venda",
    affSave: "Mudar para {altName} ({altLabel}) poupa {perSale} por venda — mais {batch} a cada {count} vendas.",
    affNeutral: "Quer 0 €/mês de custos fixos? Vale a pena conhecer {altName} ({altLabel} + processamento).",
    affFallback: "Guarde mais em cada venda com {altName} (0 €/mês, {altLabel}).",
    affCta: "Testar Systeme.io grátis →",
    affDisclosure: "Nota de afiliado: registar-se por este link pode gerar-nos uma pequena comissão sem custo extra para si.",
    goalTitle: "Quantas vendas precisa para atingir a meta mensal?",
    goalSub: "Defina um objetivo mensal e veja o esforço real — incluindo quantas vendas vão só para taxas.",
    goalInputLabel: "Meta líquida mensal",
    goalSalesNeeded: "Vendas / mês",
    goalGrossNeeded: "Receita bruta",
    goalFeesPaid: "Perdido em taxas / mês",
    goalZeroFeeDiff: "Vendas gastas em taxas",
    goalUnavailable: "Introduza um preço com margem positiva para calcular a meta mensal.",
    goalSalesCount: "{n} vendas",
    goalExtraNone: "Sem desperdício",
    goalExtraMore: "+{n} extras vs. plataforma 0%",
    compareTitle: "Quem cobra menos?",
    compareSubForward: "Numa venda de {amount}{qty} — clique numa barra para trocar",
    compareSubReverse: "Para receber {amount}{qty} — clique numa barra para trocar",
    colPlatform: "Plataforma",
    colFormula: "Fórmula",
    colFees: "Taxas",
    colKeep: "Líquido",
    colCharge: "Preço",
    colDelta: "Dif.",
    tagSelected: "Ativo",
    tableFootNote: "Verificado nas páginas oficiais (Dez 2026).",
    taxTitle: "Impostos progressivos e segurança social (2026)",
    taxSub: "Ajuste o rendimento anual, escolha o país e a região/distrito e veja o líquido real, contribuições obrigatórias e o Dia da Liberdade Fiscal.",
    taxCountryLabel: "País",
    taxRegionLabel: "Região / Distrito / Estado",
    taxIncomeLabel: "Rendimento líquido anual",
    taxSyncBtn: "Trazer do cálculo × 12 meses",
    taxFreedomLabel: "O seu Dia da Liberdade Fiscal",
    taxFreedomText: "1 jan → {date}: a trabalhar para impostos e contribuições. O resto do ano é seu.",
    taxFreedomZero: "Introduza um rendimento para ver o seu Dia da Liberdade Fiscal.",
    taxMetricNational: "Imposto nacional (IRS)",
    taxMetricLocal: "Imposto regional / local",
    taxMetricInsurance: "Segurança social",
    taxMetricTakeHome: "Líquido real",
    taxEffectiveSub: "{rate} carga total",
    taxBracketsHeading: "Escalões de imposto progressivo",
    taxColRange: "Escalão tributável",
    taxColRate: "Taxa",
    taxColStatus: "Atual",
    taxCurrentBracket: "Está aqui",
    taxInsuranceHeading: "Resumo de contribuições e seguros obrigatórios (2026)",
    taxSourcesLabel: "Fontes oficiais monitorizadas (verificado {date}):",
    taxDisclaimer: "Estimativa simplificada para trabalhadores independentes. Confirme sempre as deduções exatas junto das Finanças.",
    formulaTitle: "Nos bastidores: fórmulas exatas",
    faqTitle: "Respostas rápidas",
    kofiText: "Sem anúncios, sem pop-ups, sem rastreamento. Se o TakeHome ajudou, ofereça um café no Ko-fi.",
    kofiCta: "Apoiar no Ko-fi",
    footerNote: "Projeto independente. Todas as marcas pertencem aos respetivos titulares. Estimativas apenas.",
    errAmount: "Introduza um número igual ou superior a 0.",
    errCustom: "Introduza números válidos para % e taxa fixa.",
    errPctRange: "A taxa percentual total deve ser inferior a 100%.",
    errFixedNeg: "A taxa fixa não pode ser negativa.",
    errCostNeg: "O custo unitário não pode ser negativo.",
    presets: { custom: { name: "Taxa personalizada", shortName: "Personalizado", platformLabel: "Taxa personalizada", procLabel: "Processamento", note: "Defina qualquer percentagem e taxa fixa manualmente." } },
    addons: {},
    faqs: [
      { q: "Como funciona o cálculo inverso de preço?", a: "Resolve (Líquido desejado + Custos + Taxas fixas) ÷ (1 − Taxas percentuais) e verifica ao cêntimo para garantir que o líquido nunca fica abaixo da meta." },
      { q: "Os impostos regionais (Madeira, Açores, estados dos EUA, cantões suíços) estão incluídos?", a: "Sim. Pode selecionar entre 16 países e todas as 378 regiões oficiais (incluindo os descontos de IRS na Madeira e nos Açores)." },
      { q: "O TakeHome envia os meus números para algum servidor?", a: "Não. Todos os cálculos correm 100% no seu navegador sem cookies nem rastreadores." }
    ]
  };

  I18N_MOD.DICT.th = {
    brandTag: "ดูยอดเงินสุทธิที่เข้ากระเป๋าจริงของคุณ",
    navCalc: "เครื่องคำนวณ",
    navAbout: "แหล่งข้อมูล",
    navPrivacy: "ความเป็นส่วนตัว",
    darkMode: "โหมดมืด",
    lightMode: "โหมดสว่าง",
    title: "สรุปแล้วเหลือเงินเข้ากระเป๋าจริงเท่าไหร่?",
    lead: "เลื่อนสไลเดอร์ สลับคำนวณตรงหรือย้อนกลับ แล้วดูภาษี ประกันสังคม และค่าธรรมเนียมบัตร/แพลตฟอร์มแบบชัดเจน",
    noscript: "โปรดเปิดใช้งาน JavaScript เพื่อใช้งานเครื่องคำนวณแบบเรียลไทม์",
    modeForward: "ราคาขาย → เงินสุทธิ",
    modeReverse: "เงินสุทธิ → ตั้งราคาขาย",
    labelPlatform: "เลือกแพลตฟอร์มหรือช่องทางรับเงิน",
    labelMarketSearch: "คุณขายสินค้าที่ประเทศไหน?",
    marketSearchPlaceholder: "ค้นหาประเทศหรือระบบรับเงิน (ไทย, PromptPay, Shopee, Visa, Stripe...)",
    marketAll: "ทั้งหมด",
    marketCount: "{n} ตัวเลือก",
    marketNoMatches: "ไม่พบประเทศหรือบริการที่ตรงกัน — ลองล้างคำค้นหาหรือเลือก กำหนดเอง",
    labelCurrency: "สกุลเงิน",
    labelCustomPct: "ค่าธรรมเนียม (%)",
    labelCustomFixed: "ค่าธรรมเนียมคงที่",
    labelAmountForward: "ราคาที่ตั้งขาย",
    labelAmountReverse: "ยอดสุทธิที่ต้องการรับ",
    labelCostToggle: "หักต้นทุนสินค้าหรือค่าโฆษณาด้วยไหม?",
    labelUnitCost: "ต้นทุนต่อชิ้น",
    unitCostHint: "หักหลังค่าธรรมเนียมเพื่อดูกำไรสุทธิ ในโหมดย้อนกลับจะรวมไว้ในราคาขายอัตโนมัติ",
    primaryForward: "เงินสุทธิเข้ากระเป๋า",
    primaryForwardProfit: "กำไรสุทธิเข้ากระเป๋า",
    primaryReverse: "ควรตั้งราคาขายที่",
    primaryReverseMulti: "ราคาขายต่อชิ้น (เพื่อรับสุทธิ {total})",
    totalFeeBadge: "ถูกหัก {rate}",
    marginBadge: "กำไร {rate}",
    lossWarning: "คำเตือน — ค่าธรรมเนียมและต้นทุนสูงกว่าราคาขาย",
    legendKeep: "ของคุณ {pct}%",
    legendPlatform: "แพลตฟอร์ม {pct}%",
    legendProc: "บัตร/รับเงิน {pct}%",
    legendCost: "ต้นทุน {pct}%",
    volumeLabel: "จำนวนชิ้น:",
    saleUnit: "{n} ชิ้น",
    salesUnit: "{n} ชิ้น",
    rowGross: "ราคาขาย",
    rowGrossMulti: "ยอดขายรวม ({n} × {price})",
    rowTotalFees: "ค่าธรรมเนียมรวม",
    rowUnitCost: "ต้นทุน / ค่าโฆษณา",
    rowNet: "เงินสุทธิที่ได้รับ",
    rowProfit: "กำไรสุทธิจริง",
    rowEffective: "อัตราค่าธรรมเนียมจริง",
    rowMargin: "อัตรากำไรสุทธิ",
    btnCopy: "คัดลอกตัวเลข",
    btnShare: "แชร์ลิงก์",
    btnCsv: "CSV",
    copiedBreakdown: "คัดลอกแล้ว!",
    copiedShare: "คัดลอกลิงก์แล้ว!",
    exportedCsv: "บันทึก CSV แล้ว!",
    realityFree: "ยอดขาย 0 ไม่มีค่าธรรมเนียม",
    realityTiny: "ขาย {count} ชิ้น เสียค่าธรรมเนียม {total} — เท่ากับกาแฟประมาณ {coffees} แก้ว",
    realityMid: "ขาย {count} ชิ้น เสียค่าธรรมเนียม {total} — เทียบเท่าทริปเที่ยวสุดสัปดาห์เลยทีเดียว",
    realityBig: "ขาย {count} ชิ้น เสียค่าธรรมเนียม {total} — ซื้อแล็ปท็อปเครื่องใหม่ได้เลย",
    affKicker: "เก็บเงินเข้ากระเป๋าให้มากขึ้นทุกออเดอร์",
    affSave: "เปลี่ยนมาใช้ {altName} ({altLabel}) ช่วยประหยัดได้ {perSale} ต่อชิ้น — ประหยัดเพิ่ม {batch} ทุก {count} ออเดอร์",
    affNeutral: "อยากเริ่มขายแบบไม่มีค่ารายเดือน (0 บาท/เดือน)? ลองดู {altName} ({altLabel} + ค่าบัตร)",
    affFallback: "รับเงินสุทธิมากขึ้นด้วย {altName} (ฟรีรายเดือน, {altLabel})",
    affCta: "ทดลองใช้ Systeme.io ฟรี →",
    affDisclosure: "แจ้งเปิดเผยลิงก์แนะนำ: การสมัครผ่านลิงก์นี้อาจทำให้เราได้รับค่าคอมมิชชันเล็กน้อยโดยไม่มีค่าใช้จ่ายเพิ่มสำหรับคุณ",
    goalTitle: "ต้องขายกี่ชิ้นถึงจะถึงเป้ารายได้ต่อเดือน?",
    goalSub: "ตั้งเป้ายอดสุทธิต่อเดือนเพื่อดูจำนวนออเดอร์ที่ต้องขาย และดูว่ากี่ออเดอร์ที่ต้องจ่ายเป็นค่าธรรมเนียม",
    goalInputLabel: "เป้ายอดสุทธิต่อเดือน",
    goalSalesNeeded: "ยอดขาย / เดือน",
    goalGrossNeeded: "ยอดขายรวม (Gross)",
    goalFeesPaid: "ค่าธรรมเนียม / เดือน",
    goalZeroFeeDiff: "จำนวนชิ้นที่เสียให้ค่าธรรมเนียม",
    goalUnavailable: "กรอกราคาขายที่มีกำไรเป็นบวกเพื่อคำนวณเป้าหมายรายเดือน",
    goalSalesCount: "{n} ชิ้น",
    goalExtraNone: "ไม่เสียเพิ่ม",
    goalExtraMore: "ต้องขายเพิ่ม +{n} ชิ้น เทียบกับ 0%",
    compareTitle: "เจ้าไหนหักน้อยที่สุด?",
    compareSubForward: "เทียบจากยอดขาย {amount}{qty} — คลิกแถบเพื่อสลับได้ทันที",
    compareSubReverse: "เพื่อรับสุทธิ {amount}{qty} — คลิกแถบเพื่อสลับได้ทันที",
    colPlatform: "แพลตฟอร์ม",
    colFormula: "สูตรค่าธรรมเนียม",
    colFees: "ค่าธรรมเนียม",
    colKeep: "รับสุทธิ",
    colCharge: "ราคาขาย",
    colDelta: "ส่วนต่าง",
    tagSelected: "กำลังเลือก",
    tableFootNote: "ตรวจสอบจากหน้าอัตราค่าบริการทางการ (ธ.ค. 2026)",
    taxTitle: "คำนวณภาษีเงินได้อัตราก้าวหน้าและประกันสังคม (2026)",
    taxSub: "เลื่อนรายได้ต่อปี เลือกประเทศและจังหวัด/รัฐ เพื่อดูเงินสุทธิหลังหักภาษี ประกันสังคม และวันอิสรภาพทางภาษี",
    taxCountryLabel: "ประเทศ",
    taxRegionLabel: "จังหวัด / รัฐ / พื้นที่",
    taxIncomeLabel: "รายได้สุทธิต่อปี",
    taxSyncBtn: "ดึงจากเครื่องคิดค่าธรรมเนียม × 12 เดือน",
    taxFreedomLabel: "วันอิสรภาพทางภาษีของคุณ",
    taxFreedomText: "1 ม.ค. → {date}: ทำงานจ่ายภาษีและประกันสังคม หลังจากนั้นคือเงินของคุณทั้งหมด",
    taxFreedomZero: "กรอกรายได้เพื่อดูวันอิสรภาพทางภาษีของคุณ",
    taxMetricNational: "ภาษีเงินได้ส่วนกลาง",
    taxMetricLocal: "ภาษีท้องถิ่น / รัฐ",
    taxMetricInsurance: "ประกันสังคม / สุขภาพ",
    taxMetricTakeHome: "เงินสุทธิจริงหลังหักภาษี",
    taxEffectiveSub: "ภาระรวม {rate}",
    taxBracketsHeading: "ตารางขั้นบันไดภาษีอัตราก้าวหน้า",
    taxColRange: "ช่วงเงินได้สุทธิ",
    taxColRate: "อัตราภาษี",
    taxColStatus: "ขั้นของคุณ",
    taxCurrentBracket: "คุณอยู่ขั้นนี้",
    taxInsuranceHeading: "สรุปประกันสังคมและกองทุนภาคบังคับ (2026)",
    taxSourcesLabel: "แหล่งข้อมูลทางการที่เฝ้าติดตาม (อัปเดต {date}):",
    taxDisclaimer: "เป็นการคำนวณเบื้องต้นสำหรับบุคคลธรรมดา/ฟรีแลนซ์ โปรดตรวจสอบค่าลดหย่อนจริงกับกรมสรรพากรหรือหน่วยงานทางการอีกครั้ง",
    formulaTitle: "เบื้องหลังสูตรคำนวณที่แม่นยำ",
    faqTitle: "คำถามที่พบบ่อย",
    kofiText: "ไม่มีโฆษณา ไม่มีป๊อปอัป ไม่เก็บข้อมูลส่วนตัว หากเครื่องมือนี้ช่วยคุณได้ สามารถเลี้ยงกาแฟเราได้ที่ Ko-fi",
    kofiCta: "สนับสนุนผ่าน Ko-fi",
    footerNote: "พัฒนาและดูแลโดยอิสระ เครื่องหมายการค้าทั้งหมดเป็นของเจ้าของแต่ละราย ใช้เพื่อการประมาณการเท่านั้น",
    errAmount: "กรุณากรอกตัวเลขตั้งแต่ 0 ขึ้นไป",
    errCustom: "กรุณากรอกเปอร์เซ็นต์และค่าธรรมเนียมคงที่ให้ถูกต้อง",
    errPctRange: "อัตราค่าธรรมเนียมรวมต้องน้อยกว่า 100%",
    errFixedNeg: "ค่าธรรมเนียมคงที่ต้องไม่ติดลบ",
    errCostNeg: "ต้นทุนต้องไม่ติดลบ",
    presets: { custom: { name: "กำหนดอัตราเอง", shortName: "กำหนดเอง", platformLabel: "ค่าธรรมเนียมกำหนดเอง", procLabel: "ค่าดำเนินการ", note: "กำหนดเปอร์เซ็นต์และค่าธรรมเนียมคงที่ได้เองตามต้องการ" } },
    addons: {},
    faqs: [
      { q: "คำนวณราคาขายย้อนกลับ (Reverse Price) ทำงานอย่างไร?", a: "ระบบคำนวณจาก (ยอดสุทธิที่ต้องการ + ต้นทุน + ค่าธรรมเนียมคงที่) ÷ (1 − เปอร์เซ็นต์ค่าธรรมเนียม) และตรวจสอบซ้ำเพื่อให้ยอดรับจริงไม่ต่ำกว่าเป้าหมาย" },
      { q: "รองรับภาษีของประเทศไทยและต่างประเทศครบไหม?", a: "รองรับ 16 ประเทศ ครบทั้ง 77 จังหวัดของไทย 47 จังหวัดญี่ปุ่น 50 รัฐสหรัฐฯ 17 เมืองเกาหลี และอีกมากมาย" },
      { q: "ข้อมูลรายได้และราคาขายถูกส่งไปที่เซิร์ฟเวอร์ไหม?", a: "ไม่ครับ การคำนวณทั้งหมดทำงานในเบราว์เซอร์ของคุณ 100% ไม่มีการส่งหรือบันทึกข้อมูลใดๆ" }
    ]
  };

  I18N_MOD.DICT.ar = {
    brandTag: "اعرف صافي ما يصلك فعليًا بعد الضرائب والرسوم.",
    navCalc: "الحاسبة",
    navAbout: "المصادر",
    navPrivacy: "الخصوصية",
    darkMode: "داكن",
    lightMode: "فاتح",
    title: "كم يتبقى في جيبك فعليًا؟",
    lead: "حرّك الشريط، بدّل بين الحساب المباشر والعكسي، وشاهد ما تقتطعه الضرائب والبطاقات والمنصات بدقة.",
    noscript: "يرجى تفعيل JavaScript لاستخدام الحاسبة التفاعلية.",
    modeForward: "السعر ← الصافي",
    modeReverse: "الصافي ← السعر",
    labelPlatform: "اختر المنصة أو وسيلة الدفع",
    labelMarketSearch: "أين تبيع منتجاتك؟",
    marketSearchPlaceholder: "ابحث عن دولة أو خدمة (دبي، الإمارات، Stripe، Tabby، Visa، eBay...)",
    marketAll: "الكل",
    marketCount: "{n} خيار",
    marketNoMatches: "لا توجد دولة أو خدمة مطابقة — امسح البحث أو اختر مخصص.",
    labelCurrency: "العملة",
    labelCustomPct: "النسبة المئوية (%)",
    labelCustomFixed: "الرسوم الثابتة",
    labelAmountForward: "سعر البيع",
    labelAmountReverse: "الصافي المطلوب",
    labelCostToggle: "هل لديك تكلفة منتج أو إعلانات؟",
    labelUnitCost: "التكلفة لكل عملية بيع",
    unitCostHint: "تُخصم بعد الرسوم لحساب الربح الحقيقي، وتُضاف تلقائيًا في الوضع العكسي.",
    primaryForward: "صافي المبلغ في جيبك",
    primaryForwardProfit: "الربح الصافي الحقيقي",
    primaryReverse: "اعرض المنتج بهذا السعر",
    primaryReverseMulti: "السعر للقطعة (لصافي {total})",
    totalFeeBadge: "خصم {rate}",
    marginBadge: "هامش {rate}",
    lossWarning: "تنبيه — الرسوم والتكاليف تستهلك كامل سعر البيع.",
    legendKeep: "لك {pct}%",
    legendPlatform: "المنصة {pct}%",
    legendProc: "البطاقة {pct}%",
    legendCost: "التكلفة {pct}%",
    volumeLabel: "الكمية:",
    saleUnit: "{n} مبيعة",
    salesUnit: "{n} مبيعات",
    rowGross: "سعر البيع",
    rowGrossMulti: "الإجمالي ({n} × {price})",
    rowTotalFees: "إجمالي الرسوم",
    rowUnitCost: "التكلفة / الإعلانات",
    rowNet: "الصافي لك",
    rowProfit: "الربح الصافي",
    rowEffective: "النسبة الفعلية للرسوم",
    rowMargin: "هامش الربح",
    btnCopy: "نسخ الأرقام",
    btnShare: "مشاركة الرابط",
    btnCsv: "CSV",
    copiedBreakdown: "تم النسخ!",
    copiedShare: "تم نسخ الرابط!",
    exportedCsv: "تم حفظ CSV!",
    realityFree: "رسوم صفرية على عملية بيع بقيمة 0.",
    realityTiny: "عند {count} مبيعات تبلغ الرسوم {total} — أي ما يعادل نحو {coffees} أكواب قهوة.",
    realityMid: "عند {count} مبيعات تدفع {total} كرسوم — ما يعادل رحلة نهاية أسبوع جميلة.",
    realityBig: "عند {count} مبيعات تلتهم الرسوم {total} — ثمن جهاز لابتوب جديد!",
    affKicker: "احتفظ بالمزيد من كل عملية بيع",
    affSave: "الانتقال إلى {altName} ({altLabel}) يوفّر {perSale} لكل بيع — أي {batch} إضافية كل {count} مبيعات.",
    affNeutral: "تبحث عن تكلفة شهرية صفرية؟ اطّلع على {altName} ({altLabel} + رسوم البطاقة).",
    affFallback: "احتفظ بمزيد من أرباحك عبر {altName} (مجانًا شهريًا، {altLabel}).",
    affCta: "جرّب Systeme.io مجانًا ←",
    affDisclosure: "إفصاح تسويق بالعمولة: قد نحصل على عمولة بسيطة عند التسجيل عبر هذا الرابط دون أي تكلفة إضافية عليك.",
    goalTitle: "كم مبيعة تحتاج لتحقيق هدفك الشهري؟",
    goalSub: "حدد صافي الدخل الشهري المستهدف وشاهد عدد المبيعات المطلوبة وكم منها يذهب للرسوم.",
    goalInputLabel: "الهدف الشهري الصافي",
    goalSalesNeeded: "المبيعات / شهريًا",
    goalGrossNeeded: "إجمالي الإيرادات",
    goalFeesPaid: "الرسوم شهريًا",
    goalZeroFeeDiff: "مبيعات تذهب للرسوم",
    goalUnavailable: "أدخل سعرًا يترك صافيًا موجبًا لحساب الهدف الشهري.",
    goalSalesCount: "{n} مبيعة",
    goalExtraNone: "لا هدر إضافي",
    goalExtraMore: "+{n} إضافية مقارنة بـ 0%",
    compareTitle: "من يقتطع النسبة الأقل؟",
    compareSubForward: "على مبيعة بقيمة {amount}{qty} — اضغط أي شريط للتبديل",
    compareSubReverse: "لتحقيق صافي {amount}{qty} — اضغط أي شريط للتبديل",
    colPlatform: "المنصة",
    colFormula: "المعادلة",
    colFees: "الرسوم",
    colKeep: "الصافي",
    colCharge: "سعر البيع",
    colDelta: "الفرق",
    tagSelected: "نشط",
    tableFootNote: "تم التحقق من صفحات الأسعار الرسمية (ديسمبر 2026).",
    taxTitle: "حاسبة الضرائب التصاعدية والتأمين الإلزامي (2026)",
    taxSub: "اختر الدولة والإمارة/الولاية وحرّك دخلك السنوي لمعرفة صافي الدخل الحقيقي والتأمين الإلزامي ويوم التحرر الضريبي.",
    taxCountryLabel: "الدولة",
    taxRegionLabel: "الإمارة / الولاية / المنطقة",
    taxIncomeLabel: "صافي الدخل السنوي",
    taxSyncBtn: "استيراد من الحاسبة × 12 شهرًا",
    taxFreedomLabel: "يوم التحرر الضريبي الخاص بك",
    taxFreedomText: "1 يناير ← {date}: عمل لسداد الضرائب والتأمين، وما بعده لك بالكامل.",
    taxFreedomZero: "أدخل دخلك السنوي لعرض يوم التحرر الضريبي.",
    taxMetricNational: "الضريبة الوطنية",
    taxMetricLocal: "الضريبة المحلية / الإقليمية",
    taxMetricInsurance: "التأمين والضمان الاجتماعي",
    taxMetricTakeHome: "الصافي الحقيقي",
    taxEffectiveSub: "إجمالي العبء {rate}",
    taxBracketsHeading: "جدول الشرائح الضريبية التصاعدية",
    taxColRange: "الشريحة الخاضعة للضريبة",
    taxColRate: "النسبة",
    taxColStatus: "موقعك",
    taxCurrentBracket: "شريحتك الحالية",
    taxInsuranceHeading: "ملخص التأمين الصحي والتقاعد الإلزامي (2026)",
    taxSourcesLabel: "المصادر الحكومية المراقَبة (تم التحقق {date}):",
    taxDisclaimer: "تقدير سريع للتخطيط الفردي والعمل الحر. يرجى دائمًا مراجعة الجهات الضريبية الرسمية للتأكد.",
    formulaTitle: "المعادلات الرياضية الدقيقة",
    faqTitle: "أسئلة سريعة",
    kofiText: "بدون إعلانات أو نوافذ منبثقة أو تتبع. إذا وفّرت لك الأداة وقتك يمكنك دعمنا بفنجان قهوة على Ko-fi.",
    kofiCta: "ادعمنا على Ko-fi",
    footerNote: "أداة مستقلة. جميع العلامات التجارية مملوكة لأصحابها. تقديرات استرشادية فقط.",
    errAmount: "أدخل رقمًا يساوي 0 أو أكثر.",
    errCustom: "أدخل أرقامًا صحيحة للنسبة والرسوم الثابتة.",
    errPctRange: "يجب أن تكون النسبة المئوية الإجمالية أقل من 100%.",
    errFixedNeg: "لا يمكن أن تكون الرسوم الثابتة سالبة.",
    errCostNeg: "لا يمكن أن تكون التكلفة سالبة.",
    presets: { custom: { name: "نسبة مخصصة", shortName: "مخصص", platformLabel: "رسوم مخصصة", procLabel: "معالجة الدفع", note: "أدخل أي نسبة مئوية ورسوم ثابتة تريدها." } },
    addons: {},
    faqs: [
      { q: "هل توجد ضريبة دخل شخصي في دبي والإمارات؟", a: "ضريبة الدخل الشخصي في جميع إمارات الدولة الـ 7 هي 0%، مع إلزامية التأمين الصحي في دبي وأبوظبي." },
      { q: "كيف يعمل الحساب العكسي للسعر؟", a: "تحسب الأداة (الصافي المطلوب + التكلفة + الرسوم الثابتة) ÷ (1 − نسبة الرسوم) وتتحقق منه لأقرب فلس/سنت." },
      { q: "هل يتم إرسال أرقامي لأي خادم؟", a: "لا، جميع الحسابات تعمل محليًا داخل متصفحك بنسبة 100% دون تتبع أو إعلانات." }
    ]
  };

  // 2. Add PT / TH / AR names to ALL 16 countries in TAX_DATA
  if (TAX && TAX.COUNTRIES) {
    TAX.LANG_TO_COUNTRY.pt = "PT";
    TAX.LANG_TO_COUNTRY.th = "TH";
    TAX.LANG_TO_COUNTRY.ar = "AE";

    var extraCountryNames = {
      US: { pt: "Estados Unidos (2026)", th: "สหรัฐอเมริกา (2026)", ar: "الولايات المتحدة (2026)" },
      JP: { pt: "Japão (2026)", th: "ญี่ปุ่น (2026)", ar: "اليابان (2026)" },
      GB: { pt: "Reino Unido (2026–27)", th: "สหราชอาณาจักร (2026–27)", ar: "المملكة المتحدة (2026–27)" },
      AU: { pt: "Austrália (2026–27)", th: "ออสเตรเลีย (2026–27)", ar: "أستراليا (2026–27)" },
      NZ: { pt: "Nova Zelândia (2026–27)", th: "นิวซีแลนด์ (2026–27)", ar: "نيوزيلندا (2026–27)" },
      CA: { pt: "Canadá (2026)", th: "แคนาดา (2026)", ar: "كندا (2026)" },
      SG: { pt: "Singapura (2026)", th: "สิงคโปร์ (2026)", ar: "سنغافورة (2026)" },
      AE: { pt: "Dubai / EAU (2026)", th: "ดูไบ / ยูเออี (2026)", ar: "دبي / الإمارات (2026)" },
      CH: { pt: "Suíça (2026)", th: "สวิตเซอร์แลนด์ (2026)", ar: "سويسرا (2026)" },
      DE: { pt: "Alemanha (2026)", th: "เยอรมนี (2026)", ar: "ألمانيا (2026)" },
      FR: { pt: "França (2026)", th: "ฝรั่งเศส (2026)", ar: "فرنسا (2026)" },
      ES: { pt: "Espanha (2026)", th: "สเปน (2026)", ar: "إسبانيا (2026)" },
      IT: { pt: "Itália (2026)", th: "อิตาลี (2026)", ar: "إيطاليا (2026)" },
      PT: { pt: "Portugal (2026)", th: "โปรตุเกส (2026)", ar: "البرتغال (2026)" },
      KR: { pt: "Coreia do Sul (2026)", th: "เกาหลีใต้ (2026)", ar: "كوريا الجنوبية (2026)" },
      TH: { pt: "Tailândia (2026)", th: "ประเทศไทย (2026)", ar: "تايلاند (2026)" }
    };
    var codes = Object.keys(extraCountryNames);
    for (var ci = 0; ci < codes.length; ci++) {
      var cc = codes[ci];
      if (TAX.COUNTRIES[cc] && TAX.COUNTRIES[cc].name) {
        TAX.COUNTRIES[cc].name.pt = extraCountryNames[cc].pt;
        TAX.COUNTRIES[cc].name.th = extraCountryNames[cc].th;
        TAX.COUNTRIES[cc].name.ar = extraCountryNames[cc].ar;
      }
    }
  }

  // 3. Complete 10-Language Dynamic Localization Engine (ZERO mixed languages!)
  var UI_TOKENS = {
    en: {
      docTitle: "TakeHome. — 16-Country Tax, Insurance & 81-Platform Fee Calculator",
      platformNone: "Platform fee (none)",
      procIncluded: "Payment processing (included)",
      platformFeeFmt: "{name} fee ({rate})",
      procFeeFmt: "{name} processing ({rate})",
      presetNoteDirect: "Direct checkout / payment processing: {formula}.",
      presetNoteMarket: "Marketplace / platform fee: {formula}.",
      formulaBody: "Forward (Pocket & Profit):\n  Total Fee  = round(Price * Platform% + PlatformFixed) + round(Price * Proc% + ProcFixed)\n  Net Profit = Price - Total Fee - UnitCost\n\nReverse (Listing Price to Pocket a Target Amount):\n  Listing Price = (Target Net + UnitCost + PlatformFixed + ProcFixed) / (1 - Platform% - Proc%)\n  (Verified to the exact cent so your take-home meets or exceeds your target)",
      regFlatZero: "0% local/state personal income tax — national progressive brackets apply.",
      regFlatRate: "Regional / local tax rate approx. {pct}% on top of national tax.",
      regProg: "Progressive regional / provincial income tax brackets apply in addition to federal tax.",
      regPctNat: "Local income tax = {pct}% of national income tax.",
      regFixed: "Estimated municipal business levy (CFE): {amt}/yr.",
      regFixedDisc: "Overseas regional statutory income tax reduction (-{disc}%) + est. CFE {amt}/yr.",
      regDiscount: "Regional statutory income tax reduction (-{disc}% off national scale).",
      regOverride: "Dedicated regional progressive tax schedule applies here.",
      regJp: "Inhabitant tax {res}% + ¥{fixed} levy · Est. municipal NHI ~{nhi}%",
      regDe0: "0% Church Tax (non-member); freelancers exempt from municipal trade tax.",
      regDeChurch: "{pct}% Church Tax (Kirchensteuer) applied on income tax.",
      regAe: "0% personal income tax · Mandatory private health insurance estimate included."
    },
    ja: {
      docTitle: "TakeHome. — 16カ国の税金・保険＆81決済の手数料・逆算計算機",
      platformNone: "プラットフォーム利用料（0%）",
      procIncluded: "決済手数料（込み）",
      platformFeeFmt: "{name} 販売手数料（{rate}）",
      procFeeFmt: "{name} 決済手数料（{rate}）",
      presetNoteDirect: "直接決済・カード/QR処理の標準料率：{formula}",
      presetNoteMarket: "プラットフォーム / マーケットプレイス手数料：{formula}",
      formulaBody: "順算（売値 → 手取り・利益）：\n  合計手数料 = 丸め(売値 × プラットフォーム% + 固定費) + 丸め(売値 × 決済% + 固定費)\n  最終利益   = 売値 - 合計手数料 - 原価/広告費\n\n逆算（希望手取り → 設定すべき売値）：\n  設定売値   = (希望手取り + 原価 + 固定費合計) ÷ (1 - 手数料率合計)\n  ※1円・1セント単位で検算し、目標手取りを下回らない売値を算出します",
      regFlatZero: "州税・地方所得税 0%（国の累進所得税のみ適用）",
      regFlatRate: "地域・州の追加税率 約{pct}%（国税に加えて課税）",
      regProg: "連邦税に加えて、この州・地域独自の累進地方税が適用されます",
      regPctNat: "地方所得税 = 国税（総合所得税）の {pct}%",
      regFixed: "市町村事業税（CFE）目安：年額 {amt}",
      regFixedDisc: "海外県特例：所得税 -{disc}% 減税 ＋ CFE目安 年額 {amt}",
      regDiscount: "地域特例：国税テーブルから -{disc}% 軽減",
      regOverride: "この地域独自の累進課税テーブルが適用されます",
      regJp: "住民税 {res}% ＋ 均等割 ¥{fixed} ／ 自治体国保 目安 約{nhi}%",
      regDe0: "教会税 0%（非加入）・フリーランス（Freiberufler）は営業税免除",
      regDeChurch: "教会税（Kirchensteuer）{pct}% を所得税に加算",
      regAe: "個人所得税 0%（全首長国共通）・必須医療保険の年額目安を反映"
    },
    de: {
      docTitle: "TakeHome. — 16-Länder Steuer-, Versicherungs- & 81-Zahlungsgebühren-Rechner",
      platformNone: "Plattformgebühr (0%)",
      procIncluded: "Zahlungsabwicklung (inklusive)",
      platformFeeFmt: "{name} Gebühr ({rate})",
      procFeeFmt: "{name} Abwicklung ({rate})",
      presetNoteDirect: "Direkte Zahlungsabwicklung: {formula}.",
      presetNoteMarket: "Marktplatz- / Plattformgebühr: {formula}.",
      formulaBody: "Vorwärts (Preis → Netto & Gewinn):\n  Gesamtgebühr = runden(Preis * Plattform% + Fix) + runden(Preis * Zahlung% + Fix)\n  Reingewinn   = Preis - Gesamtgebühr - Stückkosten\n\nRückwärts (Wunsch-Netto → Verkaufspreis):\n  Verkaufspreis = (Wunsch-Netto + Kosten + Fixgebühren) / (1 - Prozentgebühren)\n  (Auf den Cent genau gegengeprüft)",
      regFlatZero: "0 % regionale Einkommensteuer — es gilt der nationale Tarif.",
      regFlatRate: "Regionale / kommunale Steuer ca. {pct} % zusätzlich zur Bundessteuer.",
      regProg: "Zusätzlicher progressiver Regional-/Provinztarif zur Bundessteuer.",
      regPctNat: "Lokale Einkommensteuer = {pct} % der nationalen Einkommensteuer.",
      regFixed: "Geschätzte kommunale Gewerbesteuer (CFE): {amt}/Jahr.",
      regFixedDisc: "Übersee-Steuerermäßigung (-{disc} % ESt) + gesch. CFE {amt}/Jahr.",
      regDiscount: "Regionale Steuerermäßigung (-{disc} % auf nationalen Tarif).",
      regOverride: "Hier gilt eine eigene regionale progressive Steuertabelle.",
      regJp: "Einwohnersteuer {res} % + ¥{fixed} · gesch. kommunale KV ~{nhi} %",
      regDe0: "0 % Kirchensteuer (konfessionslos); Freiberufler ohne Gewerbesteuer.",
      regDeChurch: "{pct} % Kirchensteuer auf die Einkommensteuer.",
      regAe: "0 % persönliche Einkommensteuer · Pflicht-Krankenversicherung geschätzt."
    },
    ko: {
      docTitle: "TakeHome. — 16개국 세금·사회보험 & 81개 결제·마켓 수수료 계산기",
      platformNone: "플랫폼 수수료 (0%)",
      procIncluded: "결제 대행 수수료 (포함)",
      platformFeeFmt: "{name} 판매수수료 ({rate})",
      procFeeFmt: "{name} 결제수수료 ({rate})",
      presetNoteDirect: "직접 결제 / 카드·간편결제 표준 수수료: {formula}",
      presetNoteMarket: "마켓플레이스 / 플랫폼 수수료: {formula}",
      formulaBody: "정산 (판매가 → 실수령·순이익):\n  총 수수료 = 반올림(판매가 × 플랫폼% + 고정비) + 반올림(판매가 × 결제% + 고정비)\n  순이익    = 판매가 - 총 수수료 - 원가/광고비\n\n역산 (목표 실수령 → 권장 판매가):\n  권장 판매가 = (목표 실수령 + 원가 + 고정 수수료 합계) ÷ (1 - 수수료율 합계)\n  (1원/1센트 단위까지 검산하여 목표액 이상 보장)",
      regFlatZero: "지방·주 소득세 0% (국가 누진세율만 적용)",
      regFlatRate: "지역·주 추가 세율 약 {pct}% (국세 외 추가)",
      regProg: "연방세 외에 해당 주·지역 고유의 누진 지방세가 적용됩니다.",
      regPctNat: "지방소득세 = 종합소득세(국세)의 {pct}%",
      regFixed: "시·구 사업세(CFE) 예상치: 연 {amt}",
      regFixedDisc: "해외령 특례: 소득세 -{disc}% 감면 + CFE 연 {amt}",
      regDiscount: "지역 특례: 국세 기준 -{disc}% 감면 적용",
      regOverride: "해당 지역 전용 누진세율표가 적용됩니다.",
      regJp: "주민세 {res}% + 균등할 ¥{fixed} · 지자체 국민건강보험 약 {nhi}%",
      regDe0: "교회세 0% (비가입) · 프리랜서 영업세 면제",
      regDeChurch: "소득세에 교회세(Kirchensteuer) {pct}% 가산",
      regAe: "개인소득세 0% · 의무 민간 의료보험 예상액 반영"
    },
    es: {
      docTitle: "TakeHome. — Impuestos en 16 Países, Seguros y 81 Plataformas de Pago",
      platformNone: "Comisión de plataforma (0%)",
      procIncluded: "Procesamiento de pago (incluido)",
      platformFeeFmt: "Comisión {name} ({rate})",
      procFeeFmt: "Pago {name} ({rate})",
      presetNoteDirect: "Procesamiento directo / tarjeta o cartera: {formula}.",
      presetNoteMarket: "Comisión de plataforma / marketplace: {formula}.",
      formulaBody: "Directo (Precio → Neto y Beneficio):\n  Comisión total = redondeo(Precio * Plataforma% + Fijo) + redondeo(Precio * Pago% + Fijo)\n  Beneficio neto = Precio - Comisión total - Coste unitario\n\nInverso (Neto objetivo → Precio a cobrar):\n  Precio = (Neto objetivo + Coste + Fijos) / (1 - Porcentaje total)\n  (Verificado al céntimo exacto)",
      regFlatZero: "0 % de impuesto regional/estatal — se aplica solo la escala nacional.",
      regFlatRate: "Recargo regional/estatal aprox. del {pct} % sobre el tramo nacional.",
      regProg: "Se aplican tramos regionales/estatales progresivos además del impuesto federal.",
      regPctNat: "Impuesto local = {pct} % del impuesto nacional sobre la renta.",
      regFixed: "Cuota municipal estimada (CFE): {amt}/año.",
      regFixedDisc: "Reducción fiscal ultramar (-{disc} % IR) + CFE aprox. {amt}/año.",
      regDiscount: "Reducción regional estatutaria (-{disc} % sobre la escala nacional).",
      regOverride: "Se aplica una escala progresiva regional propia.",
      regJp: "Impuesto residencial {res} % + ¥{fixed} · Seguro médico municipal ~{nhi} %",
      regDe0: "0 % impuesto eclesiástico (no miembro); autónomos exentos de Gewerbesteuer.",
      regDeChurch: "Impuesto eclesiástico ({pct} %) sobre el impuesto sobre la renta.",
      regAe: "0 % impuesto personal sobre la renta · Seguro médico obligatorio estimado."
    },
    it: {
      docTitle: "TakeHome. — Tasse in 16 Paesi, Contributi e 81 Sistemi di Pagamento",
      platformNone: "Commissione piattaforma (0%)",
      procIncluded: "Elaborazione pagamento (inclusa)",
      platformFeeFmt: "Commissione {name} ({rate})",
      procFeeFmt: "Pagamento {name} ({rate})",
      presetNoteDirect: "Pagamento diretto / carta o wallet: {formula}.",
      presetNoteMarket: "Commissione piattaforma / marketplace: {formula}.",
      formulaBody: "Diretto (Prezzo → Netto e Profitto):\n  Commissione = arrotonda(Prezzo * Piattaforma% + Fisso) + arrotonda(Prezzo * Pagamento% + Fisso)\n  Profitto    = Prezzo - Commissione - Costo unitario\n\nInverso (Netto desiderato → Prezzo di vendita):\n  Prezzo = (Netto desiderato + Costi + Fissi) / (1 - Percentuale totale)\n  (Verificato al centesimo)",
      regFlatZero: "0 % addizionale regionale/locale — si applica solo la scala nazionale.",
      regFlatRate: "Addizionale regionale/comunale stimata ~{pct} % oltre all'imposta nazionale.",
      regProg: "Si applicano scaglioni regionali/statali progressivi oltre all'imposta federale.",
      regPctNat: "Imposta locale = {pct} % dell'imposta nazionale sul reddito.",
      regFixed: "Imposta municipale stimata (CFE): {amt}/anno.",
      regFixedDisc: "Riduzione fiscale d'oltremare (-{disc} %) + CFE stimata {amt}/anno.",
      regDiscount: "Riduzione regionale (-{disc} % sulla scala nazionale).",
      regOverride: "Si applica una tabella progressiva regionale dedicata.",
      regJp: "Imposta residenziale {res} % + ¥{fixed} · Sanità municipale ~{nhi} %",
      regDe0: "0 % tassa ecclesiastica (non iscritto); liberi professionisti esenti da Gewerbesteuer.",
      regDeChurch: "Tassa ecclesiastica ({pct} %) sull'imposta sul reddito.",
      regAe: "0 % imposta personale sul reddito · Assicurazione sanitaria obbligatoria stimata."
    },
    fr: {
      docTitle: "TakeHome. — Impôts 16 Pays, Cotisations & 81 Solutions de Paiement",
      platformNone: "Commission plateforme (0 %)",
      procIncluded: "Frais de paiement (inclus)",
      platformFeeFmt: "Commission {name} ({rate})",
      procFeeFmt: "Paiement {name} ({rate})",
      presetNoteDirect: "Encaissement direct / carte ou wallet : {formula}.",
      presetNoteMarket: "Commission plateforme / marketplace : {formula}.",
      formulaBody: "Direct (Prix → Net et Bénéfice) :\n  Frais totaux = arrondi(Prix * Plateforme% + Fixe) + arrondi(Prix * Paiement% + Fixe)\n  Bénéfice net = Prix - Frais totaux - Coût unitaire\n\nInversé (Net souhaité → Prix à afficher) :\n  Prix = (Net souhaité + Coûts + Frais fixes) / (1 - Pourcentage total)\n  (Vérifié au centime près)",
      regFlatZero: "0 % d'impôt régional/local — barème national uniquement.",
      regFlatRate: "Impôt régional/cantonal estimé à ~{pct} % en plus de l'impôt national.",
      regProg: "Barème progressif provincial/étatique appliqué en plus de l'impôt fédéral.",
      regPctNat: "Impôt local = {pct} % de l'impôt national sur le revenu.",
      regFixed: "CFE municipale estimée : {amt}/an.",
      regFixedDisc: "Abattement Outre-mer (-{disc} % sur l'IR) + CFE estimée {amt}/an.",
      regDiscount: "Réduction régionale statutaire (-{disc} % sur le barème national).",
      regOverride: "Barème progressif régional spécifique applicable ici.",
      regJp: "Taxe de résidence {res} % + ¥{fixed} · Assurance santé municipale ~{nhi} %",
      regDe0: "0 % impôt ecclésiastique ; professions libérales exonérées de Gewerbesteuer.",
      regDeChurch: "Impôt ecclésiastique ({pct} %) appliqué sur l'impôt sur le revenu.",
      regAe: "0 % d'impôt sur le revenu personnel · Assurance santé obligatoire estimée."
    },
    pt: {
      docTitle: "TakeHome. — Impostos em 16 Países, Segurança Social e 81 Pagamentos",
      platformNone: "Taxa de plataforma (0%)",
      procIncluded: "Processamento (incluído)",
      platformFeeFmt: "Taxa {name} ({rate})",
      procFeeFmt: "Processamento {name} ({rate})",
      presetNoteDirect: "Pagamento direto / cartão ou carteira: {formula}.",
      presetNoteMarket: "Comissão de plataforma / marketplace: {formula}.",
      formulaBody: "Direto (Preço → Líquido e Lucro):\n  Taxa total = arred(Preço * Plataforma% + Fixo) + arred(Preço * Pagamento% + Fixo)\n  Lucro real = Preço - Taxa total - Custo unitário\n\nInverso (Líquido desejado → Preço de venda):\n  Preço = (Líquido desejado + Custos + Fixos) / (1 - Percentagem total)\n  (Verificado ao cêntimo exato)",
      regFlatZero: "0% de imposto regional/local — aplica-se a tabela nacional.",
      regFlatRate: "Imposto regional/local aprox. de {pct}% além do imposto nacional.",
      regProg: "Aplicam-se escalões progressivos regionais/estaduais além do imposto federal.",
      regPctNat: "Imposto local = {pct}% do imposto nacional sobre o rendimento.",
      regFixed: "Taxa municipal estimada (CFE): {amt}/ano.",
      regFixedDisc: "Redução ultramarina (-{disc}% no IR) + CFE est. {amt}/ano.",
      regDiscount: "Redução regional no IRS (-{disc}% face à tabela do Continente).",
      regOverride: "Aplica-se uma tabela progressiva regional própria.",
      regJp: "Imposto local {res}% + ¥{fixed} · Seguro de saúde municipal ~{nhi}%",
      regDe0: "0% imposto eclesiástico; profissionais liberais isentos de Gewerbesteuer.",
      regDeChurch: "Imposto eclesiástico ({pct}%) aplicado sobre o imposto de rendimento.",
      regAe: "0% imposto pessoal sobre o rendimento · Seguro de saúde obrigatório estimado."
    },
    th: {
      docTitle: "TakeHome. — คำนวณภาษี 16 ประเทศ ประกันสังคม และค่าธรรมเนียม 81 ช่องทาง",
      platformNone: "ค่าธรรมเนียมแพลตฟอร์ม (0%)",
      procIncluded: "ค่าดำเนินการชำระเงิน (รวมแล้ว)",
      platformFeeFmt: "ค่าธรรมเนียม {name} ({rate})",
      procFeeFmt: "ค่าประมวลผล {name} ({rate})",
      presetNoteDirect: "รับชำระเงินตรง / บัตรหรือวอลเล็ต: {formula}",
      presetNoteMarket: "ค่าธรรมเนียมแพลตฟอร์ม / มาร์เก็ตเพลส: {formula}",
      formulaBody: "คำนวณตรง (ราคาขาย → เงินสุทธิและกำไร):\n  ค่าธรรมเนียมรวม = ปัดเศษ(ราคา × แพลตฟอร์ม% + คงที่) + ปัดเศษ(ราคา × บัตร% + คงที่)\n  กำไรสุทธิ       = ราคาขาย - ค่าธรรมเนียมรวม - ต้นทุนต่อชิ้น\n\nคำนวณย้อนกลับ (ยอดสุทธิที่ต้องการ → ราคาขาย):\n  ราคาขาย = (ยอดสุทธิที่ต้องการ + ต้นทุน + ค่าธรรมเนียมคงที่รวม) ÷ (1 - เปอร์เซ็นต์รวม)",
      regFlatZero: "ภาษีท้องถิ่น/รัฐ 0% (คิดเฉพาะภาษีเงินได้อัตราก้าวหน้าส่วนกลาง)",
      regFlatRate: "ภาษีรัฐ/ท้องถิ่นเพิ่มประมาณ {pct}% จากภาษีส่วนกลาง",
      regProg: "มีตารางภาษีอัตราก้าวหน้าระดับรัฐ/มณฑลเพิ่มเติมจากภาษีรัฐบาลกลาง",
      regPctNat: "ภาษีท้องถิ่น = {pct}% ของภาษีเงินได้ส่วนกลาง",
      regFixed: "ภาษีธุรกิจท้องถิ่น (CFE) ประมาณ {amt}/ปี",
      regFixedDisc: "ลดหย่อนภาษีดินแดนโพ้นทะเล -{disc}% + CFE ประมาณ {amt}/ปี",
      regDiscount: "ส่วนลดภาษีประจำภูมิภาค (-{disc}% จากอัตราปกติ)",
      regOverride: "ใช้อัตราภาษีอัตราก้าวหน้าเฉพาะของภูมิภาคนี้",
      regJp: "ภาษีท้องถิ่น {res}% + ¥{fixed} · ประกันสุขภาพเทศบาลประมาณ {nhi}%",
      regDe0: "ภาษีคริสตจักร 0% · ฟรีแลนซ์ได้รับการยกเว้นภาษีการค้า",
      regDeChurch: "บวกภาษีคริสตจักร (Kirchensteuer) {pct}% ของภาษีเงินได้",
      regAe: "ภาษีเงินได้บุคคลธรรมดา 0% · รวมประมาณการประกันสุขภาพภาคบังคับ"
    },
    ar: {
      docTitle: "TakeHome. — حاسبة ضرائب 16 دولة والتأمين و81 وسيلة دفع ومنصة",
      platformNone: "عمولة المنصة (0%)",
      procIncluded: "معالجة الدفع (مشمولة)",
      platformFeeFmt: "عمولة {name} ({rate})",
      procFeeFmt: "رسوم {name} ({rate})",
      presetNoteDirect: "معالجة دفع مباشرة / بطاقة أو محفظة: {formula}.",
      presetNoteMarket: "عمولة منصة / سوق إلكتروني: {formula}.",
      formulaBody: "الحساب المباشر (السعر ← الصافي والربح):\n  إجمالي الرسوم = تقريب(السعر × عمولة المنصة% + الثابت) + تقريب(السعر × البطاقة% + الثابت)\n  الربح الصافي  = السعر - إجمالي الرسوم - التكلفة\n\nالحساب العكسي (الصافي المطلوب ← سعر البيع):\n  سعر البيع = (الصافي المطلوب + التكلفة + الرسوم الثابتة) ÷ (1 - مجموع النسب)",
      regFlatZero: "ضريبة دخل إقليمية/محلية 0% — تُطبّق الشرائح الوطنية فقط.",
      regFlatRate: "ضريبة إقليمية/محلية تقارب {pct}% فوق الضريبة الوطنية.",
      regProg: "تُطبّق شرائح ضريبية إقليمية تصاعدية بالإضافة إلى الضريبة الفيدرالية.",
      regPctNat: "الضريبة المحلية = {pct}% من ضريبة الدخل الوطنية.",
      regFixed: "ضريبة الأعمال البلدية التقديرية (CFE): {amt}/سنويًا.",
      regFixedDisc: "تخفيض ضريبي لأقاليم ما وراء البحار (-{disc}%) + CFE تقديري {amt}/سنويًا.",
      regDiscount: "تخفيض إقليمي قانوني (-{disc}% من الجدول الوطني).",
      regOverride: "يُطبّق هنا جدول شرائح ضريبية إقليمي خاص.",
      regJp: "ضريبة الإقامة {res}% + ¥{fixed} · التأمين الصحي البلدي ~{nhi}%",
      regDe0: "ضريبة كنيسة 0% · المستقلون معفون من الضريبة التجارية.",
      regDeChurch: "تُضاف ضريبة الكنيسة ({pct}%) على ضريبة الدخل.",
      regAe: "ضريبة الدخل الشخصي 0% · يشمل تقدير التأمين الصحي الإلزامي."
    }
  };

  // Localized short display names for Japan/Korea-specific services when viewed in other languages
  var PRESET_NAMES = {
    mercari_jp: { en: "Mercari (JP)", ja: "メルカリ", de: "Mercari (JP)", ko: "메르카리 (JP)", es: "Mercari (JP)", it: "Mercari (JP)", fr: "Mercari (JP)", pt: "Mercari (JP)", th: "Mercari (ญี่ปุ่น)", ar: "ميركاري (اليابان)" },
    yahoo_fleamarket_jp: { en: "Yahoo! Flea Market", ja: "Yahoo!フリマ", de: "Yahoo! Flohmarkt (JP)", ko: "야후 플리마켓 (JP)", es: "Yahoo! Flea Market", it: "Yahoo! Flea Market", fr: "Yahoo! Flea Market", pt: "Yahoo! Flea Market", th: "Yahoo! Flea Market", ar: "ياهو فلي ماركت (اليابان)" },
    yahoo_auctions_jp: { en: "Yahoo! Auctions JP", ja: "ヤフオク!", de: "Yahoo! Auctions JP", ko: "야후 옥션 (JP)", es: "Yahoo! Auctions JP", it: "Yahoo! Auctions JP", fr: "Yahoo! Auctions JP", pt: "Yahoo! Auctions JP", th: "Yahoo! Auctions ญี่ปุ่น", ar: "مزادات ياهو (اليابان)" },
    rakuma_jp: { en: "Rakuten Rakuma", ja: "楽天ラクマ", de: "Rakuten Rakuma", ko: "라쿠텐 라쿠마", es: "Rakuten Rakuma", it: "Rakuten Rakuma", fr: "Rakuten Rakuma", pt: "Rakuten Rakuma", th: "Rakuten Rakuma", ar: "راكوتين راكوما" },
    minne_jp: { en: "minne / Creema", ja: "minne / Creema", de: "minne / Creema", ko: "minne / Creema", es: "minne / Creema", it: "minne / Creema", fr: "minne / Creema", pt: "minne / Creema", th: "minne / Creema", ar: "minne / Creema" },
    stores_jp: { en: "STORES (Free)", ja: "STORES（フリー）", de: "STORES (Gratis)", ko: "STORES (무료)", es: "STORES (Gratis)", it: "STORES (Gratis)", fr: "STORES (Gratuit)", pt: "STORES (Grátis)", th: "STORES (ฟรี)", ar: "STORES (مجاني)" },
    note_jp: { en: "note (JP Creator)", ja: "note（記事販売）", de: "note (JP Creator)", ko: "note (일본 콘텐츠)", es: "note (Creadores JP)", it: "note (Creator JP)", fr: "note (Créateurs JP)", pt: "note (Criadores JP)", th: "note (คอนเทนต์ญี่ปุ่น)", ar: "note (اليابان)" },
    rakutenpay_jp: { en: "Rakuten Pay", ja: "楽天ペイ", de: "Rakuten Pay", ko: "라쿠텐 페이", es: "Rakuten Pay", it: "Rakuten Pay", fr: "Rakuten Pay", pt: "Rakuten Pay", th: "Rakuten Pay", ar: "راكوتين باي" },
    dbarai_jp: { en: "d-Barai / au PAY", ja: "d払い / au PAY", de: "d-Barai / au PAY", ko: "d바라이 / au PAY", es: "d-Barai / au PAY", it: "d-Barai / au PAY", fr: "d-Barai / au PAY", pt: "d-Barai / au PAY", th: "d-Barai / au PAY", ar: "d-Barai / au PAY" },
    suica_ic_jp: { en: "Suica / Transit IC", ja: "Suica / 交通系IC", de: "Suica / ÖPNV-IC", ko: "스이카 / 교통카드 IC", es: "Suica / IC Transporte", it: "Suica / IC Trasporti", fr: "Suica / IC Transport", pt: "Suica / Cartão IC", th: "Suica / บัตรโดยสาร IC", ar: "سويكا / بطاقات النقل" },
    airpay_jp: { en: "AirPAY / Square JP", ja: "Airペイ / Square JP", de: "AirPAY / Square JP", ko: "에어페이 / Square JP", es: "AirPAY / Square JP", it: "AirPAY / Square JP", fr: "AirPAY / Square JP", pt: "AirPAY / Square JP", th: "AirPAY / Square ญี่ปุ่น", ar: "AirPAY / Square اليابان" },
    card_unionpay: { en: "UnionPay", ja: "UnionPay（銀聯）", de: "UnionPay", ko: "유니온페이 (은련)", es: "UnionPay", it: "UnionPay", fr: "UnionPay", pt: "UnionPay", th: "UnionPay (ยูเนี่ยนเพย์)", ar: "يونيون باي (UnionPay)" },
    coupang_kr: { en: "Coupang (KR)", ja: "Coupang（韓国）", de: "Coupang (KR)", ko: "쿠팡 (Coupang)", es: "Coupang (Corea)", it: "Coupang (Corea)", fr: "Coupang (Corée)", pt: "Coupang (Coreia)", th: "Coupang (เกาหลี)", ar: "كوبانغ (كوريا)" },
    toss_kr_micro: { en: "Toss Payments (Micro)", ja: "Toss Payments（小規模）", de: "Toss Payments (Klein)", ko: "토스페이먼츠 (영세)", es: "Toss Payments (Micro)", it: "Toss Payments (Micro)", fr: "Toss Payments (Micro)", pt: "Toss Payments (Micro)", th: "Toss Payments (รายย่อย)", ar: "Toss Payments (صغير)" },
    toss_kr_std: { en: "Toss Payments (Std)", ja: "Toss Payments（一般）", de: "Toss Payments (Std)", ko: "토스페이먼츠 (일반)", es: "Toss Payments (Estándar)", it: "Toss Payments (Std)", fr: "Toss Payments (Std)", pt: "Toss Payments (Padrão)", th: "Toss Payments (ทั่วไป)", ar: "Toss Payments (قياسي)" },
    naver_smartstore_kr: { en: "Naver SmartStore", ja: "Naverスマートストア", de: "Naver SmartStore", ko: "네이버 스마트스토어", es: "Naver SmartStore", it: "Naver SmartStore", fr: "Naver SmartStore", pt: "Naver SmartStore", th: "Naver SmartStore", ar: "نيفر سمارت ستور" }
  };

  // Universal add-on phrase translator across all 10 languages
  var ADDON_TEMPLATES = {
    intl: { en: "International / cross-border", ja: "海外カード / 越境決済", de: "Auslandskarte / grenzüberschreitend", ko: "해외 카드 / 크로스보더", es: "Tarjeta internacional", it: "Carta internazionale", fr: "Carte internationale", pt: "Cartão internacional", th: "บัตรต่างประเทศ / ข้ามประเทศ", ar: "بطاقة دولية / عابرة للحدود" },
    fx: { en: "Currency conversion (FX)", ja: "通貨換算（為替手数料）", de: "Währungsumrechnung (FX)", ko: "환전 수수료 (FX)", es: "Conversión de divisa (FX)", it: "Conversione valuta (FX)", fr: "Conversion de devise (FX)", pt: "Conversão cambial (FX)", th: "แปลงสกุลเงิน (FX)", ar: "تحويل العملات (FX)" },
    online: { en: "Online / card-not-present", ja: "オンライン決済料率", de: "Online- / Kartenrate", ko: "온라인 결제 요율", es: "Tarifa online / sin tarjeta física", it: "Tariffa online", fr: "Tarif en ligne", pt: "Tarifa online", th: "เรตออนไลน์", ar: "سعر الدفع عبر الإنترنت" },
    std: { en: "Standard / non-SMB tier", ja: "通常 / 一般プラン料率", de: "Standardtarif", ko: "일반 가맹점 요율", es: "Tarifa estándar", it: "Tariffa standard", fr: "Tarif standard", pt: "Tarifa padrão", th: "เรตมาตรฐานทั่วไป", ar: "الفئة القياسية" },
    tax: { en: "Consumption tax on fee", ja: "手数料への消費税（10%）", de: "USt. auf Gebühr", ko: "수수료 부가세 (10%)", es: "Impuesto sobre comisión", it: "IVA sulla commissione", fr: "TVA sur commission", pt: "Imposto sobre taxa", th: "ภาษีมูลค่าเพิ่มบนค่าธรรมเนียม", ar: "الضريبة على الرسوم" },
    ship: { en: "Estimated shipping", ja: "送料目安", de: "Geschätzter Versand", ko: "배송비 예상", es: "Envío estimado", it: "Spedizione stimata", fr: "Livraison estimée", pt: "Envio estimado", th: "ค่าจัดส่งโดยประมาณ", ar: "الشحن التقديري" },
    payout: { en: "Bank payout fee", ja: "銀行振込手数料", de: "Auszahlungsgebühr", ko: "계좌 이체 수수료", es: "Comisión de transferencia", it: "Commissione bonifico", fr: "Frais de virement", pt: "Taxa de transferência", th: "ค่าธรรมเนียมโอนเข้าธนาคาร", ar: "رسوم التحويل البنكي" },
    ads: { en: "Promoted / Offsite Ads", ja: "広告経由手数料", de: "Werbe- / Offsite-Ads-Gebühr", ko: "광고 경유 수수료", es: "Comisión por anuncios", it: "Commissione annunci", fr: "Commission publicitaire", pt: "Comissão de anúncios", th: "ค่าธรรมเนียมโฆษณา", ar: "رسوم الإعلانات المروّجة" },
    bnpl: { en: "BNPL / PayLater tier", ja: "後払い（BNPL）料率", de: "BNPL / Ratenkauf", ko: "후불결제 (BNPL)", es: "Pago aplazado (BNPL)", it: "Paga a rate (BNPL)", fr: "Paiement fractionné (BNPL)", pt: "Pagamento faseado (BNPL)", th: "ผ่อนชำระ / PayLater", ar: "الدفع الآجل (BNPL)" },
    ext: { en: "External gateway surcharge", ja: "外部決済ゲートウェイ加算", de: "Aufschlag externer Anbieter", ko: "외부 결제 게이트웨이 추가", es: "Recargo pasarela externa", it: "Supplemento gateway esterno", fr: "Supplément passerelle externe", pt: "Sobretaxa gateway externo", th: "ค่าธรรมเนียมเกตเวย์ภายนอก", ar: "رسوم بوابة دفع خارجية" },
    ind: { en: "Individual / per-item fee", ja: "小口出品 / 1点ごと加算", de: "Einzelanbieter-Gebühr", ko: "개인 판매 건당 수수료", es: "Plan individual / por artículo", it: "Piano individuale / per articolo", fr: "Forfait individuel / article", pt: "Plano individual / por item", th: "แผนบุคคล / ต่อชิ้น", ar: "خطة فردية / لكل منتج" },
    amex: { en: "Amex / Premium card", ja: "Amex / プレミアムカード", de: "Amex / Premium-Karte", ko: "아멕스 / 프리미엄 카드", es: "Amex / tarjeta premium", it: "Amex / carta premium", fr: "Amex / carte premium", pt: "Amex / cartão premium", th: "Amex / บัตรพรีเมียม", ar: "أميكس / بطاقة مميزة" },
    paypal: { en: "PayPal checkout", ja: "PayPal決済", de: "PayPal-Checkout", ko: "PayPal 결제", es: "Pago con PayPal", it: "Checkout PayPal", fr: "Paiement PayPal", pt: "Pagamento PayPal", th: "ชำระผ่าน PayPal", ar: "الدفع عبر PayPal" },
    sub: { en: "Subscription billing", ja: "サブスク / 継続課金", de: "Abo-Abrechnung", ko: "정기 구독 결제", es: "Suscripción", it: "Abbonamento", fr: "Abonnement", pt: "Subscrição", th: "การเรียกเก็บรายเดือน", ar: "الاشتراكات المتكررة" },
    other: { en: "Optional surcharge", ja: "追加オプション料率", de: "Optionaler Aufschlag", ko: "추가 옵션 요율", es: "Recargo opcional", it: "Supplemento opzionale", fr: "Option supplémentaire", pt: "Acréscimo opcional", th: "ค่าธรรมเนียมเสริม", ar: "رسوم إضافية اختيارية" }
  };

  function classifyAddon(addon) {
    var s = (String(addon.id || "") + " " + String(addon.label || "")).toLowerCase();
    if (/fx|currency|convers/.test(s)) return "fx";
    if (/paypal/.test(s)) return "paypal";
    if (/sub/.test(s)) return "sub";
    if (/amex|corp/.test(s)) return "amex";
    if (/intl|cross|outside|foreign|non_eu|non_uk|non_sg|global/.test(s)) return "intl";
    if (/online|cnp/.test(s)) return "online";
    if (/tax|消費税/.test(s)) return "tax";
    if (/ship|ゆうパケット/.test(s)) return "ship";
    if (/payout|振込/.test(s)) return "payout";
    if (/ads|promo|prog|cashback/.test(s)) return "ads";
    if (/bnpl|paylater/.test(s)) return "bnpl";
    if (/3p|psp|agg|ext/.test(s)) return "ext";
    if (/ind|small|小口/.test(s)) return "ind";
    if (/std|tier|creema|grailed|carrier|fash|15|hi/.test(s)) return "std";
    return "other";
  }

  function formatDelta(addon) {
    var parts = [];
    if (addon.pct) parts.push("+" + (addon.pct * 100).toFixed(2).replace(/\.00$/, "").replace(/(\.\d)0$/, "$1") + "%");
    if (addon.fixed) parts.push("+" + addon.fixed);
    return parts.join(", ");
  }

  function localizeAddon(addon, lang) {
    var dict = I18N_MOD.DICT[lang] || I18N_MOD.DICT.en;
    if (dict.addons && dict.addons[addon.id]) return dict.addons[addon.id];
    var cat = classifyAddon(addon);
    var base = (ADDON_TEMPLATES[cat] && ADDON_TEMPLATES[cat][lang]) || ADDON_TEMPLATES[cat].en;
    var delta = formatDelta(addon);
    return delta ? base + " (" + delta + ")" : base;
  }

  function localizePreset(preset, lang, fmtFormula) {
    var dict = I18N_MOD.DICT[lang] || I18N_MOD.DICT.en;
    var tok = UI_TOKENS[lang] || UI_TOKENS.en;
    var ov = (dict.presets && dict.presets[preset.id]) || null;
    var shortName = (ov && ov.shortName) || (PRESET_NAMES[preset.id] && PRESET_NAMES[preset.id][lang]) || preset.shortName;

    if (ov && ov.platformLabel && ov.procLabel && ov.note) {
      return {
        shortName: shortName,
        name: ov.name || shortName,
        platformLabel: ov.platformLabel,
        procLabel: ov.procLabel,
        note: ov.note
      };
    }

    var pRate = preset.platformPct > 0 || preset.platformFixed > 0
      ? (preset.platformPct * 100).toFixed(2).replace(/\.00$/, "").replace(/(\.\d)0$/, "$1") + "%" + (preset.platformFixed > 0 ? " + " + preset.platformFixed : "")
      : "";
    var cRate = preset.procPct > 0 || preset.procFixed > 0
      ? (preset.procPct * 100).toFixed(2).replace(/\.00$/, "").replace(/(\.\d)0$/, "$1") + "%" + (preset.procFixed > 0 ? " + " + preset.procFixed : "")
      : "";

    var platformLabel = pRate
      ? tok.platformFeeFmt.replace("{name}", shortName).replace("{rate}", pRate)
      : tok.platformNone;
    var procLabel = cRate
      ? tok.procFeeFmt.replace("{name}", shortName).replace("{rate}", cRate)
      : tok.procIncluded;
    var isMarket = preset.platformPct > 0 || preset.platformFixed > 0;
    var noteTpl = isMarket ? tok.presetNoteMarket : tok.presetNoteDirect;
    var note = noteTpl.replace("{formula}", fmtFormula || preset.formulaText);

    return {
      shortName: shortName,
      name: shortName + " (" + (fmtFormula || preset.formulaText) + ")",
      platformLabel: platformLabel,
      procLabel: procLabel,
      note: note
    };
  }

  // Clean region chip/dropdown display in active language (no raw JP kanji in EN/DE/ES/AR or raw Korean in EN/JA)
  function localizeRegionLabel(region, countryCode, lang) {
    if (!region || !region.label) return "";
    var raw = region.label;
    if (countryCode === "JP" && raw.indexOf(" / ") !== -1) {
      var jpParts = raw.split(" / ");
      return lang === "ja" ? jpParts[1] : jpParts[0];
    }
    if (countryCode === "KR" && raw.indexOf(" / ") !== -1) {
      var krParts = raw.split(" / ");
      return lang === "ko" ? krParts[1] : krParts[0];
    }
    if (countryCode === "TH" && raw.indexOf(" / ") !== -1) {
      var thParts = raw.split(" / ");
      return lang === "th" ? thParts[1] : thParts[0];
    }
    return raw;
  }

  // 100% localized region note for all 378 administrative divisions in all 10 languages
  function localizeRegionNote(region, country, lang) {
    var tok = UI_TOKENS[lang] || UI_TOKENS.en;
    if (!region) return "";
    if (country && country.code === "AE") return tok.regAe;
    if (region.type === "jp_local") {
      return tok.regJp
        .replace("{res}", ((region.resRate || 0.10) * 100).toFixed(3).replace(/\.?0+$/, ""))
        .replace("{fixed}", String(region.fixed || 5000).replace(/\B(?=(\d{3})+(?!\d))/g, ","))
        .replace("{nhi}", ((region.nhiRate || 0.11) * 100).toFixed(1));
    }
    if (region.type === "de_local") {
      if (region.churchRate > 0) return tok.regDeChurch.replace("{pct}", String(Math.round(region.churchRate * 100)));
      return tok.regDe0;
    }
    if (region.type === "override_brackets") return tok.regOverride;
    if (region.type === "national_discount" && region.mult) {
      return tok.regDiscount.replace("{disc}", String(Math.round((1 - region.mult) * 100)));
    }
    if (region.type === "fixed_annual") {
      var amt = "€" + String(region.fixed || 0).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      if (region.nationalMult && region.nationalMult < 1) {
        return tok.regFixedDisc.replace("{disc}", String(Math.round((1 - region.nationalMult) * 100))).replace("{amt}", amt);
      }
      return tok.regFixed.replace("{amt}", amt);
    }
    if (region.type === "pct_of_national") {
      return tok.regPctNat.replace("{pct}", String(Math.round((region.rate || 0) * 100)));
    }
    if (region.type === "progressive") return tok.regProg;
    if (region.nationalMult && region.nationalMult < 1) {
      return tok.regDiscount.replace("{disc}", String(Math.round((1 - region.nationalMult) * 100)));
    }
    if (region.rate > 0) {
      return tok.regFlatRate.replace("{pct}", (region.rate * 100).toFixed(2).replace(/\.00$/, "").replace(/(\.\d)0$/, "$1"));
    }
    return tok.regFlatZero;
  }

  // 16-Country Insurance Cheat Sheet translated across all 10 languages
  var INSURANCE_BY_COUNTRY = {
    US: {
      en: [["Self-Employment Tax", "15.3% on 92.35% net (SS 12.4% cap $184.5k + Medicare 2.9%)"], ["Health Insurance (ACA)", "Private/Marketplace (varies by state & age)"]],
      ja: [["自営業税（社会保障＋メディケア）", "純利益の92.35%に対し15.3%（社会保障上限$184,500）"], ["医療保険（ACA等）", "民間保険に個別加入（州・年齢により変動）"]],
      de: [["Self-Employment Tax (US)", "15,3 % auf 92,35 % Netto (SS-Deckel 184.500 $ + 2,9 % Medicare)"], ["Krankenversicherung (ACA)", "Privat / Marketplace (je nach Bundesstaat)"]],
      ko: [["자영업세 (사회보장+메디케어)", "순이익 92.35%의 15.3% (사회보장 상한 $184,500)"], ["건강보험 (ACA)", "민간 보험 개별 가입 (주·연령별 상이)"]],
      es: [["Impuesto autónomo (SE Tax)", "15,3 % sobre el 92,35 % neto (tope SS 184.500 $)"], ["Seguro médico (ACA)", "Seguro privado / Marketplace según estado"]],
      it: [["Self-Employment Tax (USA)", "15,3 % sul 92,35 % netto (tetto SS 184.500 $)"], ["Assicurazione sanitaria", "Privata / Marketplace in base allo Stato"]],
      fr: [["Taxe indépendant (SE Tax)", "15,3 % sur 92,35 % du net (plafond SS 184 500 $)"], ["Assurance santé (ACA)", "Privée / Marketplace selon l'État"]],
      pt: [["Self-Employment Tax (EUA)", "15,3% sobre 92,35% líquido (teto SS $184.500)"], ["Seguro de saúde (ACA)", "Privado / Marketplace conforme o estado"]],
      th: [["ภาษีอาชีพอิสระสหรัฐฯ (SE Tax)", "15.3% ของกำไร 92.35% (เพดานประกันสังคม $184,500)"], ["ประกันสุขภาพ (ACA)", "ซื้อประกันเอกชนแยกตามรัฐและอายุ"]],
      ar: [["ضريبة العمل الحر الأمريكية", "15.3% على 92.35% من الصافي (الضمان + ميديكير)"], ["التأمين الصحي (ACA)", "تأمين خاص يختلف حسب الولاية والعمر"]]
    },
    JP: {
      en: [["National Pension (Kokumin Nenkin)", "¥17,920/mo (¥215,040/yr, FY2026)"], ["National Health Insurance (NHI)", "~9.8%–12.4% by municipality (cap ~¥1,090,000/yr)"]],
      ja: [["国民年金保険料（令和8年度）", "月額 ¥17,920（年額 ¥215,040 定額）"], ["国民健康保険料（自治体別）", "所得の約9.8%〜12.4%（上限 約¥1,090,000/年）"]],
      de: [["Japanische Volksrente", "¥17.920/Monat (¥215.040/Jahr, 2026)"], ["Nationale Krankenversicherung", "~9,8 %–12,4 % je Gemeinde (Deckel ~¥1.090.000/Jahr)"]],
      ko: [["국민연금 (일본 2026년)", "월 ¥17,920 (연 ¥215,040 정액)"], ["국민건강보험 (지자체별)", "소득의 약 9.8%–12.4% (상한 약 ¥1,090,000/년)"]],
      es: [["Pensión Nacional (Japón 2026)", "¥17.920/mes (¥215.040/año fijo)"], ["Seguro de Salud (NHI)", "~9,8 %–12,4 % según municipio (tope ~¥1.090.000/año)"]],
      it: [["Pensione Nazionale (Giappone)", "¥17.920/mese (¥215.040/anno fisso)"], ["Assicurazione Sanitaria (NHI)", "~9,8 %–12,4 % per comune (tetto ~¥1.090.000/anno)"]],
      fr: [["Retraite nationale (Japon 2026)", "¥17 920/mois (¥215 040/an fixe)"], ["Assurance santé (NHI)", "~9,8 %–12,4 % selon la commune (plafond ~¥1 090 000/an)"]],
      pt: [["Pensão Nacional (Japão 2026)", "¥17.920/mês (¥215.040/ano fixo)"], ["Seguro de Saúde (NHI)", "~9,8%–12,4% por município (teto ~¥1.090.000/ano)"]],
      th: [["บำนาญแห่งชาติญี่ปุ่น (2026)", "¥17,920/เดือน (¥215,040/ปี คงที่)"], ["ประกันสุขภาพแห่งชาติ (NHI)", "~9.8%–12.4% ตามเทศบาล (เพดาน ~¥1,090,000/ปี)"]],
      ar: [["التقاعد الوطني الياباني (2026)", "17,920 ين/شهريًا (215,040 ين/سنويًا ثابت)"], ["التأمين الصحي الوطني (NHI)", "نحو 9.8%–12.4% حسب البلدية (بحد أقصى ~1,090,000 ين)"]]
    },
    GB: {
      en: [["Class 4 National Insurance", "6% on £12,570–£50,270; 2% above £50,270"], ["Personal Allowance", "£12,570 tax-free (Scotland uses 6-band rates 19%–48%)"]],
      ja: [["Class 4 国民保険料（自営業）", "£12,570〜£50,270は6%、£50,270超は2%"], ["基礎控除・スコットランド差", "£12,570非課税（スコットランドは19%〜48%の6段階）"]],
      de: [["Class 4 National Insurance", "6 % (£12.570–£50.270), 2 % darüber"], ["Freibetrag & Schottland", "£12.570 steuerfrei (Schottland: 6 Stufen 19 %–48 %)"]],
      ko: [["Class 4 국민보험 (자영업)", "£12,570~£50,270 구간 6%, 초과분 2%"], ["기본공제 및 스코틀랜드", "£12,570 비과세 (스코틀랜드 6단계 19%–48%)"]],
      es: [["National Insurance (Clase 4)", "6 % entre £12.570–£50.270; 2 % por encima"], ["Mínimo exento y Escocia", "£12.570 exentos (Escocia aplica 6 tramos 19 %–48 %)"]],
      it: [["National Insurance (Classe 4)", "6 % su £12.570–£50.270; 2 % oltre"], ["No-tax area & Scozia", "£12.570 esenti (Scozia: 6 scaglioni 19 %–48 %)"]],
      fr: [["National Insurance (Classe 4)", "6 % de £12 570 à £50 270 ; 2 % au-delà"], ["Abattement & Écosse", "£12 570 exonérés (Écosse : 6 tranches 19 %–48 %)"]],
      pt: [["National Insurance (Classe 4)", "6% entre £12.570–£50.270; 2% acima"], ["Isenção e Escócia", "£12.570 isentos (Escócia usa 6 escalões 19%–48%)"]],
      th: [["ประกันสังคมอังกฤษ (Class 4 NI)", "6% ช่วง £12,570–£50,270 และ 2% ส่วนที่เกิน"], ["วงเงินยกเว้นภาษี", "£12,570 ยกเว้นภาษี (สกอตแลนด์ใช้ 6 ขั้น 19%–48%)"]],
      ar: [["التأمين الوطني البريطاني (فئة 4)", "6% بين 12,570–50,270£ و2% لما يزيد"], ["الإعفاء الشخصي واسكتلندا", "12,570£ معفاة (اسكتلندا تطبق 6 شرائح 19%–48%)"]]
    },
    AU: {
      en: [["Medicare Levy (2026–27)", "2.0% of taxable income (residents; WHM exempt)"], ["Superannuation (Self-Employed)", "Voluntary for sole traders (12% SG for employees)"]],
      ja: [["メディケア税（Medicare Levy）", "課税所得の2.0%（居住者必須・ワーホリは免除）"], ["年金（Superannuation）", "個人事業主は任意積立（雇用者は12%）"]],
      de: [["Medicare Levy (Australien)", "2,0 % für Ansässige (Work & Holiday befreit)"], ["Superannuation", "Für Einzelunternehmer freiwillig (Angestellte 12 %)"]],
      ko: [["메디케어 세금 (Medicare Levy)", "과세소득의 2.0% (거주자 필수, 워킹홀리데이 면제)"], ["퇴직연금 (Superannuation)", "개인사업자 임의 납입 (근로자 12%)"]],
      es: [["Medicare Levy (Australia)", "2,0 % para residentes (exento en Working Holiday)"], ["Superannuation", "Voluntaria para autónomos (12 % empleados)"]],
      it: [["Medicare Levy (Australia)", "2,0 % per residenti (esente Working Holiday)"], ["Superannuation", "Facoltativa per autonomi (12 % dipendenti)"]],
      fr: [["Medicare Levy (Australie)", "2,0 % pour résidents (exonéré PVT/WHM)"], ["Superannuation", "Facultative pour indépendants (12 % salariés)"]],
      pt: [["Medicare Levy (Austrália)", "2,0% para residentes (isento em Working Holiday)"], ["Superannuation", "Opcional para independentes (12% empregados)"]],
      th: [["Medicare Levy (ออสเตรเลีย)", "2.0% ของเงินได้พึงประเมิน (ผู้พำนัก; WHM ยกเว้น)"], ["กองทุนเกษียณ (Superannuation)", "อาชีพอิสระส่งตามสมัครใจ (ลูกจ้าง 12%)"]],
      ar: [["رسوم الرعاية الصحية (Medicare)", "2.0% للمقيمين (معفاة لتأشيرة Working Holiday)"], ["صندوق التقاعد (Superannuation)", "اختياري للعمل الحر (12% للموظفين)"]]
    },
    NZ: {
      en: [["ACC Earners' Levy (2026–27)", "1.75% up to NZ$156,641 cap (mandatory)"], ["KiwiSaver", "Optional for self-employed (3.5%–10%)"]],
      ja: [["ACC傷害保険料（2026–27）", "1.75%（上限NZ$156,641まで必須）"], ["KiwiSaver（年金）", "自営業者は任意加入（3.5%〜10%）"]],
      de: [["ACC-Beitrag (Neuseeland)", "1,75 % bis NZ$156.641 Obergrenze (Pflicht)"], ["KiwiSaver", "Für Selbstständige freiwillig (3,5 %–10 %)"]],
      ko: [["ACC 상해보험료 (뉴질랜드)", "1.75% (상한 NZ$156,641, 의무)"], ["KiwiSaver", "자영업자 선택 가입 (3.5%–10%)"]],
      es: [["Cuota ACC (Nueva Zelanda)", "1,75 % hasta tope NZ$156.641 (obligatorio)"], ["KiwiSaver", "Opcional para autónomos (3,5 %–10 %)"]],
      it: [["Contributo ACC (Nuova Zelanda)", "1,75 % fino a NZ$156.641 (obbligatorio)"], ["KiwiSaver", "Facoltativo per autonomi (3,5 %–10 %)"]],
      fr: [["Cotisation ACC (Nouvelle-Zélande)", "1,75 % plafonné à NZ$156 641 (obligatoire)"], ["KiwiSaver", "Facultatif pour indépendants (3,5 %–10 %)"]],
      pt: [["Taxa ACC (Nova Zelândia)", "1,75% até teto de NZ$156.641 (obrigatória)"], ["KiwiSaver", "Opcional para independentes (3,5%–10%)"]],
      th: [["ค่าธรรมเนียม ACC (นิวซีแลนด์)", "1.75% เพดาน NZ$156,641 (ภาคบังคับ)"], ["KiwiSaver", "อาชีพอิสระสมัครตามความสมัครใจ (3.5%–10%)"]],
      ar: [["رسوم ACC (نيوزيلندا)", "1.75% بحد أقصى 156,641$ نيوزيلندي (إلزامي)"], ["KiwiSaver", "اختياري للمستقلين (3.5%–10%)"]]
    },
    CA: {
      en: [["CPP / QPP (Self-Employed 2026)", "11.9% on CA$3,500–CA$74,600 (cap ~CA$8,461; half deductible)"], ["Provincial Health", "Funded via taxes (OHIP / MSP / RAMQ)"]],
      ja: [["カナダ年金 CPP / QPP（自営業）", "CA$3,500〜CA$74,600に11.9%（上限約CA$8,461・半額控除）"], ["州営医療保険", "州税に内包（OHIP / MSP / RAMQ）"]],
      de: [["CPP / QPP (Selbstständige)", "11,9 % (CA$3.500–CA$74.600, max. ~CA$8.461)"], ["Provinz-Krankenversicherung", "Über Steuern finanziert (OHIP / MSP / RAMQ)"]],
      ko: [["캐나다 연금 CPP / QPP (자영업)", "CA$3,500~CA$74,600 구간 11.9% (상한 약 CA$8,461)"], ["주 건강보험", "세금에 포함 (OHIP / MSP / RAMQ)"]],
      es: [["CPP / QPP (Autónomos 2026)", "11,9 % entre CA$3.500–CA$74.600 (tope ~CA$8.461)"], ["Sanidad provincial", "Financiada vía impuestos (OHIP / MSP / RAMQ)"]],
      it: [["CPP / QPP (Autonomi Canada)", "11,9 % su CA$3.500–CA$74.600 (tetto ~CA$8.461)"], ["Sanità provinciale", "Finanziata tramite tasse (OHIP / MSP / RAMQ)"]],
      fr: [["RPC / RRQ (Indépendants 2026)", "11,9 % sur 3 500–74 600 $ CA (plafond ~8 461 $ CA)"], ["Assurance maladie", "Financée par l'impôt (RAMQ / OHIP / MSP)"]],
      pt: [["CPP / QPP (Independentes 2026)", "11,9% em CA$3.500–CA$74.600 (teto ~CA$8.461)"], ["Saúde provincial", "Financiada via impostos (OHIP / MSP / RAMQ)"]],
      th: [["บำนาญแคนาดา CPP / QPP", "11.9% ช่วง CA$3,500–CA$74,600 (เพดาน ~CA$8,461)"], ["ประกันสุขภาพระดับรัฐ", "รวมอยู่ในภาษีแล้ว (OHIP / MSP / RAMQ)"]],
      ar: [["تقاعد كندا CPP / QPP", "11.9% بين 3,500–74,600$ كندي (بحد ~8,461$)"], ["الرعاية الصحية الإقليمية", "مموّلة عبر الضرائب (OHIP / MSP / RAMQ)"]]
    },
    SG: {
      en: [["CPF MediSave (Self-Employed)", "8%–10.5% on net trade income > S$6,000 (cap S$9,120/yr)"], ["Zero Capital Gains / Dividends", "Singapore taxes local income at 0%–24% only"]],
      ja: [["CPF MediSave（自営業者必須）", "純所得S$6,000超に8%〜10.5%（上限S$9,120/年）"], ["キャピタルゲイン・配当非課税", "シンガポール居住者は0%〜24%の累進所得税のみ"]],
      de: [["CPF MediSave (Selbstständige)", "8 %–10,5 % ab S$6.000 Gewinn (Deckel S$9.120/Jahr)"], ["Steuervorteile", "Keine Kapitalertragsteuer; Einkommensteuer 0 %–24 %"]],
      ko: [["CPF MediSave (자영업 의무)", "순소득 S$6,000 초과 시 8%–10.5% (상한 S$9,120/년)"], ["양도·배당세 0%", "싱가포르 거주자 소득세 0%–24%만 적용"]],
      es: [["CPF MediSave (Autónomos)", "8 %–10,5 % sobre ingresos > S$6.000 (tope S$9.120/año)"], ["Sin impuesto sobre plusvalías", "IRPF progresivo de Singapur del 0 % al 24 %"]],
      it: [["CPF MediSave (Autonomi)", "8 %–10,5 % oltre S$6.000 (tetto S$9.120/anno)"], ["Zero tasse su capital gain", "Imposta progressiva Singapore solo 0 %–24 %"]],
      fr: [["CPF MediSave (Indépendants)", "8 %–10,5 % au-dessus de S$6 000 (plafond S$9 120/an)"], ["0 % plus-values", "Impôt progressif de Singapour de 0 % à 24 % uniquement"]],
      pt: [["CPF MediSave (Independentes)", "8%–10,5% acima de S$6.000 (teto S$9.120/ano)"], ["Zero mais-valias", "Imposto progressivo de Singapura apenas 0%–24%"]],
      th: [["กองทุน CPF MediSave (สิงคโปร์)", "8%–10.5% เมื่อรายได้เกิน S$6,000 (เพดาน S$9,120/ปี)"], ["ไม่มีภาษีกำไรจากการขายหุ้น", "เสียเฉพาะภาษีเงินได้ 0%–24%"]],
      ar: [["صندوق CPF MediSave (سنغافورة)", "8%–10.5% للدخل فوق S$6,000 (بحد S$9,120/سنويًا)"], ["إعفاء الأرباح الرأسمالية", "ضريبة الدخل التصاعدية 0%–24% فقط"]]
    },
    AE: {
      en: [["Personal Income Tax (All 7 Emirates)", "0% on salary, freelance & investment income"], ["Mandatory Health Insurance", "Required in Dubai (DHA) & Abu Dhabi (DOH) (~AED 4,800/yr avg)"]],
      ja: [["個人所得税（全7首長国）", "給与・フリーランス・投資所得すべて 0%"], ["必須医療保険（ドバイ/アブダビ）", "DHA / DOH 民間医療保険が必須（目安 年約AED 4,800）"]],
      de: [["Einkommensteuer (alle 7 Emirate)", "0 % auf Gehalt, Freelance & Kapitalerträge"], ["Pflicht-Krankenversicherung", "Pflicht in Dubai (DHA) & Abu Dhabi (~AED 4.800/Jahr)"]],
      ko: [["개인소득세 (UAE 7개 토후국 전체)", "급여·프리랜서·투자소득 모두 0%"], ["의무 의료보험 (두바이·아부다비)", "DHA/DOH 민간 의료보험 필수 (연 약 AED 4,800)"]],
      es: [["Impuesto personal (7 Emiratos)", "0 % sobre salarios, freelance e inversiones"], ["Seguro médico obligatorio", "Obligatorio en Dubái y Abu Dabi (~AED 4.800/año)"]],
      it: [["Imposta personale (7 Emirati)", "0 % su redditi da lavoro, freelance e investimenti"], ["Assicurazione sanitaria", "Obbligatoria a Dubai e Abu Dhabi (~AED 4.800/anno)"]],
      fr: [["Impôt sur le revenu (7 Émirats)", "0 % sur salaires, freelance et investissements"], ["Assurance santé obligatoire", "Requise à Dubaï et Abou Dabi (~AED 4 800/an)"]],
      pt: [["Imposto pessoal (7 Emirados)", "0% sobre salários, freelance e investimentos"], ["Seguro de saúde obrigatório", "Obrigatório no Dubai e Abu Dhabi (~AED 4.800/ano)"]],
      th: [["ภาษีเงินได้บุคคลธรรมดา (7 เอมิเรตส์)", "0% สำหรับรายได้ส่วนบุคคลและฟรีแลนซ์"], ["ประกันสุขภาพภาคบังคับ", "บังคับในดูไบและอาบูดาบี (~AED 4,800/ปี)"]],
      ar: [["ضريبة الدخل الشخصي (الإمارات الـ 7)", "0% على الرواتب والعمل الحر والاستثمار"], ["التأمين الصحي الإلزامي", "إلزامي في دبي (DHA) وأبوظبي (DOH) (~4,800 درهم/سنويًا)"]]
    },
    CH: {
      en: [["AHV / IV / EO (Self-Employed)", "Up to 10.0% of net income (deductible)"], ["Mandatory Health Insurance (KVG)", "Flat private premium (~CHF 5,200/yr avg)"]],
      ja: [["AHV / IV / EO（年金・社会保険）", "自営業者は最大10.0%（所得控除対象）"], ["必須基礎医療保険（KVG）", "民間保険に全員加入（目安 年約CHF 5,200）"]],
      de: [["AHV / IV / EO (Selbstständige)", "Bis zu 10,0 % des Nettoeinkommens (abzugsfähig)"], ["Obligatorische Krankenkasse (KVG)", "Prämie ca. CHF 5.200/Jahr im Schnitt"]],
      ko: [["AHV / IV / EO (스위스 연금)", "자영업자 순소득의 최대 10.0% (소득공제)"], ["의무 건강보험 (KVG)", "전 국민 가입 필수 (연 약 CHF 5,200)"]],
      es: [["AHV / IV / EO (Autónomos Suiza)", "Hasta 10,0 % del ingreso neto (deducible)"], ["Seguro médico obligatorio (KVG)", "Prima media aprox. CHF 5.200/año"]],
      it: [["AVS / AI / IPG (Indipendenti CH)", "Fino al 10,0 % del reddito netto (deducibile)"], ["Cassa malati obbligatoria (LAMal)", "Premio medio ~CHF 5.200/anno"]],
      fr: [["AVS / AI / APG (Indépendants CH)", "Jusqu'à 10,0 % du revenu net (déductible)"], ["Assurance maladie (LAMal)", "Prime moyenne ~CHF 5 200/an"]],
      pt: [["AHV / IV / EO (Independentes CH)", "Até 10,0% do rendimento líquido (dedutível)"], ["Seguro de saúde obrigatório (KVG)", "Prémio médio ~CHF 5.200/ano"]],
      th: [["ประกันสังคมสวิส AHV / IV / EO", "สูงสุด 10.0% ของรายได้สุทธิ (ลดหย่อนได้)"], ["ประกันสุขภาพภาคบังคับ (KVG)", "เบี้ยเฉลี่ยประมาณ CHF 5,200/ปี"]],
      ar: [["التأمين الاجتماعي السويسري AHV", "حتى 10.0% من صافي الدخل (قابل للخصم)"], ["التأمين الصحي الإلزامي (KVG)", "قسط سنوي متوسط نحو 5,200 فرنك سويسري"]]
    },
    DE: {
      en: [["Health & Care Insurance (GKV/PV)", "~20.9% up to €69,750/yr cap (~€14,578 max)"], ["Pension (Rentenversicherung)", "Optional for most freelancers (KSK 9.3% for artists)"]],
      ja: [["公的健康・介護保険（GKV / PV）", "約20.9%（上限€69,750/年 → 最大約€14,578）"], ["年金保険（Rentenversicherung）", "一般フリーランスは原則任意（芸術家KSKは9.3%）"]],
      de: [["Kranken- & Pflegeversicherung (GKV)", "~20,9 % bis BBG €69.750/Jahr (max. ~€14.578)"], ["Rentenversicherung", "Für viele Freiberufler freiwillig (KSK: 9,3 %)"]],
      ko: [["독일 건강·간병보험 (GKV/PV)", "약 20.9% (상한 €69,750/년 → 최대 약 €14,578)"], ["연금보험", "일반 프리랜서 선택 가입 (예술가 KSK 9.3%)"]],
      es: [["Seguro médico y cuidados (GKV)", "~20,9 % hasta tope €69.750/año (~€14.578 máx.)"], ["Pensión (Rentenversicherung)", "Opcional para la mayoría de freelancers"]],
      it: [["Assicurazione sanitaria (GKV/PV)", "~20,9 % fino a €69.750/anno (max ~€14.578)"], ["Pensione", "Facoltativa per la maggior parte dei freelance"]],
      fr: [["Assurance santé & dépendance (GKV)", "~20,9 % plafonné à 69 750 €/an (~14 578 € max)"], ["Retraite", "Facultative pour la plupart des indépendants"]],
      pt: [["Seguro de saúde e cuidados (GKV)", "~20,9% até teto de €69.750/ano (~€14.578 máx.)"], ["Pensão", "Opcional para a maioria dos freelancers"]],
      th: [["ประกันสุขภาพเยอรมนี (GKV/PV)", "~20.9% เพดาน €69,750/ปี (สูงสุด ~€14,578)"], ["ประกันบำนาญ", "ฟรีแลนซ์ส่วนใหญ่เลือกสมัครใจได้"]],
      ar: [["التأمين الصحي الألماني (GKV)", "نحو 20.9% بحد أقصى ~14,578 يورو سنويًا"], ["التأمين التقاعدي", "اختياري لمعظم المستقلين"]]
    },
    FR: {
      en: [["URSSAF Micro-BNC (2026)", "25.6% social contributions on turnover (covers health & pension)"], ["Standard Micro-BNC Allowance", "34% flat deduction before income tax"]],
      ja: [["URSSAF社会保険（Micro-BNC 2026）", "売上の25.6%（医療・年金・家族手当を包括）"], ["Micro-BNC 標準控除", "所得税計算前に一律34%の経費控除"]],
      de: [["URSSAF Micro-BNC (2026)", "25,6 % Sozialabgaben auf Umsatz (KV & Rente inkl.)"], ["Pauschalabzug Micro-BNC", "34 % Betriebsausgabenpauschale vor ESt"]],
      ko: [["URSSAF 사회보험 (Micro-BNC 2026)", "매출의 25.6% (건강·연금 포함)"], ["표준 필요경비 공제", "소득세 계산 전 34% 일괄 공제"]],
      es: [["URSSAF Micro-BNC (2026)", "25,6 % de cotizaciones sociales sobre facturación"], ["Deducción estándar Micro-BNC", "34 % de deducción fija antes del IR"]],
      it: [["URSSAF Micro-BNC (2026)", "25,6 % di contributi sociali sul fatturato"], ["Deduzione forfettaria", "34 % prima dell'imposta sul reddito"]],
      fr: [["Cotisations URSSAF Micro-BNC (2026)", "25,6 % du chiffre d'affaires (santé + retraite inclus)"], ["Abattement Micro-BNC", "34 % d'abattement forfaitaire avant impôt sur le revenu"]],
      pt: [["URSSAF Micro-BNC (2026)", "25,6% sobre faturação (saúde e pensão incluídas)"], ["Dedução padrão Micro-BNC", "34% de dedução fixa antes do imposto"]],
      th: [["ประกันสังคมฝรั่งเศส URSSAF (2026)", "25.6% ของรายได้ (ครอบคลุมสุขภาพและบำนาญ)"], ["ค่าลดหย่อนมาตรฐาน Micro-BNC", "หักค่าใช้จ่ายเหมา 34% ก่อนคิดภาษี"]],
      ar: [["اشتراكات URSSAF الفرنسية (2026)", "25.6% من الإيرادات (تشمل الصحة والتقاعد)"], ["خصم Micro-BNC القياسي", "خصم ثابت 34% قبل ضريبة الدخل"]]
    },
    ES: {
      en: [["Cuota de Autónomos (2026)", "Income-based €200–€590/mo (€2,400–€7,080/yr)"], ["Regional IRPF Differences", "Madrid/Andalucía lower; Cataluña/Valencia higher; Ceuta/Melilla -60%"]],
      ja: [["自営業者社会保険（Cuota de Autónomos）", "所得連動 月€200〜€590（年€2,400〜€7,080）"], ["自治州ごとのIRPF税率差", "マドリード等は低め・カタルーニャ/バレンシアは高め・セウタ等-60%"]],
      de: [["Cuota de Autónomos (Spanien)", "Einkommensabhängig €200–€590/Monat"], ["Regionale IRPF-Unterschiede", "Madrid günstiger, Katalonien/Valencia höher, Ceuta -60 %"]],
      ko: [["자영업 사회보험 (Cuota de Autónomos)", "소득 구간별 월 €200~€590 (연 €2,400~€7,080)"], ["자치주별 IRPF 세율 차이", "마드리드 낮음 / 카탈루냐·발렌시아 높음 / 세우타 -60%"]],
      es: [["Cuota de Autónomos (2026)", "Por tramos de ingresos: €200–€590/mes (€2.400–€7.080/año)"], ["Tramo autonómico IRPF", "Madrid más bajo; Cataluña/Valencia más alto; Ceuta/Melilla -60 %"]],
      it: [["Cuota de Autónomos (Spagna)", "Per fasce di reddito: €200–€590/mese"], ["Differenze regionali IRPF", "Madrid più bassa; Catalogna/Valencia più alta; Ceuta -60 %"]],
      fr: [["Cuota de Autónomos (Espagne)", "Selon revenus : 200–590 €/mois (2 400–7 080 €/an)"], ["Écarts régionaux IRPF", "Madrid plus bas ; Catalogne/Valence plus haut ; Ceuta -60 %"]],
      pt: [["Cuota de Autónomos (Espanha)", "Por escalão de rendimento: €200–€590/mês"], ["Diferenças regionais IRPF", "Madrid mais baixo; Catalunha/Valência mais alto; Ceuta -60%"]],
      th: [["ประกันสังคมสเปน (Autónomos)", "ตามช่วงรายได้ €200–€590/เดือน"], ["ความต่างภาษีแต่ละแคว้น", "มาดริดต่ำกว่า คาตาโลเนีย/วาเลนเซียสูงกว่า เซวตา -60%"]],
      ar: [["اشتراك العمل الحر الإسباني", "حسب الدخل 200–590 يورو شهريًا"], ["فروق الأقاليم الضريبية", "مدريد أقل، كتالونيا وفالنسيا أعلى، سبتة ومليلية -60%"]]
    },
    IT: {
      en: [["INPS Gestione Separata (2026)", "26.07% on net income (cap ~€120,607; deductible)"], ["Regional + Municipal Surtax", "1.23% (Valle d'Aosta) to 4.23% (Lazio/Roma)"]],
      ja: [["INPS年金・社会保険（Gestione Separata）", "純所得の26.07%（上限約€120,607・全額控除）"], ["州付加税＋市町村付加税", "1.23%（ヴァッレ・ダオスタ）〜4.23%（ローマ/ラツィオ）"]],
      de: [["INPS Gestione Separata (Italien)", "26,07 % auf Netto (Deckel ~€120.607, abzugsfähig)"], ["Regional- & Gemeindezuschlag", "1,23 % (Aostatal) bis 4,23 % (Latium/Rom)"]],
      ko: [["INPS 사회보험 (이탈리아 프리랜서)", "순소득의 26.07% (상한 약 €120,607, 소득공제)"], ["주·시 부가세", "1.23% (발레다오스타) ~ 4.23% (라치오/로마)"]],
      es: [["INPS Gestione Separata (Italia)", "26,07 % sobre neto (tope ~€120.607, deducible)"], ["Recargo regional y municipal", "1,23 % (Valle de Aosta) a 4,23 % (Lacio/Roma)"]],
      it: [["INPS Gestione Separata (2026)", "26,07 % sul reddito netto (massimale ~€120.607, deducibile)"], ["Addizionali Regionale + Comunale", "Dal 1,23 % (Valle d'Aosta) al 4,23 % (Lazio/Roma)"]],
      fr: [["INPS Gestione Separata (Italie)", "26,07 % sur le net (plafond ~120 607 €, déductible)"], ["Surtaxes régionales & communales", "1,23 % (Val d'Aoste) à 4,23 % (Latium/Rome)"]],
      pt: [["INPS Gestione Separata (Itália)", "26,07% sobre líquido (teto ~€120.607, dedutível)"], ["Adicionais regional e municipal", "1,23% (Vale de Aosta) a 4,23% (Lácio/Roma)"]],
      th: [["ประกันสังคมอิตาลี INPS (2026)", "26.07% ของรายได้สุทธิ (เพดาน ~€120,607)"], ["ภาษีเสริมระดับแคว้น/เมือง", "1.23% ถึง 4.23% (โรม/ลาซิโอสูงสุด)"]],
      ar: [["الضمان الإيطالي INPS (2026)", "26.07% على الصافي (بحد ~120,607 يورو)"], ["الضرائب الإقليمية والبلدية", "من 1.23% حتى 4.23% في روما/لاتسيو"]]
    },
    PT: {
      en: [["Segurança Social (Independentes)", "21.4% on 70% of services income (~14.98% effective)"], ["Madeira & Azores Discount", "Regional IRS reduction up to -30% vs Mainland"]],
      ja: [["ポルトガル社会保障（Segurança Social）", "サービス売上の70%に対し21.4%（実質約14.98%）"], ["マデイラ・アゾレス地域減税", "本土IRSテーブルから最大-30%軽減"]],
      de: [["Segurança Social (Portugal)", "21,4 % auf 70 % der Einnahmen (~14,98 % effektiv)"], ["Madeira & Azoren Rabatt", "Regionale IRS-Ermäßigung bis zu -30 %"]],
      ko: [["포르투갈 사회보장 (Segurança Social)", "서비스 소득 70%에 대해 21.4% (실효 약 14.98%)"], ["마데이라·아조레스 감면", "본토 IRS 대비 최대 -30% 지역 감세"]],
      es: [["Segurança Social (Portugal)", "21,4 % sobre el 70 % de ingresos (~14,98 % efectivo)"], ["Descuento Madeira y Azores", "Reducción regional del IRS hasta -30 %"]],
      it: [["Segurança Social (Portogallo)", "21,4 % sul 70 % dei ricavi (~14,98 % effettivo)"], ["Sconto Madeira e Azzorre", "Riduzione regionale IRS fino al -30 %"]],
      fr: [["Segurança Social (Portugal)", "21,4 % sur 70 % des revenus (~14,98 % effectif)"], ["Réduction Madère & Açores", "Réduction régionale de l'IRS jusqu'à -30 %"]],
      pt: [["Segurança Social (Independentes)", "21,4% sobre 70% dos serviços (~14,98% efetivo)"], ["Desconto Madeira e Açores", "Redução regional no IRS até -30% face ao Continente"]],
      th: [["ประกันสังคมโปรตุเกส (Segurança Social)", "21.4% ของรายได้บริการ 70% (เฉลี่ย ~14.98%)"], ["ส่วนลดภาษีมาเดราและอะซอเรส", "ลดอัตราภาษี IRS สูงสุดถึง -30%"]],
      ar: [["الضمان الاجتماعي البرتغالي", "21.4% على 70% من دخل الخدمات (~14.98% فعليًا)"], ["تخفيض ماديرا والأزور", "تخفيض ضريبي إقليمي حتى -30%"]]
    },
    KR: {
      en: [["National Pension (NPS 2026)", "9.5% on monthly cap ₩6,370,000"], ["Health + Long-Term Care", "7.19% NHI + 13.14% LTC (~8.13% total)"]],
      ja: [["韓国国民年金（2026年）", "9.5%（月収上限 ₩6,370,000）"], ["健康保険＋長期療養保険", "健康保険 7.19% ＋ 長期療養 13.14%（計 約8.13%）"]],
      de: [["Nationalrente (Korea 2026)", "9,5 % bis ₩6.370.000/Monat"], ["Kranken- & Pflegeversicherung", "7,19 % + 13,14 % Pflege (~8,13 % gesamt)"]],
      ko: [["국민연금 (2026년)", "기준소득월액의 9.5% (상한 월 ₩6,370,000)"], ["건강보험 + 장기요양보험", "건강보험 7.19% + 장기요양 13.14% (합계 약 8.13%)"]],
      es: [["Pensión Nacional (Corea 2026)", "9,5 % hasta tope mensual ₩6.370.000"], ["Salud y Cuidados (NHI)", "7,19 % + 13,14 % LTC (~8,13 % total)"]],
      it: [["Pensione Nazionale (Corea 2026)", "9,5 % fino a ₩6.370.000/mese"], ["Salute + Long-Term Care", "7,19 % + 13,14 % LTC (~8,13 % totale)"]],
      fr: [["Retraite nationale (Corée 2026)", "9,5 % plafonné à ₩6 370 000/mois"], ["Santé + Dépendance (NHI)", "7,19 % + 13,14 % LTC (~8,13 % au total)"]],
      pt: [["Pensão Nacional (Coreia 2026)", "9,5% até teto mensal de ₩6.370.000"], ["Saúde + Cuidados (NHI)", "7,19% + 13,14% LTC (~8,13% total)"]],
      th: [["บำนาญแห่งชาติเกาหลี (2026)", "9.5% เพดานรายได้ ₩6,370,000/เดือน"], ["ประกันสุขภาพ + ดูแลระยะยาว", "7.19% + 13.14% (รวมประมาณ 8.13%)"]],
      ar: [["التقاعد الوطني الكوري (2026)", "9.5% بحد أقصى 6,370,000 وون شهريًا"], ["التأمين الصحي والرعاية", "7.19% + 13.14% رعاية طويلة (~8.13% إجمالاً)"]]
    },
    TH: {
      en: [["Social Security Sec. 40 (Freelance)", "฿70–฿300/mo (฿3,600/yr Option 3)"], ["Standard PIT Allowances", "฿60,000 personal allowance + expense deduction (0% up to ฿150k)"]],
      ja: [["タイ社会保険 Section 40（自営業）", "月฿70〜฿300（プラン3で年฿3,600）"], ["基礎控除・非課税枠", "基礎控除฿60,000＋経費控除（課税所得฿150,000まで0%）"]],
      de: [["Sozialversicherung Sec. 40 (Thailand)", "฿70–฿300/Monat (฿3.600/Jahr Option 3)"], ["Grundfreibetrag", "฿60.000 Freibetrag + 0 % bis ฿150.000"]],
      ko: [["태국 사회보험 Section 40 (자영업)", "월 ฿70~฿300 (연 ฿3,600 플랜 3)"], ["기본공제 및 면세 구간", "개인 기본공제 ฿60,000 (과세표준 ฿150,000 이하 0%)"]],
      es: [["Seguridad Social Sec. 40 (Tailandia)", "฿70–฿300/mes (฿3.600/año opción 3)"], ["Deducciones PIT", "฿60.000 personal + 0 % hasta ฿150.000"]],
      it: [["Previdenza Sec. 40 (Thailandia)", "฿70–฿300/mese (฿3.600/anno opzione 3)"], ["Deduzioni PIT", "฿60.000 personale + 0 % fino a ฿150.000"]],
      fr: [["Sécurité sociale Sec. 40 (Thaïlande)", "฿70–฿300/mois (฿3 600/an option 3)"], ["Abattements PIT", "฿60 000 personnel + 0 % jusqu'à ฿150 000"]],
      pt: [["Segurança Social Sec. 40 (Tailândia)", "฿70–฿300/mês (฿3.600/ano opção 3)"], ["Deduções PIT", "฿60.000 pessoal + 0% até ฿150.000"]],
      th: [["ประกันสังคม มาตรา 40 (อาชีพอิสระ)", "฿70–฿300/เดือน (ทางเลือก 3 ปีละ ฿3,600)"], ["ค่าลดหย่อนและยกเว้นภาษี", "ค่าลดหย่อนส่วนตัว ฿60,000 + เงินได้สุทธิ ฿150,000 แรก 0%"]],
      ar: [["الضمان الاجتماعي التايلاندي (مادة 40)", "70–300 بات شهريًا (3,600 بات سنويًا)"], ["الإعفاءات الضريبية", "إعفاء شخصي 60,000 بات و0% لأول 150,000 بات"]]
    }
  };

  function localizeInsuranceSummary(country, lang) {
    if (!country) return [];
    var pack = INSURANCE_BY_COUNTRY[country.code];
    if (pack && (pack[lang] || pack.en)) {
      var rows = pack[lang] || pack.en;
      return rows.map(function (r) { return { name: r[0], rate: r[1] }; });
    }
    return country.insuranceSummary || [];
  }

  function getToken(lang, key) {
    var t = UI_TOKENS[lang] || UI_TOKENS.en;
    return t[key] || UI_TOKENS.en[key] || "";
  }

  I18N_MOD.localizePreset = localizePreset;
  I18N_MOD.localizeAddon = localizeAddon;
  I18N_MOD.localizeRegionLabel = localizeRegionLabel;
  I18N_MOD.localizeRegionNote = localizeRegionNote;
  I18N_MOD.localizeInsuranceSummary = localizeInsuranceSummary;
  I18N_MOD.getToken = getToken;
})(typeof window !== "undefined" ? window : globalThis);
