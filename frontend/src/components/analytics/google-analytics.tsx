"use client";

import { useEffect } from "react";
import { GA_MEASUREMENT_ID, analyticsAllowed } from "@/lib/analytics";

/**
 * GA4 via gtag.js. Mounted by AnalyticsProvider only after consent on the
 * production host. Google signals and ad personalisation are switched off,
 * and ad storage is denied: the property measures site use, nothing else.
 */
export function GoogleAnalytics() {
  useEffect(() => {
    if (!GA_MEASUREMENT_ID || !analyticsAllowed()) return;
    // A withdrawn-then-regranted consent in the same page view clears the opt-out flag.
    delete (window as unknown as Record<string, unknown>)[`ga-disable-${GA_MEASUREMENT_ID}`];

    const src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    if (!document.querySelector(`script[src="${src}"]`)) {
      const gtagScript = document.createElement("script");
      gtagScript.src = src;
      gtagScript.async = true;
      document.head.appendChild(gtagScript);
    }

    if (!document.getElementById("google-analytics-inline")) {
      const inline = document.createElement("script");
      inline.id = "google-analytics-inline";
      // GA_MEASUREMENT_ID is validated against /^G-[A-Z0-9]+$/ in lib/analytics.
      inline.text = `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        window.gtag = gtag;
        gtag('consent', 'default', {
          analytics_storage: 'granted',
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied'
        });
        gtag('js', new Date());
        gtag('config', '${GA_MEASUREMENT_ID}', {
          allow_google_signals: false,
          allow_ad_personalization_signals: false
        });
      `;
      document.head.appendChild(inline);
    }
  }, []);

  return null;
}
