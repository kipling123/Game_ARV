import React, { useEffect, useState } from 'react';

export default function MobileFrame({ children }) {
  const [isPortrait, setIsPortrait] = useState(false);
  const [scale, setScale] = useState(1);
  const [isMobileView, setIsMobileView] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;

      // Detect portrait orientation on all devices
      const portrait = h > w;
      setIsPortrait(portrait);

      // Determine if we should render in mobile view (borderless, scaled to fit screen)
      // The desktop phone frame requires at least 1020px width and 600px height.
      const mobileMode = w < 1020 || h < 600;
      setIsMobileView(mobileMode);

      if (mobileMode) {
        // Calculate scale to fit the 960x540 viewport into the window (preserving 16:9 ratio)
        const scaleX = w / 960;
        const scaleY = h / 540;
        setScale(Math.min(scaleX, scaleY));
      } else {
        setScale(1);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, []);

  return (
    <>
      {isPortrait && (
        <div className="orientation-overlay">
          <svg className="rotate-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="5" y="2" width="14" height="20" rx="2" stroke="white" />
            <path d="M12 18h.01" stroke="white" strokeLinecap="round" />
            <path d="M17 6H7" stroke="white" />
            <path d="M19 12a7 7 0 0 1-7 7m0 0a7 7 0 0 1-7-7" stroke="#00d2ff" strokeLinecap="round" />
          </svg>
          <h2 style={{ color: 'white', marginBottom: '10px' }}>Silakan Putar Layar Anda</h2>
          <p style={{ color: '#aaa', fontSize: '0.9rem' }}>Game TEMAN dimainkan dalam mode Landscape untuk pengalaman terbaik.</p>
        </div>
      )}

      <div className="ambient-glow" />
      
      {isMobileView ? (
        <div className="mobile-game-container" style={{
          width: '100vw',
          height: '100vh',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          overflow: 'hidden',
          backgroundColor: '#121214',
          position: 'relative',
          zIndex: 2,
        }}>
          <div 
            className="phone-screen" 
            style={{
              width: '960px',
              height: '540px',
              transform: `scale(${scale})`,
              transformOrigin: 'center center',
              flexShrink: 0,
              borderRadius: '12px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
            }}
          >
            {children}
          </div>
        </div>
      ) : (
        <div className="phone-frame">
          <div className="phone-notch" />
          <div className="phone-volume" />
          <div className="phone-power" />
          <div className="phone-screen">
            {children}
          </div>
        </div>
      )}
    </>
  );
}
