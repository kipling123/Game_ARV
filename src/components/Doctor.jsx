import React from 'react';

export default function Doctor({ size = 160, speaking = false }) {
  return (
    <div className={`doctor-wrapper ${speaking ? 'doctor-speaking' : ''}`} style={{ width: size, height: size * 1.4 }}>
      <svg viewBox="0 0 200 280" width="100%" height="100%" aria-label="Dokter">
        <ellipse cx="100" cy="268" rx="40" ry="7" fill="rgba(0,0,0,0.1)" />
        <g className="doctor-body">
          {/* Jas putih */}
          <rect x="62" y="130" width="76" height="95" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="88" y="130" width="24" height="95" fill="#E2E8F0" opacity="0.5" />
          {/* Stetoskop */}
          <path d="M 78 145 Q 60 170 72 195" stroke="#475569" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="72" cy="198" r="8" fill="#64748B" stroke="#334155" strokeWidth="1.5" />
          <path d="M 122 145 Q 140 170 128 195" stroke="#475569" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="128" cy="198" r="8" fill="#64748B" stroke="#334155" strokeWidth="1.5" />
          <path d="M 90 148 L 110 148 L 100 162 Z" fill="#94A3B8" />
          {/* Lengan */}
          <rect x="48" y="138" width="18" height="50" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="134" y="138" width="18" height="50" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <ellipse cx="57" cy="192" rx="10" ry="9" fill="#FDDAB5" />
          <ellipse cx="143" cy="192" rx="10" ry="9" fill="#FDDAB5" />
          {/* Kaki */}
          <rect x="78" y="218" width="18" height="42" rx="6" fill="#334155" />
          <rect x="104" y="218" width="18" height="42" rx="6" fill="#334155" />
          {/* Kepala */}
          <circle cx="100" cy="82" r="38" fill="#FDDAB5" />
          {/* Rambut */}
          <ellipse cx="100" cy="52" rx="36" ry="18" fill="#4A3728" />
          <rect x="64" y="52" width="72" height="22" rx="10" fill="#4A3728" />
          {/* Mata terbuka */}
          <ellipse cx="84" cy="84" rx="7" ry="9" fill="#FFF" />
          <ellipse cx="85" cy="85" rx="4" ry="5.5" fill="#2D4A3E" />
          <circle cx="83" cy="82" r="2" fill="#FFF" />
          <ellipse cx="116" cy="84" rx="7" ry="9" fill="#FFF" />
          <ellipse cx="115" cy="85" rx="4" ry="5.5" fill="#2D4A3E" />
          <circle cx="113" cy="82" r="2" fill="#FFF" />
          {/* Senyum */}
          <path d="M 88 100 Q 100 110 112 100" stroke="#3D2814" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {/* Kacamata */}
          <rect x="72" y="78" width="24" height="16" rx="4" fill="none" stroke="#334155" strokeWidth="2" />
          <rect x="104" y="78" width="24" height="16" rx="4" fill="none" stroke="#334155" strokeWidth="2" />
          <line x1="96" y1="86" x2="104" y2="86" stroke="#334155" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}
