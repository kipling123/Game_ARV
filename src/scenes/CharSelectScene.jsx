import React, { useState } from 'react';
import Character from '../components/Character';

const CHARACTERS = [
  {
    id: 0,
    name: 'Rian',
    gender: 'M',
    accent: '#3B82F6',
    accentDark: '#1D4ED8',
    accentLight: 'rgba(59,130,246,0.12)',
    gradient: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)',
    bio: 'Pemuda aktif yang selalu optimis menjalani kehidupan mandiri dan bersemangat dalam pekerjaannya.',
    stats: [
      { icon: '💪', label: 'Semangat', val: 90 },
      { icon: '📋', label: 'Disiplin', val: 75 },
      { icon: '😄', label: 'Optimisme', val: 95 },
    ],
    badge: 'PEJUANG MANDIRI',
    badgeEmoji: '🏃',
  },
  {
    id: 1,
    name: 'Sari',
    gender: 'F',
    accent: '#EC4899',
    accentDark: '#BE185D',
    accentLight: 'rgba(236,72,153,0.12)',
    gradient: 'linear-gradient(135deg, #FDF2F8 0%, #FCE7F3 100%)',
    bio: 'Gadis periang, kreatif, dan mandiri yang selalu menjaga kedisiplinan hidup sehat demi masa depannya.',
    stats: [
      { icon: '🎨', label: 'Kreativitas', val: 95 },
      { icon: '💊', label: 'Disiplin ARV', val: 90 },
      { icon: '🌸', label: 'Kebaikan', val: 88 },
    ],
    badge: 'BINTANG KREATIF',
    badgeEmoji: '✨',
    imageUrl: '/assets/sari.png',
  },
];

export default function CharSelectScene({ onSelectChar }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const selected = CHARACTERS[selectedIdx];

  return (
    <div
      className="scene-container"
      style={{
        background: 'linear-gradient(160deg, #FFF9F0 0%, #FEF3E2 50%, #FDE8D8 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px 30px',
        gap: '16px',
      }}
    >
      {/* Decorative blobs */}
      <div style={{
        position: 'absolute', top: '-60px', left: '-60px', width: '250px', height: '250px',
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(236,72,153,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '-60px', right: '-60px', width: '280px', height: '280px',
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* HIV Ribbon top-right deco */}
      <svg style={{ position: 'absolute', top: '12px', right: '20px', opacity: 0.18, pointerEvents: 'none' }} width="50" height="70" viewBox="0 0 100 150">
        <path d="M 30,130 Q 70,80 50,40 Q 30,8 50,8 Q 70,8 50,40 Q 30,80 70,130" stroke="#C0392B" strokeWidth="10" fill="none" strokeLinecap="round" />
      </svg>

      {/* Header */}
      <div style={{ textAlign: 'center', zIndex: 5 }}>
        <p style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '3px', color: '#C0392B', opacity: 0.7, textTransform: 'uppercase', marginBottom: '4px' }}>
          🎗️ Pilih Pahlawanmu
        </p>
        <h2 style={{
          fontFamily: 'var(--font-title)',
          fontSize: '2rem',
          fontWeight: 800,
          color: '#1C1917',
          lineHeight: 1.1,
        }}>
          Siapa yang akan kamu dampingi?
        </h2>
      </div>

      {/* Cards Row */}
      <div style={{
        display: 'flex',
        gap: '20px',
        justifyContent: 'center',
        alignItems: 'stretch',
        zIndex: 5,
        width: '100%',
        maxWidth: '820px',
      }}>
        {CHARACTERS.map((char, index) => {
          const isSelected = selectedIdx === index;
          const isHovered = hoveredIdx === index;
          const active = isSelected || isHovered;

          return (
            <div
              key={char.id}
              onClick={() => setSelectedIdx(index)}
              onMouseEnter={() => setHoveredIdx(index)}
              onMouseLeave={() => setHoveredIdx(null)}
              style={{
                flex: 1,
                borderRadius: '28px',
                background: active ? char.gradient : 'rgba(255,255,255,0.65)',
                border: isSelected
                  ? `3px solid ${char.accent}`
                  : isHovered
                  ? `2px solid ${char.accent}60`
                  : '2px dashed rgba(180,160,140,0.5)',
                boxShadow: isSelected
                  ? `0 20px 40px -10px ${char.accent}35, 0 6px 16px rgba(0,0,0,0.06)`
                  : isHovered
                  ? `0 12px 24px -8px ${char.accent}25, 0 4px 12px rgba(0,0,0,0.05)`
                  : '0 4px 12px rgba(0,0,0,0.04)',
                padding: '20px 18px 16px 18px',
                cursor: 'pointer',
                transition: 'all 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.15)',
                transform: isSelected ? 'scale(1.035) translateY(-4px)' : isHovered ? 'scale(1.015) translateY(-2px)' : 'scale(1)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Selected badge */}
              {isSelected && (
                <div style={{
                  position: 'absolute', top: '14px', right: '14px',
                  background: char.accent,
                  color: 'white',
                  fontSize: '0.6rem',
                  fontWeight: 800,
                  padding: '3px 8px',
                  borderRadius: '20px',
                  letterSpacing: '1px',
                  boxShadow: `0 2px 8px ${char.accent}50`,
                }}>
                  ✓ DIPILIH
                </div>
              )}

              {/* Character avatar */}
              <div style={{
                width: '100%',
                height: '130px',
                position: 'relative',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'flex-end',
                marginBottom: '8px',
              }}>
                {/* Glow circle behind character */}
                <div style={{
                  position: 'absolute',
                  bottom: '0',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '100px',
                  height: '100px',
                  borderRadius: '50%',
                  background: `radial-gradient(circle, ${char.accent}25 0%, transparent 70%)`,
                  transition: 'all 0.3s ease',
                  opacity: active ? 1 : 0.4,
                }} />
                <div style={{ position: 'relative', zIndex: 2, transform: 'translateY(8px)' }}>
                  <Character
                    name={char.name}
                    gender={char.gender}
                    mood="normal"
                    size={115}
                    glow={active}
                  />
                </div>
              </div>

              {/* Name & gender */}
              <div style={{ textAlign: 'center', marginBottom: '6px' }}>
                <h3 style={{
                  fontFamily: 'var(--font-title)',
                  fontSize: '1.6rem',
                  fontWeight: 800,
                  color: char.accent,
                  lineHeight: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                }}>
                  {char.name}
                  <span style={{ fontSize: '1rem', opacity: 0.8 }}>
                    {char.gender === 'M' ? '♂️' : '♀️'}
                  </span>
                </h3>
                {/* Role badge */}
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  background: char.accentLight,
                  border: `1px solid ${char.accent}40`,
                  borderRadius: '20px',
                  padding: '2px 10px',
                  marginTop: '4px',
                }}>
                  <span style={{ fontSize: '0.65rem' }}>{char.badgeEmoji}</span>
                  <span style={{ fontSize: '0.6rem', fontWeight: 800, color: char.accent, letterSpacing: '1px' }}>
                    {char.badge}
                  </span>
                </div>
              </div>

              {/* Bio */}
              <p style={{
                fontSize: '0.75rem',
                color: '#4A3728',
                lineHeight: 1.5,
                textAlign: 'center',
                opacity: 0.85,
                marginBottom: '12px',
                minHeight: '48px',
              }}>
                {char.bio}
              </p>

              {/* Stats */}
              <div style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                borderTop: `1px solid ${char.accent}20`,
                paddingTop: '10px',
              }}>
                {char.stats.map((stat) => (
                  <div key={stat.label} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ fontSize: '0.75rem', width: '20px', textAlign: 'center' }}>{stat.icon}</span>
                    <span style={{ fontSize: '0.65rem', fontWeight: 700, color: '#6B5344', width: '70px', flexShrink: 0 }}>{stat.label}</span>
                    <div style={{
                      flex: 1,
                      height: '7px',
                      background: 'rgba(0,0,0,0.06)',
                      borderRadius: '10px',
                      overflow: 'hidden',
                    }}>
                      <div style={{
                        width: `${active ? stat.val : 30}%`,
                        height: '100%',
                        background: `linear-gradient(90deg, ${char.accent}90, ${char.accent})`,
                        borderRadius: '10px',
                        transition: 'width 0.6s cubic-bezier(0.1, 0.8, 0.2, 1)',
                        boxShadow: `0 0 6px ${char.accent}50`,
                      }} />
                    </div>
                    <span style={{ fontSize: '0.6rem', fontWeight: 700, color: char.accent, width: '26px', textAlign: 'right' }}>
                      {active ? stat.val : '--'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom action */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', zIndex: 10 }}>
        {/* Indicator dots */}
        <div style={{ display: 'flex', gap: '8px' }}>
          {CHARACTERS.map((char, i) => (
            <div
              key={i}
              onClick={() => setSelectedIdx(i)}
              style={{
                width: selectedIdx === i ? '22px' : '8px',
                height: '8px',
                borderRadius: '4px',
                backgroundColor: selectedIdx === i ? char.accent : 'rgba(100,80,60,0.2)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: selectedIdx === i ? `0 0 8px ${char.accent}60` : 'none',
              }}
            />
          ))}
        </div>

        {/* Confirm Button */}
        <button
          onClick={() => onSelectChar(CHARACTERS[selectedIdx])}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            background: `linear-gradient(135deg, ${selected.accent}, ${selected.accentDark})`,
            color: 'white',
            border: 'none',
            borderRadius: '18px',
            padding: '14px 40px',
            fontSize: '1.05rem',
            fontWeight: 800,
            fontFamily: 'var(--font-title)',
            cursor: 'pointer',
            boxShadow: `0 6px 0 ${selected.accentDark}, 0 10px 25px ${selected.accent}35`,
            transition: 'all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.15)',
            letterSpacing: '0.5px',
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)'; e.currentTarget.style.boxShadow = `0 8px 0 ${selected.accentDark}, 0 14px 30px ${selected.accent}45`; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0) scale(1)'; e.currentTarget.style.boxShadow = `0 6px 0 ${selected.accentDark}, 0 10px 25px ${selected.accent}35`; }}
          onMouseDown={e => { e.currentTarget.style.transform = 'translateY(4px)'; e.currentTarget.style.boxShadow = `0 2px 0 ${selected.accentDark}`; }}
          onMouseUp={e => { e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)'; e.currentTarget.style.boxShadow = `0 8px 0 ${selected.accentDark}, 0 14px 30px ${selected.accent}45`; }}
        >
          <span style={{ fontSize: '1.2rem' }}>{selected.badgeEmoji}</span>
          Pilih {selected.name}! ➔
        </button>
      </div>
    </div>
  );
}
