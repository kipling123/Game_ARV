import React, { useState } from 'react';

export default function MenuScene({ onStartGame }) {
  const [showAbout, setShowAbout] = useState(false);
  const [startHover, setStartHover] = useState(false);
  const [aboutHover, setAboutHover] = useState(false);

  return (
    <div
      className="scene-container"
      style={{
        backgroundImage: 'url("/assets/menu-bg.png")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        alignItems: 'flex-start',
        padding: '40px 48px',
      }}
    >
      {/* Dark gradient overlay at the bottom for legibility */}
      <div style={{
        position: 'absolute',
        bottom: 0, left: 0, right: 0,
        height: '55%',
        background: 'linear-gradient(to top, rgba(10,5,3,0.72) 0%, rgba(10,5,3,0.35) 60%, transparent 100%)',
        pointerEvents: 'none',
        zIndex: 1,
      }} />

      {/* Action area */}
      <div style={{ zIndex: 10, display: 'flex', flexDirection: 'column', gap: '12px', width: '300px' }}>
        {/* Start Game Button */}
        <button
          onClick={onStartGame}
          onMouseEnter={() => setStartHover(true)}
          onMouseLeave={() => setStartHover(false)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            background: startHover
              ? 'linear-gradient(135deg, #DC2626, #991B1B)'
              : 'linear-gradient(135deg, #EF4444, #DC2626)',
            color: 'white',
            border: 'none',
            borderRadius: '18px',
            padding: '15px 32px',
            fontSize: '1.1rem',
            fontWeight: 800,
            fontFamily: 'var(--font-title)',
            cursor: 'pointer',
            boxShadow: startHover
              ? '0 8px 0 #7F1D1D, 0 14px 30px rgba(220,38,38,0.45)'
              : '0 5px 0 #991B1B, 0 10px 24px rgba(220,38,38,0.35)',
            transform: startHover ? 'translateY(-3px)' : 'translateY(0)',
            transition: 'all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.15)',
            letterSpacing: '0.5px',
            width: '100%',
          }}
        >
          🎮 MULAI GAME
          <span style={{
            display: 'inline-block',
            transition: 'transform 0.2s ease',
            transform: startHover ? 'translateX(4px)' : 'translateX(0)',
          }}>➔</span>
        </button>

        {/* About Button */}
        <button
          onClick={() => setShowAbout(true)}
          onMouseEnter={() => setAboutHover(true)}
          onMouseLeave={() => setAboutHover(false)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            background: aboutHover ? 'rgba(255,255,255,0.98)' : 'rgba(255,255,255,0.88)',
            color: '#2D1B0E',
            border: '2px solid rgba(255,255,255,0.6)',
            borderRadius: '16px',
            padding: '12px 28px',
            fontSize: '0.95rem',
            fontWeight: 700,
            fontFamily: 'var(--font-title)',
            cursor: 'pointer',
            boxShadow: aboutHover
              ? '0 8px 20px rgba(0,0,0,0.3)'
              : '0 4px 12px rgba(0,0,0,0.2)',
            transform: aboutHover ? 'translateY(-2px)' : 'translateY(0)',
            transition: 'all 0.2s ease',
            backdropFilter: 'blur(10px)',
            width: '100%',
          }}
        >
          📖 Tentang Game
        </button>
      </div>

      {/* Footer credit */}
      <p style={{
        position: 'absolute',
        bottom: '14px',
        left: '50%',
        transform: 'translateX(-50%)',
        fontSize: '0.68rem',
        color: 'rgba(255,255,255,0.55)',
        fontWeight: 600,
        letterSpacing: '0.5px',
        zIndex: 10,
        whiteSpace: 'nowrap',
      }}>
        🎗️ Game Edukasi Kesehatan & Dukungan ODHA
      </p>

      {/* About Modal */}
      {showAbout && (
        <div
          className="modal-overlay"
          onClick={() => setShowAbout(false)}
        >
          <div
            className="modal-content"
            onClick={e => e.stopPropagation()}
            style={{
              width: '580px',
              background: 'linear-gradient(160deg, #FFFBF5 0%, #FFF5E6 100%)',
              border: '3px solid rgba(220,38,38,0.2)',
              borderRadius: '28px',
              boxShadow: '0 30px 60px rgba(0,0,0,0.25)',
            }}
          >
            {/* Ribbon icon */}
            <div style={{
              width: '60px', height: '60px',
              background: 'linear-gradient(135deg, #FEE2E2, #FECACA)',
              borderRadius: '20px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '2rem',
              marginBottom: '12px',
              boxShadow: '0 4px 12px rgba(220,38,38,0.15)',
            }}>
              🎗️
            </div>

            <h2 style={{
              fontFamily: 'var(--font-title)',
              color: '#DC2626',
              marginBottom: '16px',
              fontSize: '1.6rem',
              fontWeight: 800,
            }}>
              Tentang Game TEMAN
            </h2>

            <div style={{
              textAlign: 'left',
              fontSize: '0.88rem',
              lineHeight: '1.65',
              color: '#3D2B1A',
              marginBottom: '20px',
              maxHeight: '210px',
              overflowY: 'auto',
              paddingRight: '8px',
            }}>
              <p style={{ marginBottom: '12px' }}>
                <strong>TEMAN</strong> (Teguh mElangkah menuju kehidupAN) adalah sebuah game edukasi simulasi kehidupan yang dirancang untuk memberikan pemahaman empiris mengenai kehidupan Orang dengan HIV/AIDS (ODHA).
              </p>
              <p style={{ marginBottom: '12px' }}>
                Dalam game ini, Anda akan menemani perjalanan <strong>Rian</strong> atau <strong>Sari</strong> dalam menjalani kesehariannya. Anda dituntut untuk membimbing mereka mengambil keputusan hidup sehat: sarapan teratur, mengonsumsi obat ARV tepat waktu, menjaga kebersihan, dan tetap produktif di masyarakat.
              </p>
              <p>
                Melalui game ini, diharapkan stigma negatif masyarakat terhadap ODHA dapat diminimalisir, serta memberikan edukasi bahwa dengan kedisiplinan pengobatan ARV yang konsisten, ODHA dapat hidup sehat, aktif, dan produktif.
              </p>
            </div>

            <button
              className="btn-primary"
              onClick={() => setShowAbout(false)}
              style={{ minWidth: '160px' }}
            >
              Mengerti ✓
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
