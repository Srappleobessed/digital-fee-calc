// Full 7-language (EN, JA, DE, KO, ES, IT, FR) translations & interactive switcher
// for TakeHome About/Sources (/about) and Privacy/Affiliate Disclosure (/privacy) pages.
(function (root) {
  "use strict";

  var SUPPORTED = ["en", "ja", "de", "ko", "es", "it", "fr", "pt", "th", "ar"];
  var NATIVE_NAMES = {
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

  var PAGES_I18N = {
    en: {
      navCalc: "Calculator",
      navAbout: "Sources",
      navPrivacy: "Privacy",
      darkMode: "Dark",
      lightMode: "Light",
      backCalc: "← Back to Calculator",
      footerNote: "Made independently. All brand names belong to their owners. Estimates only — always confirm live rates.",

      // About page
      aboutDocTitle: "About & Official Sources — TakeHome.",
      aboutTitle: "About & Official Sources",
      aboutLead: "How TakeHome calculates 16-country progressive taxes, mandatory social insurance, and 64 payment/platform fees — plus every official source we monitor.",
      aboutH2Purpose: "Purpose",
      aboutPPurpose: "TakeHome is a fast, 100% client-side calculator for independent creators, freelancers, and small merchants. It helps you estimate real post-tax take-home pay across 16 countries (378 prefectures, states, provinces, and cantons), compare 64 global & local payment methods (PayPay, Visa, Mastercard, Amex, JCB, Stripe, PayPal, Gumroad, and more), and reverse-calculate the exact price to charge.",
      aboutH2Method: "Calculation Method",
      aboutPMethod1: "For taxes and social insurance, TakeHome applies each country's 2026 progressive marginal tax brackets slice by slice, applies standard deductions and regional/municipal/cantonal overrides, and estimates mandatory self-employed health, pension, and social contributions.",
      aboutPMethod2: "For payment and platform fees, forward mode rounds platform and processing fees to the currency's smallest unit and subtracts them from the listing price. Reverse mode solves (Target Net + Costs + Fixed Fees) / (1 - Percentage Fees) and verifies the result to the exact cent so your take-home meets or exceeds your goal.",
      aboutPMethod3: "Sales tax, VAT, GST, and bank FX spreads vary by buyer location and account settings and are excluded from base fee estimates unless explicitly toggled.",
      aboutH2TaxSources: "Official Tax & Insurance Authorities Monitored (16 Countries — 2026)",
      aboutH2FeeSources: "Official Payment & Platform Fee Sources (Verified Dec 2026)",
      aboutH2Disclaimer: "Independence Disclaimer",
      aboutPDisclaimer: "TakeHome is an independent tool and is not affiliated with, endorsed by, or sponsored by Visa, Mastercard, American Express, JCB, PayPay, Stripe, PayPal, Gumroad, Lemon Squeezy, Payhip, or any government tax authority. All trademarks belong to their respective owners.",

      // Privacy page
      privacyDocTitle: "Privacy Policy & Affiliate Disclosure — TakeHome.",
      privacyTitle: "Privacy Policy & Affiliate Disclosure",
      privacyLead: "Effective date: December 10, 2026 · Zero tracking, zero ads, 100% browser-side math.",
      privH2_1: "1. Client-Side Calculations Only",
      privP_1: "All tax, social insurance, fee, and pricing calculations run strictly inside your web browser using JavaScript. Income figures, prices, custom rates, and results you enter are never transmitted to or stored on any server operated by TakeHome.",
      privH2_2: "2. No Cookies, Ads, or Analytics Trackers",
      privP_2: "This website displays no third-party advertisements, sets no tracking cookies, and loads no behavioral analytics or ad-retargeting scripts. Static files are served via Cloudflare's global edge network, which processes standard HTTP connection metadata (such as IP address and user agent) solely for delivery and DDoS/security protection.",
      privH2_3: "3. Affiliate Disclosure",
      privP_3a: "To keep TakeHome completely free and ad-free, pages may include referral or affiliate links to lower-fee commerce platforms (clearly marked with rel=\"sponsored\" and an inline disclosure). If you click an affiliate link and sign up or make a qualifying purchase, the site operator may earn a commission at zero extra cost to you.",
      privP_3b: "All fee comparisons, rankings, and tax numbers are calculated mathematically from publicly documented rates and are never altered by affiliate relationships.",
      privH2_4: "4. Voluntary Support Links",
      privP_4: "This site includes an optional Ko-fi link for voluntary reader support. Clicking any external link (including affiliate partners, Ko-fi, or official tax authority links) takes you to a third-party website governed by its own privacy policy.",
      privH2_5: "5. Accuracy & Tax Disclaimer",
      privP_5: "All outputs are provided for planning and informational purposes only and do not constitute tax, legal, accounting, or financial advice. Always verify live tax brackets, insurance rules, and payment processor fees directly with official authorities or your provider."
    },

    ja: {
      navCalc: "計算する",
      navAbout: "データ根拠",
      navPrivacy: "プライバシー",
      darkMode: "ダーク",
      lightMode: "ライト",
      backCalc: "← 計算機に戻る",
      footerNote: "個人運営ツールです。記載の商標・サービス名は各社に帰属します。最終的な税額・料率は必ず公式ページでご確認ください。",

      aboutDocTitle: "このツールについて・公式データ根拠 — TakeHome.",
      aboutTitle: "このツールについて・公式データ根拠",
      aboutLead: "TakeHomeの16カ国（全378地域）の累進課税・社会保険計算、および64決済システムの手数料計算ロジックと、自動監視している公式サイト一覧です。",
      aboutH2Purpose: "目的",
      aboutPPurpose: "TakeHomeは、フリーランス・個人クリエイター・スモールビジネスのために作られた完全ブラウザ完結・無料の手取り計算ツールです。16カ国・全378の都道府県/州/地域ごとの税金・社会保険の目安計算に加え、PayPay・Visa・Mastercard・Amex・JCB・Stripe・PayPal・Gumroadなど64種類の決済手数料比較と「希望手取りからの売値逆算」を一画面で完結できます。",
      aboutH2Method: "計算ロジック",
      aboutPMethod1: "税金・社会保険は、各国の2026年最新の累進課税テーブルを所得区分ごとに積み上げ計算し、基礎控除・自治体/州別の税率差（日本の47都道府県別住民税・国保目安、米国50州、スイス26州、英国スコットランド独自税率など）と自営業者向け必須保険料を反映しています。",
      aboutPMethod2: "決済・プラットフォーム手数料は、順算モードではプラットフォーム料と決済処理料をそれぞれ最小通貨単位で丸めて差し引き、逆算モードでは「(希望手取り + 原価 + 固定費) ÷ (1 - 手数料率)」を算出したうえ、1円/1セント単位で検算して目標手取りを下回らない売値を提示します。",
      aboutPMethod3: "消費税・VAT・GSTおよび銀行独自の為替スプレッドは購入者地域や契約口座により異なるため、明示的なオプションを選択しない限り基本手数料計算には含めていません。",
      aboutH2TaxSources: "監視対象の各国税務・社会保険 公式サイト（16カ国・2026年）",
      aboutH2FeeSources: "主要決済・プラットフォーム公式料金ページ（2026年12月確認済）",
      aboutH2Disclaimer: "独立性に関する免責事項",
      aboutPDisclaimer: "当サイトは独立して運営されている計算ツールであり、Visa・Mastercard・American Express・JCB・PayPay・Stripe・PayPal・Gumroad・Lemon Squeezy・Payhip、および各国の税務当局とは提携・推奨・スポンサー関係にありません。記載のブランド名・商標はすべて各権利者に帰属します。",

      privacyDocTitle: "プライバシーポリシー・アフィリエイト開示 — TakeHome.",
      privacyTitle: "プライバシーポリシー・アフィリエイト開示",
      privacyLead: "発効日：2026年12月10日 ・ トラッキングなし・広告なし・完全ブラウザ完結",
      privH2_1: "1. すべての計算はブラウザ内で完結します",
      privP_1: "当サイトの税金・保険・手数料・逆算の計算処理は、すべてご利用のブラウザ内のJavaScriptのみで実行されます。入力された年収・売値・原価・カスタム料率などの数値が当サイトのサーバーへ送信・保存されることは一切ありません。",
      privH2_2: "2. Cookie・広告・解析トラッカーは不使用",
      privP_2: "当サイトは第三者広告の表示、トラッキングCookieの保存、行動解析スクリプトの読み込みを一切行っていません。静的ファイルの配信にはCloudflareを利用しており、配信およびセキュリティ保護（DDoS対策等）のために標準的なHTTP接続情報（IPアドレス等）がCloudflare側で処理される場合があります。",
      privH2_3: "3. アフィリエイト開示（PR表記）",
      privP_3a: "当サイトを完全無料・広告なしで維持するため、低手数料プラットフォーム等への紹介リンク（アフィリエイトリンク）を掲載する場合があります。該当リンクには rel=\"sponsored\" 属性と明確な注記を付与しています。リンク経由で登録・利用された場合、ユーザーに追加負担が発生することなく運営者に紹介報酬が支払われることがあります。",
      privP_3b: "すべての手数料計算・比較順位・税率シミュレーションは公開公式データから純粋に数式で算出しており、アフィリエイト提携の有無によって計算結果や順位を操作することは一切ありません。",
      privH2_4: "4. 任意支援リンク（Ko-fi）と外部サイト",
      privP_4: "ページ下部には任意で応援いただけるKo-fiへのリンクを設置しています。アフィリエイト先・Ko-fi・各国税務当局などの外部リンク先では、各外部サイトのプライバシーポリシーが適用されます。",
      privH2_5: "5. 正確性および税務・法的助言に関する免責",
      privP_5: "当サイトの計算結果は計画・目安確認のための参考値であり、税務・法務・会計・金融の専門的助言を構成するものではありません。最終的な申告税額・保険料・決済手数料は、必ず各国税務当局・自治体・各決済事業者の公式案内または専門家にご確認ください。"
    },

    de: {
      navCalc: "Rechner",
      navAbout: "Quellen",
      navPrivacy: "Datenschutz",
      darkMode: "Dunkel",
      lightMode: "Hell",
      backCalc: "← Zurück zum Rechner",
      footerNote: "Unabhängiges Projekt. Alle Markennamen gehören ihren jeweiligen Eigentümern. Nur Schätzwerte — bitte offizielle Tarife prüfen.",

      aboutDocTitle: "Über TakeHome & Offizielle Quellen",
      aboutTitle: "Über TakeHome & Offizielle Quellen",
      aboutLead: "Wie TakeHome Einkommensteuer, Sozialabgaben in 16 Ländern (378 Regionen) sowie 64 Zahlungs- und Plattformgebühren berechnet — inklusive aller überwachten Amtsquellen.",
      aboutH2Purpose: "Zweck",
      aboutPPurpose: "TakeHome ist ein schneller, rein browserbasierter Rechner für Selbstständige, Creator und kleine Händler. Berechnen Sie Ihr reales Netto nach Einkommensteuer und Sozialversicherung in 16 Ländern (alle 16 deutschen Bundesländer, 26 Schweizer Kantone, 50 US-Staaten, 47 japanische Präfekturen u. v. m.) und vergleichen Sie 64 Zahlungsarten wie Visa, Mastercard, Amex, JCB, PayPay, Stripe, PayPal, SEPA und Klarna.",
      aboutH2Method: "Berechnungsmethode",
      aboutPMethod1: "Für Steuern und Pflichtversicherungen wendet TakeHome die offiziellen progressiven Steuertarife 2026 stufenweise an, berücksichtigt Grundfreibeträge sowie regionale Unterschiede (z. B. Kirchensteuer 8 %/9 %, Kantone, Bundesstaaten) und schätzt Pflichtbeiträge für Kranken- und Rentenversicherung.",
      aboutPMethod2: "Bei Zahlungsgebühren werden im Vorwärtsmodus Plattform- und Transaktionsgebühren jeweils auf den Cent gerundet abgezogen. Im Rückwärtsmodus löst der Rechner (Ziel-Netto + Kosten + Fixgebühr) / (1 - Prozentgebühr) und prüft das Ergebnis centgenau.",
      aboutPMethod3: "Umsatzsteuer/MwSt. sowie bankeigene Wechselkursaufschläge hängen vom Käuferland und Konto ab und sind nur enthalten, wenn sie explizit als Option aktiviert werden.",
      aboutH2TaxSources: "Überwachte offizielle Steuer- & Sozialversicherungsquellen (16 Länder, 2026)",
      aboutH2FeeSources: "Offizielle Gebührenquellen für Zahlungsanbieter (Geprüft Dez. 2026)",
      aboutH2Disclaimer: "Unabhängigkeitshinweis",
      aboutPDisclaimer: "TakeHome ist ein unabhängiges Werkzeug und steht in keiner Verbindung zu Visa, Mastercard, American Express, JCB, PayPay, Stripe, PayPal, Gumroad, Lemon Squeezy, Payhip oder Finanzbehörden. Alle Marken gehören ihren jeweiligen Inhabern.",

      privacyDocTitle: "Datenschutz & Affiliate-Hinweis — TakeHome.",
      privacyTitle: "Datenschutz & Affiliate-Hinweis",
      privacyLead: "Stand: 10. Dezember 2026 · Kein Tracking, keine Werbung, 100 % lokal im Browser.",
      privH2_1: "1. Ausschließlich lokale Berechnung im Browser",
      privP_1: "Alle Steuer-, Versicherungs- und Gebührenberechnungen laufen vollständig lokal in Ihrem Browser per JavaScript. Eingegebene Einkommen, Preise oder eigene Gebührensätze werden niemals an einen Server von TakeHome übertragen oder gespeichert.",
      privH2_2: "2. Keine Cookies, Werbung oder Tracking-Skripte",
      privP_2: "Diese Website schaltet keine Drittanbieter-Werbung, setzt keine Tracking-Cookies und lädt keine Analyse- oder Werbeskripte. Die Auslieferung der statischen Dateien erfolgt über Cloudflare, das standardmäßige HTTP-Verbindungsdaten (z. B. IP-Adresse) ausschließlich für Netzwerkauslieferung und Sicherheit verarbeitet.",
      privH2_3: "3. Affiliate-Hinweis (Transparenz)",
      privP_3a: "Um TakeHome kostenlos und werbefrei zu betreiben, kann die Seite Partnerlinks zu günstigeren Verkaufsplattformen enthalten (gekennzeichnet mit rel=\"sponsored\" und einem klaren Hinweis). Bei einer Anmeldung über einen solchen Link erhält der Betreiber ggf. eine Provision — für Sie entstehen keinerlei Mehrkosten.",
      privP_3b: "Alle Gebührenvergleiche und Steuerwerte werden rein mathematisch aus öffentlich dokumentierten Tarifen berechnet und niemals durch Partnerschaften beeinflusst.",
      privH2_4: "4. Freiwillige Unterstützung & externe Links",
      privP_4: "Optional wird ein Ko-fi-Link zur freiwilligen Unterstützung angezeigt. Beim Klick auf externe Links (Partner, Ko-fi oder Behörden) gelten die Datenschutzbestimmungen der jeweiligen Zielseite.",
      privH2_5: "5. Haftungsausschluss (Keine Steuerberatung)",
      privP_5: "Alle Ergebnisse dienen ausschließlich der unverbindlichen Planung und stellen keine Steuer-, Rechts- oder Finanzberatung dar. Bitte prüfen Sie aktuelle Sätze stets direkt bei Behörden oder Zahlungsanbietern."
    },

    ko: {
      navCalc: "계산기",
      navAbout: "데이터 출처",
      navPrivacy: "개인정보·공시",
      darkMode: "다크",
      lightMode: "라이트",
      backCalc: "← 계산기로 돌아가기",
      footerNote: "독립 운영 도구입니다. 모든 브랜드명과 상표는 각 소유자에게 귀속됩니다. 추정치이므로 공식 요율을 반드시 확인하세요.",

      aboutDocTitle: "소개 및 공식 데이터 출처 — TakeHome.",
      aboutTitle: "소개 및 공식 데이터 출처",
      aboutLead: "TakeHome이 16개국(총 378개 지역) 누진세·사회보험과 64개 결제·플랫폼 수수료를 계산하는 방식과 공식 모니터링 출처입니다.",
      aboutH2Purpose: "목적",
      aboutPPurpose: "TakeHome은 프리랜서·1인 크리에이터·소상공인을 위한 100% 브라우저 기반 무료 실수령액 계산기입니다. 한국 17개 시·도, 일본 47개 도도부현, 미국 50개 주 등 16개국 378개 지역의 세금·사회보험 시뮬레이션과 Visa, Mastercard, Amex, JCB, PayPay, 카카오페이, 토스페이먼츠, Stripe, PayPal 등 64개 결제 수단 수수료 비교 및 목표 금액 역산 기능을 제공합니다.",
      aboutH2Method: "계산 방식",
      aboutPMethod1: "세금 및 사회보험은 각국 2026년 공식 누진세 구간표를 과세표준 구간별로 합산하고, 기본공제·지역별 지방세/주세 차이 및 자영업자 필수 연금·건강보험료를 반영해 산출합니다.",
      aboutPMethod2: "결제 수수료 정산 모드에서는 플랫폼 수수료와 결제 대행 수수료를 최소 통화 단위로 반올림해 차감하며, 역산 모드에서는 (목표 실수령액 + 원가 + 고정 수수료) / (1 - 수수료율)을 계산한 뒤 1원/1센트 단위까지 검증해 목표액 이상을 보장하는 판매가를 제시합니다.",
      aboutPMethod3: "부가가치세(VAT/GST) 및 은행 환전 스프레드는 구매자 지역과 정산 계좌 조건에 따라 다르므로 별도 옵션을 켜지 않는 한 기본 수수료에 포함되지 않습니다.",
      aboutH2TaxSources: "모니터링 중인 각국 공식 세무·보험 기관 (16개국 · 2026년)",
      aboutH2FeeSources: "주요 결제·플랫폼 공식 요금 페이지 (2026년 12월 확인)",
      aboutH2Disclaimer: "독립성 고지",
      aboutPDisclaimer: "TakeHome은 독립적인 도구이며 Visa, Mastercard, American Express, JCB, PayPay, 카카오페이, 토스페이먼츠, Stripe, PayPal, Gumroad, Lemon Squeezy, Payhip 또는 각국 국세청과 제휴·후원 관계가 없습니다.",

      privacyDocTitle: "개인정보처리방침 및 제휴 공시 — TakeHome.",
      privacyTitle: "개인정보처리방침 및 제휴 공시",
      privacyLead: "시행일: 2026년 12월 10일 · 추적 없음 · 광고 없음 · 100% 브라우저 로컬 계산",
      privH2_1: "1. 브라우저 내 로컬 계산 전용",
      privP_1: "모든 세금, 사회보험, 수수료 및 가격 역산 계산은 사용자의 웹 브라우저 내 JavaScript로만 실행됩니다. 입력하신 소득, 판매가, 원가 및 사용자 지정 요율은 TakeHome 서버로 전송되거나 저장되지 않습니다.",
      privH2_2: "2. 쿠키·광고·행동 분석 트래커 미사용",
      privP_2: "본 사이트는 제3자 광고를 표시하지 않으며 추적 쿠키나 행동 분석 스크립트를 사용하지 않습니다. 정적 파일은 Cloudflare를 통해 제공되며, 네트워크 전송 및 보안 보호 목적의 표준 HTTP 접속 정보만 Cloudflare에서 처리될 수 있습니다.",
      privH2_3: "3. 제휴 링크(어필리에이트) 공시",
      privP_3a: "무료·무광고 운영을 유지하기 위해 수수료가 낮은 플랫폼으로 연결되는 추천/제휴 링크가 포함될 수 있습니다(rel=\"sponsored\" 및 안내 문구 표기). 해당 링크를 통해 가입하거나 이용하실 경우 사용자에게 추가 비용 없이 운영자에게 소정의 수수료가 지급될 수 있습니다.",
      privP_3b: "모든 수수료 비교 순위와 세금 계산은 공개된 공식 요율표에 따라 수학적으로만 계산되며 제휴 여부로 결과가 왜곡되지 않습니다.",
      privH2_4: "4. 자발적 후원 링크 및 외부 사이트",
      privP_4: "페이지 하단에 자발적 후원을 위한 Ko-fi 링크가 표시될 수 있습니다. 외부 링크(제휴사, Ko-fi, 각국 세무 당국)로 이동하면 해당 웹사이트의 개인정보처리방침이 적용됩니다.",
      privH2_5: "5. 정확성 및 세무·법률 자문 면책",
      privP_5: "계산 결과는 참고 및 계획 수립용 추정치이며 세무·법률·회계·재무 자문을 대체하지 않습니다. 실제 신고 세액과 결제 수수료는 반드시 공식 기관 및 이용 중인 결제사를 통해 최종 확인하세요."
    },

    es: {
      navCalc: "Calculadora",
      navAbout: "Fuentes",
      navPrivacy: "Privacidad",
      darkMode: "Oscuro",
      lightMode: "Claro",
      backCalc: "← Volver a la calculadora",
      footerNote: "Herramienta independiente. Todas las marcas pertenecen a sus titulares. Solo estimaciones — confirma siempre las tarifas vigentes.",

      aboutDocTitle: "Acerca de y Fuentes Oficiales — TakeHome.",
      aboutTitle: "Acerca de y Fuentes Oficiales",
      aboutLead: "Cómo calcula TakeHome impuestos progresivos en 16 países (378 regiones), seguridad social y 64 sistemas de pago, junto con todas las fuentes oficiales.",
      aboutH2Purpose: "Propósito",
      aboutPPurpose: "TakeHome es una calculadora ligera 100 % en el navegador para creadores, autónomos y pequeños comercios. Permite estimar el neto real tras impuestos y seguridad social en 16 países (las 19 comunidades y ciudades autónomas de España, 50 estados de EE. UU., 47 prefecturas de Japón y más), comparar 64 métodos de pago (Visa, Mastercard, Amex, JCB, PayPay, Stripe, PayPal, SEPA, Klarna) y calcular el precio inverso exacto.",
      aboutH2Method: "Método de cálculo",
      aboutPMethod1: "Para impuestos y seguros obligatorios, TakeHome aplica los tramos progresivos oficiales de 2026 tramo por tramo, incorpora mínimos/deducciones y variaciones regionales (IRPF autonómico, cantones, estados) y estima las cuotas de autónomos.",
      aboutPMethod2: "Para comisiones, el modo directo redondea cada comisión al céntimo y la resta del precio bruto. El modo inverso resuelve (Neto objetivo + Costes + Comisiones fijas) / (1 - Porcentaje) y verifica al céntimo que tu neto alcance o supere el objetivo.",
      aboutPMethod3: "IVA, impuestos de venta y márgenes bancarios de cambio dependen del país del comprador y quedan fuera de la tarifa base salvo que se activen expresamente.",
      aboutH2TaxSources: "Autoridades fiscales y de seguridad social monitorizadas (16 países — 2026)",
      aboutH2FeeSources: "Fuentes oficiales de tarifas de pago y plataformas (Verificado dic. 2026)",
      aboutH2Disclaimer: "Aviso de independencia",
      aboutPDisclaimer: "TakeHome es una herramienta independiente y no está afiliada ni patrocinada por Visa, Mastercard, American Express, JCB, PayPay, Stripe, PayPal, Gumroad, Lemon Squeezy, Payhip ni ninguna autoridad tributaria.",

      privacyDocTitle: "Política de Privacidad y Divulgación de Afiliados — TakeHome.",
      privacyTitle: "Política de Privacidad y Divulgación de Afiliados",
      privacyLead: "Fecha de vigencia: 10 de diciembre de 2026 · Sin rastreo, sin anuncios, 100 % local.",
      privH2_1: "1. Cálculos exclusivamente en el navegador",
      privP_1: "Todos los cálculos de impuestos, cuotas y comisiones se ejecutan localmente en tu navegador mediante JavaScript. Los ingresos, precios o tarifas que introduzcas nunca se envían ni almacenan en servidores propios.",
      privH2_2: "2. Sin cookies, anuncios ni rastreadores",
      privP_2: "Este sitio no muestra publicidad de terceros, no instala cookies de seguimiento ni carga scripts de analítica conductual. Los archivos estáticos se entregan a través de Cloudflare, que puede procesar metadatos HTTP estándar (como la dirección IP) únicamente para entrega y seguridad.",
      privH2_3: "3. Divulgación de enlaces de afiliado",
      privP_3a: "Para mantener TakeHome gratis y sin anuncios, podemos incluir enlaces de afiliado a plataformas con comisiones más bajas (marcados con rel=\"sponsored\" y aviso visible). Si te registras mediante uno de estos enlaces, el operador puede recibir una comisión sin coste adicional para ti.",
      privP_3b: "Las comparativas y cálculos se derivan exclusivamente de tarifas públicas documentadas y nunca se alteran por acuerdos de afiliación.",
      privH2_4: "4. Enlaces de apoyo voluntario y terceros",
      privP_4: "Podemos mostrar un enlace opcional a Ko-fi para apoyo voluntario. Al pulsar cualquier enlace externo (afiliados, Ko-fi o webs oficiales) pasarás a sitios regidos por sus propias políticas de privacidad.",
      privH2_5: "5. Exención de responsabilidad fiscal",
      privP_5: "Los resultados son únicamente informativos y orientativos, y no constituyen asesoramiento fiscal, legal ni financiero. Verifica siempre los tipos vigentes directamente con Hacienda o tu proveedor de pagos."
    },

    it: {
      navCalc: "Calcolatore",
      navAbout: "Fonti",
      navPrivacy: "Privacy",
      darkMode: "Scuro",
      lightMode: "Chiaro",
      backCalc: "← Torna al calcolatore",
      footerNote: "Strumento indipendente. Tutti i marchi appartengono ai rispettivi proprietari. Solo stime — verifica sempre le tariffe ufficiali.",

      aboutDocTitle: "Informazioni e Fonti Ufficiali — TakeHome.",
      aboutTitle: "Informazioni e Fonti Ufficiali",
      aboutLead: "Come TakeHome calcola imposte progressive in 16 paesi (378 regioni), contributi previdenziali e 64 sistemi di pagamento, con tutte le fonti ufficiali monitorate.",
      aboutH2Purpose: "Scopo",
      aboutPPurpose: "TakeHome è un calcolatore leggero 100 % lato browser per creator, freelance e piccoli esercenti. Permette di stimare il netto reale dopo tasse e contributi in 16 paesi (tutte le 20 regioni italiane, 50 stati USA, 47 prefetture giapponesi, 26 cantoni svizzeri, ecc.), confrontare 64 metodi di pagamento (Visa, Mastercard, Amex, JCB, PayPay, Satispay, Stripe, PayPal, SEPA) e calcolare il prezzo inverso esatto.",
      aboutH2Method: "Metodo di calcolo",
      aboutPMethod1: "Per tasse e contributi obbligatori, TakeHome applica gli scaglioni progressivi 2026 fascia per fascia, integra deduzioni e addizionali regionali/comunali (es. Lombardia vs Lazio, cantoni, stati) e stima contributi previdenziali/sanitari per autonomi.",
      aboutPMethod2: "Per le commissioni, la modalità diretta arrotonda al centesimo e sottrae le commissioni dal prezzo lordo; la modalità inversa risolve (Netto desiderato + Costi + Fissi) / (1 - Percentuale) verificando il risultato al centesimo.",
      aboutPMethod3: "IVA e commissioni bancarie di cambio dipendono dal paese dell'acquirente e sono esclusi dalla stima base salvo attivazione esplicita.",
      aboutH2TaxSources: "Autorità fiscali e previdenziali monitorate (16 paesi — 2026)",
      aboutH2FeeSources: "Fonti ufficiali tariffe pagamenti e piattaforme (Verificato dic. 2026)",
      aboutH2Disclaimer: "Dichiarazione di indipendenza",
      aboutPDisclaimer: "TakeHome è uno strumento indipendente e non è affiliato né sponsorizzato da Visa, Mastercard, American Express, JCB, PayPay, Satispay, Stripe, PayPal, Gumroad, Lemon Squeezy, Payhip o autorità fiscali.",

      privacyDocTitle: "Informativa Privacy e Divulgazione Affiliazione — TakeHome.",
      privacyTitle: "Informativa Privacy e Divulgazione Affiliazione",
      privacyLead: "In vigore dal 10 dicembre 2026 · Zero tracciamento, zero pubblicità, 100 % nel browser.",
      privH2_1: "1. Calcoli esclusivamente nel browser",
      privP_1: "Tutti i calcoli fiscali, contributivi e di commissioni vengono eseguiti localmente nel browser via JavaScript. Redditi, prezzi e tariffe inseriti non vengono mai trasmessi né salvati sui nostri server.",
      privH2_2: "2. Nessun cookie, annuncio o tracker",
      privP_2: "Questo sito non mostra pubblicità di terze parti, non imposta cookie di profilazione e non carica script di tracciamento comportamentale. I file statici sono distribuiti tramite Cloudflare, che tratta metadati HTTP standard (come l'IP) solo per distribuzione e sicurezza.",
      privH2_3: "3. Divulgazione link di affiliazione",
      privP_3a: "Per mantenere TakeHome gratuito e senza pubblicità, il sito può includere link di affiliazione verso piattaforme con commissioni inferiori (contrassegnati con rel=\"sponsored\" e avviso esplicito). Se ti registri tramite un link affiliato, il gestore può ricevere una commissione senza alcun costo aggiuntivo per te.",
      privP_3b: "Tutti i confronti e i numeri sono calcolati matematicamente da listini pubblici ufficiali e non sono mai alterati da rapporti di affiliazione.",
      privH2_4: "4. Link di supporto volontario e siti esterni",
      privP_4: "Il sito può includere un link facoltativo a Ko-fi per supporto volontario. I link esterni (partner, Ko-fi, enti fiscali) rimandano a siti regolati dalle rispettive informative privacy.",
      privH2_5: "5. Esclusione di responsabilità fiscale",
      privP_5: "I risultati hanno scopo puramente informativo e orientativo e non costituiscono consulenza fiscale, legale o finanziaria. Verifica sempre le aliquote aggiornate presso l'Agenzia delle Entrate o il tuo fornitore."
    },

    fr: {
      navCalc: "Calculateur",
      navAbout: "Sources",
      navPrivacy: "Confidentialité",
      darkMode: "Sombre",
      lightMode: "Clair",
      backCalc: "← Retour au calculateur",
      footerNote: "Outil indépendant. Toutes les marques appartiennent à leurs propriétaires respectifs. Estimations uniquement — vérifiez toujours les tarifs officiels.",

      aboutDocTitle: "À propos et Sources Officielles — TakeHome.",
      aboutTitle: "À propos et Sources Officielles",
      aboutLead: "Comment TakeHome calcule l'impôt progressif dans 16 pays (378 régions), les cotisations sociales et 64 moyens de paiement — avec toutes nos sources officielles.",
      aboutH2Purpose: "Objectif",
      aboutPPurpose: "TakeHome est un calculateur rapide 100 % côté navigateur destiné aux indépendants, créateurs et commerçants. Il permet d'estimer votre net réel après impôts et cotisations dans 16 pays (les 18 régions françaises dont les DROM, 26 cantons suisses, 13 provinces canadiennes, 47 préfectures japonaises, 50 États américains, etc.), de comparer 64 moyens de paiement (Visa, Mastercard, Amex, JCB, PayPay, Stripe, PayPal, SEPA, Klarna) et de calculer le prix de vente exact à facturer.",
      aboutH2Method: "Méthode de calcul",
      aboutPMethod1: "Pour les impôts et cotisations obligatoires, TakeHome applique les barèmes progressifs 2026 tranche par tranche, intègre les abattements/déductions et spécificités régionales (abattement DROM -30 %/-40 %, cantons, provinces) ainsi que les charges sociales des indépendants.",
      aboutPMethod2: "Pour les frais de paiement, le mode direct arrondit chaque commission au centime près avant de la soustraire du prix brut. Le mode inversé résout (Net souhaité + Coûts + Frais fixes) / (1 - Pourcentage) et vérifie le résultat au centime près.",
      aboutPMethod3: "La TVA et les marges de change bancaires dépendent du pays de l'acheteur et sont exclues de l'estimation de base sauf option activée.",
      aboutH2TaxSources: "Autorités fiscales et sociales surveillées (16 pays — 2026)",
      aboutH2FeeSources: "Sources officielles des frais de paiement et plateformes (Vérifié déc. 2026)",
      aboutH2Disclaimer: "Clause d'indépendance",
      aboutPDisclaimer: "TakeHome est un outil indépendant, non affilié et non sponsorisé par Visa, Mastercard, American Express, JCB, PayPay, Stripe, PayPal, Gumroad, Lemon Squeezy, Payhip ou toute administration fiscale.",

      privacyDocTitle: "Politique de Confidentialité et Transparence Affiliation — TakeHome.",
      privacyTitle: "Politique de Confidentialité et Transparence Affiliation",
      privacyLead: "Date d'effet : 10 décembre 2026 · Zéro suivi, zéro publicité, 100 % local.",
      privH2_1: "1. Calculs uniquement côté navigateur",
      privP_1: "Tous les calculs d'impôts, de cotisations et de commissions s'exécutent localement dans votre navigateur via JavaScript. Les revenus, prix et taux saisis ne sont jamais envoyés ni stockés sur un serveur exploité par TakeHome.",
      privH2_2: "2. Aucun cookie, publicité ni traceur",
      privP_2: "Ce site n'affiche aucune publicité tierce, ne dépose aucun cookie de suivi et ne charge aucun script d'analyse comportementale. Les fichiers statiques sont servis par Cloudflare, qui peut traiter des métadonnées HTTP standard (telles que l'adresse IP) uniquement pour la diffusion et la sécurité.",
      privH2_3: "3. Mention d'affiliation",
      privP_3a: "Afin de garder TakeHome gratuit et sans publicité, le site peut inclure des liens d'affiliation vers des plateformes à frais réduits (signalés par rel=\"sponsored\" et une mention claire). Si vous vous inscrivez via un lien affilié, l'éditeur peut percevoir une commission sans aucun surcoût pour vous.",
      privP_3b: "Les comparaisons et chiffres sont calculés mathématiquement à partir des grilles tarifaires publiques officielles et ne sont jamais modifiés par des partenariats.",
      privH2_4: "4. Liens de soutien volontaire et sites externes",
      privP_4: "Un lien facultatif vers Ko-fi peut être proposé pour soutenir le projet. Tout clic vers un site externe (partenaires, Ko-fi, administrations) vous soumet à la politique de confidentialité de ce site tiers.",
      privH2_5: "5. Clause de non-responsabilité fiscale",
      privP_5: "Les résultats sont fournis à titre purement indicatif et ne constituent pas un conseil fiscal, juridique, comptable ou financier. Vérifiez toujours les barèmes officiels en vigueur auprès des administrations ou de votre prestataire."
    },

    pt: {
      navCalc: "Calculadora",
      navAbout: "Fontes",
      navPrivacy: "Privacidade",
      darkMode: "Escuro",
      lightMode: "Claro",
      backCalc: "← Voltar à calculadora",
      footerNote: "Ferramenta independente. Todas as marcas pertencem aos respetivos titulares. Apenas estimativas — confirme sempre as taxas oficiais.",
      aboutDocTitle: "Sobre e Fontes Oficiais — TakeHome.",
      aboutTitle: "Sobre e Fontes Oficiais",
      aboutLead: "Como o TakeHome calcula impostos progressivos em 16 países (378 regiões), segurança social e 81 sistemas de pagamento e marketplaces.",
      aboutH2Purpose: "Objetivo",
      aboutPPurpose: "O TakeHome é uma calculadora leve 100% no navegador para criadores, freelancers e pequenos comerciantes. Permite estimar o rendimento líquido real após impostos em 16 países (incluindo todos os 20 distritos e regiões autónomas de Portugal), comparar 81 métodos de pagamento (MB WAY, Visa, Mastercard, Amex, JCB, PayPay, Stripe, PayPal, eBay, Etsy) e calcular o preço inverso exato.",
      aboutH2Method: "Método de cálculo",
      aboutPMethod1: "Para impostos e segurança social, o TakeHome aplica os escalões progressivos oficiais de 2026 por fatias, considera deduções e reduções regionais (Madeira, Açores, cantões suíços, estados dos EUA) e estima contribuições obrigatórias.",
      aboutPMethod2: "Para taxas de pagamento, o modo direto arredonda ao cêntimo e subtrai ao preço bruto; o modo inverso resolve (Líquido desejado + Custos + Taxas fixas) / (1 - Percentagem) com verificação ao cêntimo.",
      aboutPMethod3: "IVA, impostos sobre vendas e spreads cambiais dependem da localização do comprador e ficam excluídos da estimativa base salvo seleção explícita.",
      aboutH2TaxSources: "Autoridades fiscais e de segurança social monitorizadas (16 países — 2026)",
      aboutH2FeeSources: "Fontes oficiais de taxas de pagamento e plataformas (Verificado dez. 2026)",
      aboutH2Disclaimer: "Declaração de independência",
      aboutPDisclaimer: "O TakeHome é independente e não é afiliado nem patrocinado por Visa, Mastercard, American Express, JCB, PayPay, Stripe, PayPal, Gumroad, eBay, Etsy ou qualquer autoridade fiscal.",
      privacyDocTitle: "Política de Privacidade e Divulgação de Afiliados — TakeHome.",
      privacyTitle: "Política de Privacidade e Divulgação de Afiliados",
      privacyLead: "Em vigor desde 10 de dezembro de 2026 · Sem rastreamento, sem anúncios, 100% no navegador.",
      privH2_1: "1. Cálculos apenas no navegador",
      privP_1: "Todos os cálculos correm localmente no seu navegador em JavaScript. Os valores de rendimentos, preços ou taxas nunca são enviados nem armazenados em servidores próprios.",
      privH2_2: "2. Sem cookies, anúncios nem rastreadores",
      privP_2: "Este site não exibe anúncios de terceiros, não grava cookies de rastreamento nem carrega scripts de analítica comportamental. Os ficheiros estáticos são servidos via Cloudflare apenas para entrega e segurança.",
      privH2_3: "3. Divulgação de afiliados",
      privP_3a: "Para manter o TakeHome gratuito e sem anúncios, podem existir links de afiliado para plataformas com taxas reduzidas (identificados com rel=\"sponsored\" e aviso claro). Ao registar-se por esse link, o operador pode receber uma comissão sem custo extra para si.",
      privP_3b: "Todas as comparações e cálculos derivam matematicamente de tabelas públicas oficiais e nunca são alterados por parcerias.",
      privH2_4: "4. Apoio voluntário e sites externos",
      privP_4: "O site pode exibir um link opcional para o Ko-fi. Ao clicar em links externos (parceiros, Ko-fi ou Finanças), aplicam-se as políticas de privacidade desses sites.",
      privH2_5: "5. Aviso de isenção fiscal",
      privP_5: "Os resultados servem apenas para planeamento informativo e não constituem aconselhamento fiscal, jurídico ou financeiro. Confirme sempre os valores oficiais vigentes."
    },

    th: {
      navCalc: "เครื่องคำนวณ",
      navAbout: "แหล่งข้อมูล",
      navPrivacy: "ความเป็นส่วนตัว",
      darkMode: "โหมดมืด",
      lightMode: "โหมดสว่าง",
      backCalc: "← กลับไปที่เครื่องคำนวณ",
      footerNote: "เครื่องมืออิสระ เครื่องหมายการค้าทั้งหมดเป็นของเจ้าของแต่ละราย ใช้เพื่อการประมาณการเท่านั้น โปรดตรวจสอบอัตราทางการเสมอ",
      aboutDocTitle: "เกี่ยวกับเครื่องมือและแหล่งข้อมูลทางการ — TakeHome.",
      aboutTitle: "เกี่ยวกับเครื่องมือและแหล่งข้อมูลทางการ",
      aboutLead: "วิธีที่ TakeHome คำนวณภาษีอัตราก้าวหน้า 16 ประเทศ (378 พื้นที่) ประกันสังคม และค่าธรรมเนียม 81 ช่องทางชำระเงินและมาร์เก็ตเพลส",
      aboutH2Purpose: "วัตถุประสงค์",
      aboutPPurpose: "TakeHome เป็นเครื่องคำนวณฟรีที่ทำงานในเบราว์เซอร์ 100% สำหรับฟรีแลนซ์ ครีเอเตอร์ และร้านค้าออนไลน์ ช่วยประเมินเงินสุทธิหลังหักภาษีและประกันสังคมใน 16 ประเทศ (ครบทั้ง 77 จังหวัดของไทย 47 จังหวัดญี่ปุ่น 50 รัฐสหรัฐฯ) เปรียบเทียบค่าธรรมเนียม 81 ช่องทาง (PromptPay, Shopee, GrabPay, Visa, Mastercard, Amex, JCB, PayPay, Stripe, eBay, Etsy) และคำนวณราคาขายย้อนกลับอย่างแม่นยำ",
      aboutH2Method: "วิธีการคำนวณ",
      aboutPMethod1: "สำหรับภาษีและประกันสังคม ระบบคำนวณตามขั้นบันไดภาษีทางการปี 2026 ทีละช่วง หักค่าลดหย่อนพื้นฐาน ภาษีท้องถิ่น/รัฐ และประมาณการเงินสมทบประกันสังคมภาคบังคับ",
      aboutPMethod2: "สำหรับค่าธรรมเนียม โหมดปกติจะปัดเศษและหักค่าแพลตฟอร์มและค่าบัตรออกจากราคาขาย ส่วนโหมดย้อนกลับคำนวณจาก (ยอดสุทธิที่ต้องการ + ต้นทุน + ค่าธรรมเนียมคงที่) ÷ (1 - เปอร์เซ็นต์รวม) และตรวจสอบซ้ำจนแม่นยำ",
      aboutPMethod3: "ภาษีมูลค่าเพิ่ม (VAT/GST) และส่วนต่างอัตราแลกเปลี่ยนของธนาคารขึ้นอยู่กับประเทศผู้ซื้อ จึงไม่รวมในอัตราพื้นฐานเว้นแต่จะเลือกเปิดใช้งานเพิ่มเติม",
      aboutH2TaxSources: "หน่วยงานภาษีและประกันสังคมทางการที่เฝ้าติดตาม (16 ประเทศ — 2026)",
      aboutH2FeeSources: "แหล่งข้อมูลอัตราค่าธรรมเนียมแพลตฟอร์มและช่องทางชำระเงิน (ตรวจสอบ ธ.ค. 2026)",
      aboutH2Disclaimer: "คำชี้แจงความเป็นอิสระ",
      aboutPDisclaimer: "TakeHome เป็นเครื่องมืออิสระ ไม่มีส่วนเกี่ยวข้องหรือได้รับการสนับสนุนจาก Visa, Mastercard, American Express, JCB, PayPay, Shopee, Stripe, PayPal, eBay, Etsy หรือกรมสรรพากรของประเทศใดๆ",
      privacyDocTitle: "นโยบายความเป็นส่วนตัวและการเปิดเผยลิงก์แนะนำ — TakeHome.",
      privacyTitle: "นโยบายความเป็นส่วนตัวและการเปิดเผยลิงก์แนะนำ",
      privacyLead: "มีผลตั้งแต่ 10 ธันวาคม 2026 · ไม่มีการติดตาม ไม่มีโฆษณา คำนวณในเบราว์เซอร์ 100%",
      privH2_1: "1. การคำนวณทั้งหมดทำในเบราว์เซอร์ของคุณเท่านั้น",
      privP_1: "การคำนวณภาษี ประกันสังคม และค่าธรรมเนียมทั้งหมดรันด้วย JavaScript ในเบราว์เซอร์ของคุณโดยตรง ตัวเลขรายได้ ราคาขาย หรืออัตราที่กรอกจะไม่ถูกส่งหรือจัดเก็บไว้บนเซิร์ฟเวอร์ของเรา",
      privH2_2: "2. ไม่ใช้คุกกี้ติดตาม โฆษณา หรือสคริปต์วิเคราะห์พฤติกรรม",
      privP_2: "เว็บไซต์นี้ไม่แสดงโฆษณาจากบุคคลที่สาม ไม่วางคุกกี้ติดตาม และไม่โหลดสคริปต์วิเคราะห์พฤติกรรม ไฟล์ทั้งหมดส่งผ่านเครือข่าย Cloudflare ซึ่งประมวลผลข้อมูล HTTP มาตรฐานเพื่อการจัดส่งและความปลอดภัยเท่านั้น",
      privH2_3: "3. การเปิดเผยลิงก์แนะนำ (Affiliate Disclosure)",
      privP_3a: "เพื่อให้ TakeHome ใช้งานฟรีและไม่มีโฆษณา เว็บไซต์อาจมีลิงก์แนะนำไปยังแพลตฟอร์มค่าธรรมเนียมต่ำ (ระบุ rel=\"sponsored\" พร้อมคำชี้แจงชัดเจน) หากคุณสมัครผ่านลิงก์ดังกล่าว ผู้ดูแลเว็บอาจได้รับค่าคอมมิชชันโดยไม่มีค่าใช้จ่ายเพิ่มเติมสำหรับคุณ",
      privP_3b: "อันดับการเปรียบเทียบและตัวเลขทั้งหมดคำนวณทางคณิตศาสตร์จากอัตราทางการที่เปิดเผยเท่านั้น ไม่มีการปรับเปลี่ยนผลลัพธ์จากความสัมพันธ์เชิงพันธมิตร",
      privH2_4: "4. ลิงก์สนับสนุนตามสมัครใจและเว็บไซต์ภายนอก",
      privP_4: "เว็บไซต์มีลิงก์ Ko-fi สำหรับการสนับสนุนตามความสมัครใจ เมื่อคลิกลิงก์ภายนอก (พาร์ทเนอร์ Ko-fi หรือเว็บไซต์หน่วยงานรัฐ) จะอยู่ภายใต้นโยบายความเป็นส่วนตัวของเว็บไซต์ปลายทาง",
      privH2_5: "5. ข้อจำกัดความรับผิดชอบด้านภาษีและกฎหมาย",
      privP_5: "ผลลัพธ์ทั้งหมดมีไว้เพื่อการวางแผนและให้ข้อมูลเบื้องต้นเท่านั้น ไม่ถือเป็นคำแนะนำทางภาษี กฎหมาย หรือการเงิน โปรดตรวจสอบอัตราปัจจุบันกับกรมสรรพากรหรือผู้ให้บริการของคุณเสมอ"
    },

    ar: {
      navCalc: "الحاسبة",
      navAbout: "المصادر",
      navPrivacy: "الخصوصية",
      darkMode: "داكن",
      lightMode: "فاتح",
      backCalc: "العودة إلى الحاسبة ←",
      footerNote: "أداة مستقلة. جميع العلامات التجارية مملوكة لأصحابها. تقديرات استرشادية فقط — تحقق دائمًا من الأسعار الرسمية.",
      aboutDocTitle: "عن الأداة والمصادر الرسمية — TakeHome.",
      aboutTitle: "عن الأداة والمصادر الرسمية",
      aboutLead: "كيف تحسب TakeHome الضرائب التصاعدية في 16 دولة (378 منطقة) والتأمين الإلزامي و81 وسيلة دفع وسوقًا إلكترونيًا.",
      aboutH2Purpose: "الهدف",
      aboutPPurpose: "TakeHome أداة سريعة تعمل بالكامل داخل المتصفح للمستقلين وصناع المحتوى والتجار. تتيح تقدير صافي الدخل الحقيقي بعد الضرائب والتأمين في 16 دولة (بما في ذلك جميع إمارات الدولة الـ 7 في الإمارات، و47 محافظة يابانية، و50 ولاية أمريكية)، ومقارنة 81 وسيلة دفع ومنصة (Visa وMastercard وAmex وJCB وPayPay وTabby وNoon وStripe وPayPal وeBay وEtsy) وحساب السعر العكسي بدقة.",
      aboutH2Method: "منهجية الحساب",
      aboutPMethod1: "في الضرائب والتأمين، تطبّق الأداة شرائح 2026 التصاعدية لكل دولة شريحةً تلو الأخرى مع الخصومات القياسية والفروق الإقليمية وتقدير التأمين الصحي والتقاعد الإلزامي.",
      aboutPMethod2: "في الرسوم، يخصم الوضع المباشر عمولة المنصة ومعالجة الدفع من السعر بعد التقريب؛ بينما يحسب الوضع العكسي (الصافي المطلوب + التكلفة + الرسوم الثابتة) ÷ (1 - مجموع النسب) ويتحقق من الدقة لأقرب فلس/سنت.",
      aboutPMethod3: "ضريبة القيمة المضافة وفروق تحويل العملات البنكية تعتمد على موقع المشتري وتُستثنى من الحساب الأساسي ما لم يتم تفعيلها صراحةً.",
      aboutH2TaxSources: "الهيئات الضريبية والتأمينية الرسمية المراقَبة (16 دولة — 2026)",
      aboutH2FeeSources: "المصادر الرسمية لرسوم الدفع والمنصات (تم التحقق ديسمبر 2026)",
      aboutH2Disclaimer: "إخلاء مسؤولية الاستقلالية",
      aboutPDisclaimer: "TakeHome أداة مستقلة وليست تابعة أو برعاية Visa أو Mastercard أو American Express أو JCB أو PayPay أو Noon أو Tabby أو Stripe أو PayPal أو eBay أو Etsy أو أي هيئة ضريبية.",
      privacyDocTitle: "سياسة الخصوصية وإفصاح التسويق بالعمولة — TakeHome.",
      privacyTitle: "سياسة الخصوصية وإفصاح التسويق بالعمولة",
      privacyLead: "تاريخ السريان: 10 ديسمبر 2026 · بدون تتبع، بدون إعلانات، حساب محلي 100%.",
      privH2_1: "1. جميع الحسابات محلية داخل متصفحك فقط",
      privP_1: "تعمل جميع حسابات الضرائب والتأمين والرسوم محليًا عبر JavaScript داخل متصفحك. لا يتم إرسال أو تخزين أي أرقام دخل أو أسعار تدخلها على أي خادم.",
      privH2_2: "2. بدون ملفات تتبع أو إعلانات أو تحليلات",
      privP_2: "لا يعرض الموقع إعلانات خارجية ولا يضع ملفات تعريف ارتباط للتتبع ولا يشغّل أدوات تحليل سلوكية. تُقدَّم الملفات الثابتة عبر شبكة Cloudflare التي تعالج بيانات اتصال HTTP القياسية لأغراض التوصيل والأمان فقط.",
      privH2_3: "3. إفصاح روابط التسويق بالعمولة",
      privP_3a: "لإبقاء TakeHome مجانيًا وبدون إعلانات، قد يحتوي الموقع على روابط إحالة لمنصات ذات رسوم أقل (موسومة بـ rel=\"sponsored\" وإفصاح واضح). عند التسجيل عبر هذا الرابط قد يحصل مشغّل الموقع على عمولة دون أي تكلفة إضافية عليك.",
      privP_3b: "تُحسب جميع المقارنات والترتيبات رياضيًا من الجداول السعرية الرسمية المعلنة ولا تتأثر أبدًا بالشراكات.",
      privH2_4: "4. روابط الدعم الطوعي والمواقع الخارجية",
      privP_4: "قد يعرض الموقع رابط Ko-fi اختياريًا للدعم الطوعي. النقر على أي رابط خارجي ينقلك إلى موقع طرف ثالث يخضع لسياسة خصوصيته الخاصة.",
      privH2_5: "5. إخلاء المسؤولية الضريبية والدقة",
      privP_5: "النتائج استرشادية للتخطيط فقط ولا تُعد استشارة ضريبية أو قانونية أو مالية. يرجى دائمًا التحقق من النسب المحدثة لدى الجهات الرسمية أو مزود الدفع."
    }
  };

  function detectLang(explicitCode) {
    if (explicitCode && SUPPORTED.indexOf(String(explicitCode).toLowerCase()) !== -1) {
      return String(explicitCode).toLowerCase();
    }
    return "en";
  }

  root.PAGES_I18N = {
    SUPPORTED: SUPPORTED,
    NATIVE_NAMES: NATIVE_NAMES,
    DICT: PAGES_I18N,
    detectLang: detectLang
  };

  if (typeof document === "undefined") return;

  function initSubpage() {
    var pageType = document.body ? document.body.getAttribute("data-page") : "";
    var urlLang = null;
    try {
      if (root.location && root.location.search && typeof URLSearchParams !== "undefined") {
        urlLang = new URLSearchParams(root.location.search).get("lang");
      }
    } catch (e) {}

    var currentLang = detectLang(urlLang);
    var langPicker = document.getElementById("lang-picker");
    var langTrigger = document.getElementById("lang-trigger");
    var langTriggerLabel = document.getElementById("lang-trigger-label");
    var langMenu = document.getElementById("lang-menu");
    var themeToggle = document.getElementById("theme-toggle");

    function dict() {
      return PAGES_I18N[currentLang] || PAGES_I18N.en;
    }

    function updateThemeBtnLabel() {
      if (!themeToggle || !document.documentElement) return;
      var isDark = document.documentElement.getAttribute("data-theme") === "dark";
      themeToggle.textContent = isDark ? dict().lightMode : dict().darkMode;
    }

    function setLangMenuOpen(open) {
      if (!langMenu || !langTrigger) return;
      langMenu.hidden = !open;
      langTrigger.setAttribute("aria-expanded", String(Boolean(open)));
    }

    function syncInternalLinks() {
      var links = document.querySelectorAll("a[data-keep-lang]");
      for (var i = 0; i < links.length; i++) {
        var baseHref = links[i].getAttribute("data-base-href") || links[i].getAttribute("href").split("?")[0];
        links[i].setAttribute("data-base-href", baseHref);
        links[i].setAttribute("href", currentLang === "en" ? baseHref : baseHref + "?lang=" + encodeURIComponent(currentLang));
      }
    }

    function applyLanguage(nextLang) {
      currentLang = detectLang(nextLang);
      var d = dict();
      if (document.documentElement) {
        document.documentElement.setAttribute("lang", currentLang);
        document.documentElement.setAttribute("dir", currentLang === "ar" ? "rtl" : "ltr");
      }
      if (pageType === "about" && d.aboutDocTitle) document.title = d.aboutDocTitle;
      if (pageType === "privacy" && d.privacyDocTitle) document.title = d.privacyDocTitle;

      var nodes = document.querySelectorAll("[data-pi18n]");
      for (var i = 0; i < nodes.length; i++) {
        var key = nodes[i].getAttribute("data-pi18n");
        if (d[key]) nodes[i].textContent = d[key];
      }

      if (langTriggerLabel) langTriggerLabel.textContent = NATIVE_NAMES[currentLang] || "English";
      var btns = document.querySelectorAll("[data-lang-choice]");
      for (var b = 0; b < btns.length; b++) {
        var active = btns[b].getAttribute("data-lang-choice") === currentLang;
        if (btns[b].getAttribute("role") === "menuitemradio") {
          btns[b].setAttribute("aria-checked", String(active));
        } else {
          btns[b].setAttribute("aria-pressed", String(active));
        }
      }

      updateThemeBtnLabel();
      syncInternalLinks();
      setLangMenuOpen(false);

      try {
        if (root.history && root.history.replaceState && root.location) {
          var nextUrl = root.location.pathname + (currentLang === "en" ? "" : "?lang=" + encodeURIComponent(currentLang));
          root.history.replaceState(null, "", nextUrl);
        }
      } catch (e) {}
    }

    if (themeToggle && document.documentElement) {
      var prefersDark = false;
      try { prefersDark = root.matchMedia && root.matchMedia("(prefers-color-scheme: dark)").matches; } catch (e) {}
      if (prefersDark) document.documentElement.setAttribute("data-theme", "dark");
      themeToggle.addEventListener("click", function () {
        if (document.documentElement.getAttribute("data-theme") === "dark") {
          document.documentElement.removeAttribute("data-theme");
        } else {
          document.documentElement.setAttribute("data-theme", "dark");
        }
        updateThemeBtnLabel();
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

    var choiceBtns = document.querySelectorAll("[data-lang-choice]");
    for (var c = 0; c < choiceBtns.length; c++) {
      choiceBtns[c].addEventListener("click", function (ev) {
        applyLanguage(ev.currentTarget.getAttribute("data-lang-choice"));
      });
    }

    applyLanguage(currentLang);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSubpage);
  } else {
    initSubpage();
  }
})(typeof window !== "undefined" ? window : globalThis);
