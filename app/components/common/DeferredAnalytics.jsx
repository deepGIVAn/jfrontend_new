import { useEffect, useState } from "react";
import { useLocation } from "@remix-run/react";

/**
 * DeferredAnalytics - Delays loading of heavy third-party tracking scripts
 * (GTM, Google Analytics GTAG, Microsoft Clarity) until after initial hydration
 * and idle time or first user interaction.
 *
 * This dramatically improves initial First Contentful Paint (FCP), Largest Contentful
 * Paint (LCP), and Interaction to Next Paint (INP) for jfrontend_new.
 */
export default function DeferredAnalytics() {
  const location = useLocation();
  const [shouldLoad, setShouldLoad] = useState(false);

  const isSalesTraining =
    location.pathname.includes("/sales-training") ||
    new URLSearchParams(location.search).get("path") === "sales-training";
  const isAiTraining =
    location.pathname.includes("/ai-training") ||
    new URLSearchParams(location.search).get("path") === "ai-training";

  useEffect(() => {
    // If user interacts before idle callback, trigger load immediately
    const handleInteraction = () => {
      setShouldLoad(true);
      removeListeners();
    };

    const listeners = ["keydown", "mousemove", "touchstart", "scroll"];
    const addListeners = () => {
      listeners.forEach((event) =>
        window.addEventListener(event, handleInteraction, { passive: true, once: true })
      );
    };
    const removeListeners = () => {
      listeners.forEach((event) =>
        window.removeEventListener(event, handleInteraction)
      );
    };

    addListeners();

    // Schedule script injection during idle browser time (or 2.5s fallback)
    if ("requestIdleCallback" in window) {
      const idleId = window.requestIdleCallback(
        () => {
          setShouldLoad(true);
          removeListeners();
        },
        { timeout: 2500 }
      );
      return () => {
        if (window.cancelIdleCallback) window.cancelIdleCallback(idleId);
        removeListeners();
      };
    } else {
      const timerId = setTimeout(() => {
        setShouldLoad(true);
        removeListeners();
      }, 2000);
      return () => {
        clearTimeout(timerId);
        removeListeners();
      };
    }
  }, []);

  useEffect(() => {
    if (!shouldLoad) return;

    // Helper to inject async script tags if not already present
    const injectScript = (id, src, inlineContent) => {
      if (document.getElementById(id)) return;
      const script = document.createElement("script");
      script.id = id;
      script.async = true;
      if (src) script.src = src;
      if (inlineContent) script.innerHTML = inlineContent;
      document.head.appendChild(script);
    };

    // 1. Google Tag Manager Main (GTM-PRWQ29MN)
    injectScript(
      "gtm-script-main",
      null,
      `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-PRWQ29MN');`
    );

    // 2. Google Tag Manager (GTM-53F669RP)
    injectScript(
      "gtm-script-53f669rp",
      null,
      `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-53F669RP');`
    );

    // 3. Google Analytics GTAG Main
    injectScript(
      "gtag-src-main",
      "https://www.googletagmanager.com/gtag/js?id=G-03NDM73CMX"
    );
    injectScript(
      "gtag-inline-main",
      null,
      `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-03NDM73CMX');`
    );

    // 4. Google Ads Tag
    injectScript(
      "gtag-src-ads",
      "https://www.googletagmanager.com/gtag/js?id=AW-1064080135"
    );
    injectScript(
      "gtag-inline-ads",
      null,
      `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'AW-1064080135');`
    );

    // 5. Sales Training GTM & GTAG (if route matches)
    if (isSalesTraining) {
      injectScript(
        "gtm-script-salestraining",
        null,
        `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-K25F8XCS');`
      );
      injectScript(
        "gtag-src-salestraining",
        "https://www.googletagmanager.com/googletag/js?id=G-65J5EZ7BNH"
      );
      injectScript(
        "gtag-inline-salestraining",
        null,
        `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-65J5EZ7BNH');`
      );
    }

    // 6. AI Training GTM & GTAG (if route matches)
    if (isAiTraining) {
      injectScript(
        "gtm-script-aitraining",
        null,
        `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-5LW3GV8S');`
      );
      injectScript(
        "gtag-src-aitraining",
        "https://www.googletagmanager.com/gtag/js?id=G-L2MMETXY7B"
      );
      injectScript(
        "gtag-inline-aitraining",
        null,
        `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-L2MMETXY7B');`
      );
    }
  }, [shouldLoad, isSalesTraining, isAiTraining]);

  return (
    <>
      <noscript>
        <iframe
          src="https://www.googletagmanager.com/ns.html?id=GTM-PRWQ29MN"
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
        />
      </noscript>
      <noscript>
        <iframe
          src="https://www.googletagmanager.com/ns.html?id=GTM-53F669RP"
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
        />
      </noscript>
    </>
  );
}
