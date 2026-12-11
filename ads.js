// Plug-and-play, non-intrusive Display Ad Engine for TakeHome.
// Supports: "a-ads" (instant approval on *.workers.dev, cookie-free),
//           "adsterra" (banner), "adsense" (Google AdSense on custom domain),
//           and "iframe" (any standard banner iframe URL).
// Automatically hides all ad slots when AD_PROVIDER / unit IDs are empty.
(function (root) {
  "use strict";

  var AD_LABELS = {
    en: "Advertisement",
    ja: "広告",
    de: "Anzeige",
    ko: "광고",
    es: "Publicidad",
    it: "Pubblicità",
    fr: "Publicité",
    pt: "Publicidade",
    th: "โฆษณา",
    ar: "إعلان"
  };

  function getAdLabel(lang) {
    return AD_LABELS[lang] || AD_LABELS.en;
  }

  function buildAdConfig(cfg) {
    var c = cfg || {};
    var provider = String(c.AD_PROVIDER || "").trim().toLowerCase();
    var mid = String(c.AD_UNIT_MID || "").trim();
    var bottom = String(c.AD_UNIT_BOTTOM || "").trim();
    var adsenseClient = String(c.ADSENSE_CLIENT || "").trim();
    var active = Boolean(provider && (mid || bottom));
    return {
      active: active,
      provider: provider,
      adsenseClient: adsenseClient,
      mid: mid,
      bottom: bottom
    };
  }

  function getAAdsIframeSrc(unitId, isMobile) {
    var cleanId = String(unitId || "").replace(/[^0-9]/g, "");
    if (!cleanId) return "";
    var size = isMobile ? "320x100" : "728x90";
    return "https://ad.a-ads.com/" + cleanId + "?size=" + size;
  }

  root.AD_ENGINE = {
    AD_LABELS: AD_LABELS,
    getAdLabel: getAdLabel,
    buildAdConfig: buildAdConfig,
    getAAdsIframeSrc: getAAdsIframeSrc
  };

  if (typeof document === "undefined") return;

  function renderSlot(slotEl, unitId, adCfg, isMobile) {
    if (!slotEl) return;
    if (!adCfg.active || !unitId) {
      slotEl.hidden = true;
      return;
    }

    var bodyEl = slotEl.querySelector(".ad-slot-body");
    if (!bodyEl) return;
    bodyEl.innerHTML = "";

    if (adCfg.provider === "a-ads") {
      var src = getAAdsIframeSrc(unitId, isMobile);
      if (!src) { slotEl.hidden = true; return; }
      var iframe = document.createElement("iframe");
      iframe.setAttribute("data-aa", String(unitId).replace(/[^0-9]/g, ""));
      iframe.src = src;
      iframe.title = "Advertisement";
      iframe.loading = "lazy";
      iframe.width = isMobile ? "320" : "728";
      iframe.height = isMobile ? "100" : "90";
      iframe.style.border = "0";
      iframe.style.padding = "0";
      iframe.style.overflow = "hidden";
      iframe.style.backgroundColor = "transparent";
      bodyEl.appendChild(iframe);
      slotEl.hidden = false;
      return;
    }

    if (adCfg.provider === "iframe") {
      if (!/^https:\/\//i.test(unitId)) { slotEl.hidden = true; return; }
      var customFrame = document.createElement("iframe");
      customFrame.src = unitId;
      customFrame.title = "Advertisement";
      customFrame.loading = "lazy";
      customFrame.width = isMobile ? "320" : "728";
      customFrame.height = isMobile ? "100" : "90";
      customFrame.style.border = "0";
      bodyEl.appendChild(customFrame);
      slotEl.hidden = false;
      return;
    }

    if (adCfg.provider === "adsense" && adCfg.adsenseClient) {
      if (!document.getElementById("adsense-loader-script")) {
        var s = document.createElement("script");
        s.id = "adsense-loader-script";
        s.async = true;
        s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + encodeURIComponent(adCfg.adsenseClient);
        s.crossOrigin = "anonymous";
        document.head.appendChild(s);
      }
      var ins = document.createElement("ins");
      ins.className = "adsbygoogle";
      ins.style.display = "block";
      ins.setAttribute("data-ad-client", adCfg.adsenseClient);
      ins.setAttribute("data-ad-slot", unitId);
      ins.setAttribute("data-ad-format", "auto");
      ins.setAttribute("data-full-width-responsive", "true");
      bodyEl.appendChild(ins);
      slotEl.hidden = false;
      try {
        (root.adsbygoogle = root.adsbygoogle || []).push({});
      } catch (e) {}
      return;
    }

    if (adCfg.provider === "adsterra") {
      var cleanKey = String(unitId).replace(/[^a-fA-F0-9]/g, "");
      if (!cleanKey) { slotEl.hidden = true; return; }
      var frame = document.createElement("iframe");
      frame.title = "Advertisement";
      frame.loading = "lazy";
      var w = isMobile ? 320 : 728;
      var h = isMobile ? 50 : 90;
      frame.width = String(w);
      frame.height = String(h);
      frame.style.border = "0";
      frame.style.overflow = "hidden";
      frame.srcdoc =
        "<!doctype html><html><body style='margin:0;padding:0;overflow:hidden;background:transparent;'>" +
        "<script>atOptions={'key':'" + cleanKey + "','format':'iframe','height':" + h + ",'width':" + w + ",'params':{}};</script>" +
        "<script src='https://www.highperformanceformat.com/" + cleanKey + "/invoke.js'></script>" +
        "</body></html>";
      bodyEl.appendChild(frame);
      slotEl.hidden = false;
      return;
    }

    slotEl.hidden = true;
  }

  function syncAdLabels() {
    var lang = (document.documentElement && document.documentElement.getAttribute("lang")) || "en";
    var label = getAdLabel(lang);
    var nodes = document.querySelectorAll("[data-ad-label]");
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].textContent = label;
    }
  }

  function initAds() {
    var adCfg = buildAdConfig(root.SITE_CONFIG);
    var isMobile = typeof root.innerWidth === "number" ? root.innerWidth < 768 : false;
    var midEl = document.getElementById("ad-slot-mid");
    var bottomEl = document.getElementById("ad-slot-bottom");

    renderSlot(midEl, adCfg.mid, adCfg, isMobile);
    renderSlot(bottomEl, adCfg.bottom, adCfg, isMobile);
    syncAdLabels();

    if (typeof MutationObserver !== "undefined" && document.documentElement) {
      var obs = new MutationObserver(function () { syncAdLabels(); });
      obs.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAds);
  } else {
    initAds();
  }
})(typeof window !== "undefined" ? window : globalThis);
