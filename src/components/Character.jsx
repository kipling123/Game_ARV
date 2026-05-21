import React, { useId, useState, useEffect } from 'react';

export default function Character({
  name,
  gender,
  mood = 'normal',
  isWalking = false,
  size = 180,
  glow = false,
  onInteract = null,
}) {
  const uid = useId().replace(/:/g, '');
  const isMale = gender === 'M';
  const [isBlinking, setIsBlinking] = useState(false);
  const [isBouncing, setIsBouncing] = useState(false);
  const [showSparkles, setShowSparkles] = useState(false);

  // Eye blinking effect
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, 3000 + Math.random() * 2000);
    return () => clearInterval(blinkInterval);
  }, []);

  // Handle character click for interactive bounce and sparkles
  const handleCharacterClick = () => {
    setIsBouncing(true);
    setShowSparkles(true);
    setTimeout(() => setIsBouncing(false), 500);
    setTimeout(() => setShowSparkles(false), 800);
    if (onInteract) onInteract();
  };
  const skinGrad = `skinGrad-${uid}`;
  const shirtGrad = `shirtGrad-${uid}`;
  const hairGrad = `hairGrad-${uid}`;

  const skin = '#FFE4C8';
  const skinShadow = '#E8C4A0';
  const hair = isMale ? '#2A1F14' : '#3D2817';
  const hairHighlight = isMale ? '#4A3828' : '#5C4030';
  const shirt = isMale ? '#4A7FD4' : '#E06090';
  const shirtDark = isMale ? '#3560B0' : '#C04878';
  const pants = isMale ? '#2C3E5A' : '#8B3A52';
  const shoe = '#3D2814';
  const shoeSole = '#F0EDE8';
  const eyeColor = isMale ? '#2E4068' : '#4A3060';
  const accent = isMale ? '#6BA3FF' : '#FF8CB8';

  const animationClass = isWalking ? 'walking' : (mood === 'excited' || mood === 'happy') ? 'dancing' : (mood === 'thinking') ? 'thinking' : '';

  const moodClass = [
    'char-svg',
    animationClass,
    mood === 'happy' ? 'mood-happy' : '',
    mood === 'sad' ? 'mood-sad' : '',
    mood === 'tired' ? 'mood-tired' : '',
    mood === 'eating' ? 'mood-eating' : '',
    mood === 'excited' ? 'mood-excited' : '',
    isBlinking ? 'blinking' : '',
    glow ? 'mood-glow' : '',
  ].filter(Boolean).join(' ');

  const renderMouth = () => {
    if (mood === 'tired') {
      return <path d="M 88 104 Q 100 98 112 104" stroke="#3D2814" strokeWidth="2.5" fill="none" strokeLinecap="round" />;
    }
    if (mood === 'sad') {
      return <path d="M 88 108 Q 100 98 112 108" stroke="#3D2814" strokeWidth="2.5" fill="none" strokeLinecap="round" />;
    }
    if (mood === 'excited' || mood === 'happy') {
      return (
        <>
          <path d="M 85 100 Q 100 115 115 100" stroke="#3D2814" strokeWidth="3" fill="none" strokeLinecap="round" />
          <ellipse cx="100" cy="110" rx="12" ry="8" fill="#FFE5CC" opacity="0.6" />
        </>
      );
    }
    if (mood === 'thinking') {
      return <circle cx="100" cy="105" r="3" fill="#3D2814" />;
    }
    if (mood === 'eating') {
      return (
        <g className="char-mouth-eating">
          <ellipse cx="100" cy="105" rx="13" ry="9" fill="#C04040" stroke="#3D2814" strokeWidth="2" />
          <ellipse cx="100" cy="107" rx="9" ry="4" fill="#E06060" />
        </g>
      );
    }
    if (mood === 'happy') {
      return (
        <g>
          <path d="M 84 100 Q 100 118 116 100" stroke="#3D2814" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M 90 104 Q 100 112 110 104" fill="#FF9090" opacity="0.5" />
        </g>
      );
    }
    return <path d="M 88 102 Q 100 112 112 102" stroke="#3D2814" strokeWidth="2.5" fill="none" strokeLinecap="round" />;
  };

  const renderBrows = () => {
    const sad = mood === 'sad' || mood === 'tired';
    if (sad) {
      return (
        <>
          <path d="M 70 72 Q 80 78 90 74" stroke={hair} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M 110 74 Q 120 78 130 72" stroke={hair} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </>
      );
    }
    return (
      <>
        <path d="M 70 74 Q 80 70 90 72" stroke={hair} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M 110 72 Q 120 70 130 74" stroke={hair} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </>
    );
  };

  const renderEyes = () => {
    const isHappy = (mood === 'happy' || mood === 'eating' || glow) && mood !== 'sad' && mood !== 'tired';
    const eyeRy = mood === 'tired' ? 8 : isHappy ? 10 : 11;
    const eyeRx = 9;

    return (
      <g className="char-eyes">
        {/* Kiri */}
        <ellipse cx="80" cy="90" rx={eyeRx} ry={eyeRy} fill="#FFF" stroke={skinShadow} strokeWidth="0.5" />
        <ellipse cx="81" cy="91" rx="5.5" ry={isHappy ? 6.5 : 7} fill={eyeColor} />
        <circle cx="78" cy="87" r="2.5" fill="#FFF" />
        <circle cx="83" cy="93" r="1.2" fill="#FFF" opacity="0.7" />
        {/* Kanan */}
        <ellipse cx="120" cy="90" rx={eyeRx} ry={eyeRy} fill="#FFF" stroke={skinShadow} strokeWidth="0.5" />
        <ellipse cx="119" cy="91" rx="5.5" ry={isHappy ? 6.5 : 7} fill={eyeColor} />
        <circle cx="117" cy="87" r="2.5" fill="#FFF" />
        <circle cx="122" cy="93" r="1.2" fill="#FFF" opacity="0.7" />

        {/* Senyum di mata saat bahagia — bukan mengganti mata */}
        {isHappy && (
          <>
            <path d="M 70 82 Q 80 78 90 82" stroke={hair} strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.7" />
            <path d="M 110 82 Q 120 78 130 82" stroke={hair} strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.7" />
            <text x="62" y="78" fontSize="10" fill={accent} opacity="0.9">✦</text>
            <text x="128" y="78" fontSize="10" fill={accent} opacity="0.9">✦</text>
          </>
        )}

        <g className="char-blink">
          <ellipse cx="80" cy="90" rx={eyeRx} ry={eyeRy} fill={skin} />
          <ellipse cx="120" cy="90" rx={eyeRx} ry={eyeRy} fill={skin} />
        </g>
      </g>
    );
  };

  const renderHair = () => {
    if (isMale) {
      return (
        <g fill={`url(#${hairGrad})`}>
          <ellipse cx="72" cy="56" rx="16" ry="14" />
          <ellipse cx="88" cy="48" rx="16" ry="15" />
          <ellipse cx="100" cy="46" rx="17" ry="15" />
          <ellipse cx="112" cy="48" rx="16" ry="15" />
          <ellipse cx="128" cy="56" rx="16" ry="14" />
          <path d="M 64 68 L 76 82 L 86 70 Z" fill={hairHighlight} />
          <path d="M 84 68 L 100 84 L 114 68 Z" fill={hairHighlight} />
          <path d="M 112 70 L 124 82 L 136 66 Z" fill={hairHighlight} />
        </g>
      );
    }
    return (
      <g>
        <g fill={`url(#${hairGrad})`}>
          <ellipse cx="72" cy="54" rx="15" ry="14" />
          <ellipse cx="88" cy="48" rx="16" ry="15" />
          <ellipse cx="100" cy="46" rx="17" ry="15" />
          <ellipse cx="112" cy="48" rx="16" ry="15" />
          <ellipse cx="128" cy="54" rx="15" ry="14" />
          <rect x="58" y="68" width="12" height="48" rx="5" />
          <rect x="130" y="68" width="12" height="48" rx="5" />
        </g>
        <g className="char-ponytail-left">
          <ellipse cx="48" cy="88" rx="20" ry="22" fill={`url(#${hairGrad})`} />
          <circle cx="52" cy="74" r="7" fill={accent} />
          <circle cx="52" cy="74" r="4" fill="#FFF" opacity="0.4" />
        </g>
        <g className="char-ponytail-right">
          <ellipse cx="152" cy="88" rx="20" ry="22" fill={`url(#${hairGrad})`} />
          <circle cx="148" cy="74" r="7" fill={accent} />
          <circle cx="148" cy="74" r="4" fill="#FFF" opacity="0.4" />
        </g>
      </g>
    );
  };

  return (
    <div 
      className={`char-wrapper ${isBouncing ? 'bouncing' : ''}`} 
      style={{ width: `${size}px`, height: `${size * 1.5}px`, cursor: 'pointer' }}
      onClick={handleCharacterClick}
    >
      {/* Sparkle effects */}
      {showSparkles && (
        <>
          <div className="sparkle sparkle-1" />
          <div className="sparkle sparkle-2" />
          <div className="sparkle sparkle-3" />
          <div className="sparkle sparkle-4" />
        </>
      )}
      {glow && (
        <div
          className="char-aura"
          style={{ background: `radial-gradient(circle, ${accent}55 0%, transparent 70%)` }}
        />
      )}

      <svg
        className={moodClass}
        viewBox="0 0 200 300"
        width="100%"
        height="100%"
        aria-label={name ? `Karakter ${name}` : 'Karakter'}
      >
        <defs>
          <linearGradient id={skinGrad} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={skin} />
            <stop offset="100%" stopColor={skinShadow} />
          </linearGradient>
          <linearGradient id={shirtGrad} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={shirt} />
            <stop offset="100%" stopColor={shirtDark} />
          </linearGradient>
          <linearGradient id={hairGrad} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={hairHighlight} />
            <stop offset="100%" stopColor={hair} />
          </linearGradient>
          <filter id="charShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="6" stdDeviation="5" floodOpacity="0.18" />
          </filter>
        </defs>

        <g filter="url(#charShadow)">
          <ellipse className="char-ground-shadow" cx="100" cy="288" rx="44" ry="7" fill="rgba(0,0,0,0.12)" />

          {/* Backpack */}
          <g className="char-backpack">
            <rect x="70" y="128" width="60" height="64" rx="10" fill="#2A2A38" />
            <rect x="74" y="132" width="52" height="56" rx="8" fill="#383848" />
            <path d="M 70 132 Q 100 118 130 132" fill="#454558" />
            <rect x="88" y="138" width="24" height="18" rx="4" fill="#505068" />
            <path d="M 78 128 Q 78 108 88 108" stroke="#555568" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M 122 128 Q 122 108 112 108" stroke="#555568" strokeWidth="4" fill="none" strokeLinecap="round" />
          </g>

          {/* Legs */}
          <g className="char-legs">
            <g className="char-leg-left">
              <rect x="74" y="212" width="22" height="52" rx="8" fill={pants} />
              <rect x="70" y="258" width="28" height="16" rx="6" fill={shoe} />
              <rect x="72" y="268" width="24" height="5" rx="2" fill={shoeSole} />
            </g>
            <g className="char-leg-right">
              <rect x="104" y="212" width="22" height="52" rx="8" fill={pants} />
              <rect x="102" y="258" width="28" height="16" rx="6" fill={shoe} />
              <rect x="104" y="268" width="24" height="5" rx="2" fill={shoeSole} />
            </g>
          </g>

          {/* Body group — bounces with idle/walk */}
          <g className="char-body-group">
            {/* Arms */}
            <g className="char-arm-left">
              <rect x="48" y="142" width="20" height="44" rx="9" fill={`url(#${shirtGrad})`} />
              <rect x="50" y="180" width="16" height="26" rx="7" fill={`url(#${skinGrad})`} />
              <ellipse cx="58" cy="208" rx="9" ry="8" fill={`url(#${skinGrad})`} />
            </g>
            <g className="char-arm-right">
              <rect x="132" y="142" width="20" height="44" rx="9" fill={`url(#${shirtGrad})`} />
              <rect x="134" y="180" width="16" height="26" rx="7" fill={`url(#${skinGrad})`} />
              <ellipse cx="142" cy="208" rx="9" ry="8" fill={`url(#${skinGrad})`} />
            </g>

            {/* Torso */}
            <rect x="66" y="136" width="68" height="82" rx="14" fill={`url(#${shirtGrad})`} />
            <polygon points="86,136 114,136 100,150" fill={`url(#${skinGrad})`} />
            <line x1="86" y1="136" x2="100" y2="150" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
            <line x1="114" y1="136" x2="100" y2="150" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
            <rect x="88" y="168" width="24" height="16" rx="4" fill={shirtDark} opacity="0.35" />

            {/* Head */}
            <g className="char-head">
              <circle cx="100" cy="88" r="42" fill={`url(#${skinGrad})`} />
              <ellipse cx="74" cy="100" rx="10" ry="5" fill="#FF8080" opacity="0.22" />
              <ellipse cx="126" cy="100" rx="10" ry="5" fill="#FF8080" opacity="0.22" />

              {renderHair()}
              {renderEyes()}
              {renderBrows()}
              <ellipse cx="100" cy="98" rx="3" ry="2" fill={skinShadow} />
              {renderMouth()}
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
