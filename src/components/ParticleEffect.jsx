import React from 'react';

export default function ParticleEffect({ particles }) {
  return (
    <div className="particle-container">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: `${p.x}px`,
            top: `${p.y}px`,
            width: `${p.r * 2}px`,
            height: `${p.r * 2}px`,
            backgroundColor: p.col,
            '--dx': `${p.vx * 30}px`,
            '--dy': `${p.vy * 30}px`,
            boxShadow: `0 0 8px ${p.col}`,
          }}
        />
      ))}
    </div>
  );
}
