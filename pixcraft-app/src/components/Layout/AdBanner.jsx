import React, { useEffect } from 'react';

const AdBanner = ({ slot, format = 'auto' }) => {
  useEffect(() => {
    // In production, we would push the ad
    if (process.env.NODE_ENV === 'production') {
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (e) {
        console.error('AdSense error:', e);
      }
    }
  }, []);

  // For development, show a placeholder
  if (process.env.NODE_ENV !== 'production') {
    const height = format === 'vertical' ? '600px' : format === 'rectangle' ? '250px' : '90px';
    const width = format === 'vertical' ? '160px' : format === 'rectangle' ? '300px' : '100%';

    return (
      <div 
        className="my-8 mx-auto bg-gray-50 border border-dashed border-gray-200 flex items-center justify-center text-gray-400 text-xs uppercase tracking-widest rounded-lg"
        style={{ height, width, maxWidth: '728px' }}
      >
        Ad Space ({format}) - Slot: {slot}
      </div>
    );
  }

  return (
    <div className="my-8 overflow-hidden flex justify-center">
      <ins 
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-XXXXXXXXXXXXXXXX" // Replace with real ID
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
};

export default AdBanner;
