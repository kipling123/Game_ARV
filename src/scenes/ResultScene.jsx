import React, { useEffect, useState } from 'react';

// Domain configuration for the WHOQOL Radar Chart
const DOMAIN_DEFS = [
  { name: 'Fisik 💊', key: 'physical', angle: -Math.PI / 2 },
  { name: 'Psikologis 🧠', key: 'psychological', angle: -Math.PI / 6 },
  { name: 'Kemandirian 🎒', key: 'independence', angle: Math.PI / 6 },
  { name: 'Sosial 🤝', key: 'social', angle: Math.PI / 2 },
  { name: 'Lingkungan 🗺️', key: 'environment', angle: (5 * Math.PI) / 6 },
  { name: 'Spiritual 🕯️', key: 'srpb', angle: (7 * Math.PI) / 6 },
];

export default function ResultScene({ char, scores, onRestart, onMenu }) {
  const [animateChart, setAnimateChart] = useState(false);

  // Safe defaults if scores are not passed properly
  const finalScores = scores || {
    general: 50,
    physical: 50,
    psychological: 50,
    independence: 50,
    social: 50,
    environment: 50,
    srpb: 50,
  };

  // Calculate average Quality of Life score across the 6 main domains
  const qolAverage = Math.round(
    (finalScores.physical +
      finalScores.psychological +
      finalScores.independence +
      finalScores.social +
      finalScores.environment +
      finalScores.srpb) /
      6
  );

  useEffect(() => {
    // Trigger radar chart growth animation on mount
    const timer = setTimeout(() => setAnimateChart(true), 250);
    return () => clearTimeout(timer);
  }, []);

  // Determine Ending & Messages based on the Quality of Life average score
  const isHighEnding = qolAverage >= 70;

  let endingTitle = '';
  let endingSubtitle = '';
  let endingDesc = '';
  let endingBgGrad = '';
  let illustrationEmoji = '';
  let themeColor = '';

  if (isHighEnding) {
    endingTitle = 'KUALITAS HIDUP OPTIMAL! 🏆';
    endingSubtitle = `${char.name} Tidur Nyenyak & Menyambut Esok Hari Dengan Senyuman ✨`;
    endingDesc = 'Luar biasa! Pilihan-pilihan bijakmu berhasil menopang seluruh aspek kualitas hidup karakter secara seimbang. Kepatuhan minum obat, kemandirian yang aktif, hubungan sosial yang sehat, serta kedamaian batin terbukti membuat ODHIV hidup bahagia, produktif, dan berumur panjang.';
    endingBgGrad = 'linear-gradient(135deg, hsl(140, 45%, 90%) 0%, hsl(160, 40%, 78%) 100%)';
    illustrationEmoji = '😴😊💤🌙';
    themeColor = '#16A34A'; // Green
  } else {
    endingTitle = 'PERJALANAN MASIH BERLANJUT! 💪';
    endingSubtitle = 'Roda Kualitas Hidup Membutuhkan Perhatian Ekstra';
    endingDesc = 'Perjalanan meningkatkan kualitas hidup adalah proses harian. Jangan takut, kamu bisa memilih langkah yang lebih baik besok! Kedisiplinan minum ARV, bersosialisasi secara terbuka, dan belajar memaafkan diri sendiri akan membantumu membangun ketahanan mental dan fisik yang lebih kuat.';
    endingBgGrad = 'linear-gradient(135deg, hsl(37, 75%, 90%) 0%, hsl(20, 60%, 78%) 100%)';
    illustrationEmoji = '🛌💭🩹🕯️';
    themeColor = '#D97706'; // Gold/Orange
  }

  // --- Radar Chart Helper Functions ---
  const cx = 160;
  const cy = 160;
  const maxRadius = 110;

  const getCoordinates = (angle, score) => {
    // scale score 0-100 to radius
    const r = (score / 100) * maxRadius;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    return { x, y };
  };

  // Generate outer hexagon points for scale grids (e.g. at 25, 50, 75, 100)
  const getHexagonPoints = (scale) => {
    return DOMAIN_DEFS.map((d) => {
      const r = (scale / 100) * maxRadius;
      const x = cx + r * Math.cos(d.angle);
      const y = cy + r * Math.sin(d.angle);
      return `${x},${y}`;
    }).join(' ');
  };

  // Generate player's actual score polygon points
  const getPlayerPolygonPoints = () => {
    return DOMAIN_DEFS.map((d) => {
      const scoreValue = animateChart ? finalScores[d.key] : 10; // Start small for animation
      const { x, y } = getCoordinates(d.angle, scoreValue);
      return `${x},${y}`;
    }).join(' ');
  };

  return (
    <div
      className="scene-container"
      style={{
        background: endingBgGrad,
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px',
        position: 'relative',
        transition: 'background 1s ease',
      }}
    >
      {/* Floating glass panel results dashboard */}
      <div
        className="glass-panel"
        style={{
          width: '840px',
          borderRadius: '32px',
          border: `3px solid ${themeColor}40`,
          padding: '24px 32px',
          boxShadow: '0 20px 45px rgba(0, 0, 0, 0.12)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          animation: 'scaleIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.15) forwards',
          zIndex: 5,
        }}
      >
        <h2
          style={{
            fontFamily: 'var(--font-title)',
            fontSize: '1.9rem',
            color: themeColor,
            marginBottom: '4px',
            textShadow: '0 2px 4px rgba(0,0,0,0.02)',
          }}
        >
          {endingTitle}
        </h2>

        <h4
          style={{
            fontSize: '0.95rem',
            fontWeight: 800,
            color: 'hsl(215, 20%, 30%)',
            marginBottom: '20px',
          }}
        >
          {endingSubtitle}
        </h4>

        {/* Outer Grid: Chart Left, Stats & Message Right */}
        <div
          style={{
            display: 'flex',
            gap: '30px',
            width: '100%',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '24px',
          }}
        >
          {/* LEFT: SVG RADAR CHART (Roda Kualitas Hidup) */}
          <div
            style={{
              position: 'relative',
              width: '320px',
              height: '320px',
              background: 'rgba(255, 255, 255, 0.65)',
              borderRadius: '24px',
              border: '1.5px solid rgba(255,255,255,0.8)',
              boxShadow: '0 8px 24px rgba(0,0,0,0.04)',
              padding: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="100%" height="100%" viewBox="0 0 320 320" style={{ overflow: 'visible' }}>
              {/* Scale Background Lines (25, 50, 75, 100) */}
              {[25, 50, 75, 100].map((scale) => (
                <polygon
                  key={scale}
                  points={getHexagonPoints(scale)}
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="1.5"
                  strokeDasharray={scale < 100 ? '2,2' : 'none'}
                />
              ))}

              {/* Radial Axis Lines */}
              {DOMAIN_DEFS.map((d, i) => {
                const outerPt = getCoordinates(d.angle, 100);
                return (
                  <line
                    key={i}
                    x1={cx}
                    y1={cy}
                    x2={outerPt.x}
                    y2={outerPt.y}
                    stroke="#E2E8F0"
                    strokeWidth="1.5"
                  />
                );
              })}

              {/* Domain Labels next to vertices */}
              {DOMAIN_DEFS.map((d, i) => {
                const labelPos = getCoordinates(d.angle, 122);
                let textAnchor = 'middle';
                if (labelPos.x < cx - 10) textAnchor = 'end';
                if (labelPos.x > cx + 10) textAnchor = 'start';

                return (
                  <text
                    key={i}
                    x={labelPos.x}
                    y={labelPos.y + 4}
                    fontSize="9.5"
                    fontWeight="800"
                    fill="hsl(215, 25%, 28%)"
                    textAnchor={textAnchor}
                  >
                    {d.name}
                  </text>
                );
              })}

              {/* Player Score Fill Polygon */}
              <polygon
                points={getPlayerPolygonPoints()}
                fill={`${themeColor}22`}
                stroke={themeColor}
                strokeWidth="3.5"
                strokeLinejoin="round"
                style={{ transition: 'all 1.2s cubic-bezier(0.1, 0.8, 0.2, 1)' }}
              />

              {/* Player Score Vertex Dots */}
              {DOMAIN_DEFS.map((d, i) => {
                const scoreValue = animateChart ? finalScores[d.key] : 10;
                const pt = getCoordinates(d.angle, scoreValue);
                return (
                  <circle
                    key={i}
                    cx={pt.x}
                    cy={pt.y}
                    r="5"
                    fill={themeColor}
                    stroke="white"
                    strokeWidth="2"
                    style={{ transition: 'all 1.2s cubic-bezier(0.1, 0.8, 0.2, 1)' }}
                  />
                );
              })}
            </svg>
          </div>

          {/* RIGHT: Sleep Illustration, Score, & Narrative Text */}
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'stretch',
              textAlign: 'left',
              gap: '14px',
            }}
          >
            {/* Visual Mini-Illustration Card */}
            <div
              style={{
                backgroundColor: 'rgba(255,255,255,0.7)',
                borderRadius: '20px',
                border: '1.5px solid rgba(255,255,255,0.6)',
                padding: '16px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: '18px',
                boxShadow: '0 6px 15px rgba(0,0,0,0.03)',
              }}
            >
              <span style={{ fontSize: '2.8rem', lineHeight: 1 }}>{illustrationEmoji}</span>
              <div>
                <h4 style={{ fontSize: '0.8rem', color: 'hsl(215, 20%, 45%)', margin: 0, fontWeight: 800, letterSpacing: '0.5px' }}>
                  HASIL AKHIR PETUALANGAN
                </h4>
                <p style={{ fontSize: '1.15rem', fontWeight: 800, color: 'hsl(215, 25%, 15%)', margin: '2px 0 0' }}>
                  {char.name} ({char.gender === 'F' ? 'Perempuan' : 'Laki-laki'})
                </p>
              </div>
              <div
                style={{
                  marginLeft: 'auto',
                  backgroundColor: `${themeColor}12`,
                  border: `2px solid ${themeColor}`,
                  borderRadius: '16px',
                  width: '68px',
                  height: '68px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: `0 4px 10px ${themeColor}15`,
                }}
              >
                <span style={{ fontSize: '0.62rem', fontWeight: 900, color: themeColor }}>SKOR</span>
                <span style={{ fontSize: '1.4rem', fontWeight: 900, color: themeColor }}>{qolAverage}</span>
              </div>
            </div>

            {/* Quality of Life Narrative Feedback */}
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.45)',
                borderRadius: '20px',
                padding: '16px 20px',
                border: '1px solid rgba(0,0,0,0.03)',
                boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)',
              }}
            >
              <h5 style={{ margin: '0 0 6px 0', fontSize: '0.8rem', fontWeight: 800, color: themeColor, letterSpacing: '0.5px' }}>
                ANALISIS PSIKO-EDUKASI
              </h5>
              <p
                style={{
                  fontSize: '0.86rem',
                  lineHeight: '1.55',
                  color: 'hsl(215, 20%, 25%)',
                  fontWeight: 550,
                  margin: 0,
                  textAlign: 'justify',
                }}
              >
                {endingDesc}
              </p>
            </div>
          </div>
        </div>

        {/* Dashboard Actions */}
        <div style={{ display: 'flex', gap: '20px', width: '420px', marginTop: '4px' }}>
          <button className="btn-secondary" style={{ flex: 1 }} onClick={onMenu}>
            Menu Utama
          </button>

          <button
            className="btn-primary"
            style={{
              flex: 1,
              backgroundColor: themeColor,
              borderColor: `${themeColor}d0`,
              boxShadow: `0 4px 0 ${themeColor}a0`,
            }}
            onClick={onRestart}
          >
            Main Lagi ➔
          </button>
        </div>
      </div>

      <p
        style={{
          position: 'absolute',
          bottom: '12px',
          fontSize: '0.7rem',
          color: 'hsl(215, 20%, 30%)',
          opacity: 0.6,
          fontWeight: 800,
        }}
      >
        WHOQOL-HIV BREF Game Engine • TEMAN
      </p>
    </div>
  );
}

