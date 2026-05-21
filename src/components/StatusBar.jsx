import React from 'react';

function Bar({ icon, value, max = 100, color, label }) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      background: 'rgba(255,255,255,0.92)',
      backdropFilter: 'blur(12px)',
      padding: '6px 12px',
      borderRadius: '14px',
      border: '1.5px solid rgba(255,255,255,0.7)',
      boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
      minWidth: '170px',
    }}>
      <span style={{ fontSize: '1.1rem', lineHeight: 1 }}>{icon}</span>
      <div style={{ flex: 1 }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '3px',
        }}>
          <span style={{ fontSize: '0.6rem', fontWeight: 800, color: '#6B5344', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
            {label}
          </span>
          <span style={{ fontSize: '0.65rem', fontWeight: 800, color }}>
            {value}/{max}
          </span>
        </div>
        <div style={{
          width: '100%',
          height: '8px',
          background: 'rgba(0,0,0,0.08)',
          borderRadius: '10px',
          overflow: 'hidden',
        }}>
          <div style={{
            width: `${pct}%`,
            height: '100%',
            borderRadius: '10px',
            background: `linear-gradient(90deg, ${color}aa, ${color})`,
            boxShadow: `0 0 8px ${color}60`,
            transition: 'width 0.5s cubic-bezier(0.1, 0.8, 0.2, 1)',
          }} />
        </div>
      </div>
    </div>
  );
}

export default function StatusBar({ scores }) {
  if (!scores) return null;
  const avg = Math.round(Object.values(scores).reduce((a, b) => a + b, 0) / 7);

  return (
    <div style={{
      position: 'absolute',
      top: '14px',
      left: '14px',
      display: 'flex',
      flexDirection: 'column',
      gap: '6px',
      zIndex: 20,
    }}>
      <Bar icon="⭐" label="WHOQOL (Rata-rata)" value={avg} color="#3B82F6" />
      <Bar icon="❤️" label="Fisik & Energi" value={scores.physical} color="#EF4444" />
      <Bar icon="🧠" label="Psikologis" value={scores.psychological} color="#8B5CF6" />
    </div>
  );
}
