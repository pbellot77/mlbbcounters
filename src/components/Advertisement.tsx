'use client';

import { useEffect, useRef } from 'react';

interface AdvertisementProps {
  slot: string;
  className?: string;
}

export default function Advertisement({ slot, className = '' }: AdvertisementProps) {
  const adRef = useRef<HTMLModElement>(null);
  const pushed = useRef(false);

  useEffect(() => {
    if (pushed.current) return;

    const loadAd = () => {
      try {
        if (typeof window === 'undefined' || !adRef.current) return;

        // Wait until the element has a real width
        if (adRef.current.offsetWidth === 0) {
          setTimeout(loadAd, 300);
          return;
        }

        
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        pushed.current = true;
      } catch (err) {
        console.warn('AdSense error (ignored):', err);
      }
    };

    const timer = setTimeout(loadAd, 200);
    return () => clearTimeout(timer);
  }, [slot]);

  return (
    <div className={`ad-container min-h-[90px] ${className}`}>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: 'block', minHeight: '90px' }}
        data-ad-client="ca-pub-3489095111043969"
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}