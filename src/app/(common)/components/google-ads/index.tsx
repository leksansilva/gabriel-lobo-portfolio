'use client';

import { useEffect } from 'react';
import Script from 'next/script';
import { googleAdsConfig } from '../../constants';

declare global {
  interface Window {
    gtag?: (...parameters: unknown[]) => void;
  }
}

const trackContactClick = (event: MouseEvent) => {
  if (!(event.target instanceof Element)) return;
  if (!event.target.closest('a[href^="https://wa.me/"]')) return;

  window.gtag?.('event', 'conversion', googleAdsConfig.contactConversion);
};

const GoogleAds = () => {
  useEffect(() => {
    document.addEventListener('click', trackContactClick, { capture: true });
    return () =>
      document.removeEventListener('click', trackContactClick, {
        capture: true,
      });
  }, []);

  return (
    <>
      <Script
        id="google-tag"
        src={`https://www.googletagmanager.com/gtag/js?id=${googleAdsConfig.tagId}`}
      />
      <Script id="google-tag-config">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${googleAdsConfig.tagId}');`}
      </Script>
    </>
  );
};

export default GoogleAds;
