'use client';

import { useEffect, useRef } from 'react';

interface AdvertisementProps {
  slot: string;
  className?: string;
}

export default function Advertisement({ slot, className = '' }: AdvertisementProps) {
  const adRef = useRef<HTMLModElement>(null);
  const isLoaded = useRef(false);

  useEffect(() => {
    // Only try to load the ad once
    if (isLoaded.current) return;

    try {
      if (typeof window !== 'undefined') {
        // @ts-ignore
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        isLoaded.current = true;
      }
    } catch (error) {
      // Silently ignore ad errors so they don't break the page
      console.warn('AdSense failed to load:', error);
    }
  }, []);

  return (
    <div className={`ad-container ${className}`}>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-3489095111043969"
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}