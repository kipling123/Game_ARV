import React, { useState, useRef, useEffect } from 'react';
import Character from '../components/Character';
import StatusBar from '../components/StatusBar';
import ParticleEffect from '../components/ParticleEffect';

const LEVEL_CONFIGS = {
  1: {
    title: 'Level 1: Tubuh & Kemandirianku ☀️',
    sub: 'Fokus: Rutinitas pagi, energi tubuh, kepatuhan ARV, & mobilitas mandiri.',
    instructions: 'Seret Kapsul Energi 💊 dan Tas Kemandirian 🎒 ke karaktermu!',
    bg: 'linear-gradient(180deg, hsl(200, 70%, 82%) 0%, hsl(37, 80%, 75%) 100%)',
    timeLabel: '☀️ Pagi - Siang',
    decor: 'morning',
    items: [
      {
        id: 'L1_ITEM_1',
        name: 'Tas Kemandirian',
        emoji: '🎒',
        desc: 'Mewakili Item Kualitas Hidup 1, 2, 11, 12, 13 (Fisik & Kemandirian). Menjaga produktivitas, mobilitas aktif, dan mengurangi ketergantungan pada orang lain.',
        col: 'hsl(140, 60%, 48%)',
        isRequired: true,
      },
      {
        id: 'L1_ITEM_2',
        name: 'Kapsul Energi',
        emoji: '💊',
        desc: 'Mewakili Item Kualitas Hidup 3, 4, 5, 6 (Kekuatan Fisik & Kepatuhan ARV). Mencegah replikasi virus, mengurangi rasa lelah, dan menjaga vitalitas harian.',
        col: 'hsl(350, 75%, 55%)',
        isRequired: true,
      },
      {
        id: 'L1_ITEM_3',
        name: 'Keraguan Diri',
        emoji: '💭',
        desc: 'Pikiran ragu hanya menghambat langkahmu. Abaikan saja!',
        col: 'hsl(210, 15%, 50%)',
        isRequired: false,
      }
    ],
    successMessage: 'Kemandirian dan energi tubuhmu terjaga prima! Siap melangkah ke siang hari! 🚀',
    scoreBonus: { physical: 25, independence: 25, general: 10 }
  },
  2: {
    title: 'Level 2: Aku & Lingkunganku 🤝',
    sub: 'Fokus: Interaksi sosial, menghadapi stigma, serta akses layanan kesehatan.',
    instructions: 'Seret Simbol Solidaritas 🤝 dan Peta Fasilitas 🗺️ ke karaktermu!',
    bg: 'linear-gradient(180deg, hsl(37, 65%, 82%) 0%, hsl(20, 70%, 70%) 100%)',
    timeLabel: '⛅ Siang - Sore',
    decor: 'afternoon',
    items: [
      {
        id: 'L2_ITEM_1',
        name: 'Simbol Solidaritas',
        emoji: '🤝',
        desc: 'Mewakili Item Kualitas Hidup 14, 15, 16, 17 (Hubungan Sosial). Dukungan sosial, penerimaan teman sebaya, dan rasa dicintai menangkal stigma.',
        col: 'hsl(190, 80%, 48%)',
        isRequired: true,
      },
      {
        id: 'L2_ITEM_2',
        name: 'Peta Fasilitas',
        emoji: '🗺️',
        desc: 'Mewakili Item Kualitas Hidup 18 s.d 25 (Lingkungan & Informasi). Mengetahui akses klinik resmi, transportasi, dan info HIV terpercaya menjauhkan rasa cemas.',
        col: 'hsl(40, 85%, 50%)',
        isRequired: true,
      },
      {
        id: 'L2_ITEM_3',
        name: 'Stigma Negatif',
        emoji: '🗣️',
        desc: 'Cemoohan orang lain jangan sampai menghentikanmu mengakses layanan kesehatan!',
        col: 'hsl(0, 0%, 30%)',
        isRequired: false,
      }
    ],
    successMessage: 'Hubungan sosial yang hangat dan lingkungan yang aman mendukungmu hidup bebas takut! 💖',
    scoreBonus: { social: 25, environment: 25, general: 10 }
  },
  3: {
    title: 'Level 3: Pikiran & Kedamaianku 🧠',
    sub: 'Fokus: Refleksi malam, mengelola overthinking, damai dengan diri, & harapan.',
    instructions: 'Seret Kristal Kedamaian 🧠 dan Lentera Harapan 🕯️ ke karaktermu!',
    bg: 'linear-gradient(180deg, hsl(230, 35%, 15%) 0%, hsl(220, 25%, 8%) 100%)',
    timeLabel: '🌙 Malam Hari',
    decor: 'night',
    items: [
      {
        id: 'L3_ITEM_1',
        name: 'Kristal Kedamaian',
        emoji: '🧠',
        desc: 'Mewakili Item Kualitas Hidup 7, 8, 9, 10 (Kesehatan Psikologis). Menerima kondisi diri dengan tulus, berdamai dengan masa lalu, dan menjaga kesehatan mental.',
        col: 'hsl(270, 70%, 60%)',
        isRequired: true,
      },
      {
        id: 'L3_ITEM_2',
        name: 'Lentera Harapan',
        emoji: '🕯️',
        desc: 'Mewakili Item Kualitas Hidup 26 s.d 31 (Spiritualitas & Keyakinan). Keyakinan bahwa masa depan cerah, pernikahan, dan hidup normal adalah hak bagi setiap ODHIV.',
        col: 'hsl(45, 90%, 55%)',
        isRequired: true,
      },
      {
        id: 'L3_ITEM_3',
        name: 'Kecemasan Berlebih',
        emoji: '🌪️',
        desc: 'Pikiran berlebih menjelang tidur bisa diatasi dengan meditasi dan doa.',
        col: 'hsl(215, 20%, 40%)',
        isRequired: false,
      }
    ],
    successMessage: 'Penerimaan diri dan harapan masa depan membuat tidurmu lelap dan batinmu tenang! 😴✨',
    scoreBonus: { srpb: 25, psychological: 25, general: 10 }
  }
};

export default function LevelDragScene({ level, char, scores, onNext }) {
  const config = LEVEL_CONFIGS[level] || LEVEL_CONFIGS[1];
  const [items, setItems] = useState([]);
  const [collected, setCollected] = useState([]);
  const [draggingItem, setDraggingItem] = useState(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [dragPos, setDragPos] = useState({ x: 0, y: 0 });
  const [toast, setToast] = useState('');
  const [activeFact, setActiveFact] = useState(null);
  const [done, setDone] = useState(false);
  const [particles, setParticles] = useState([]);
  const [isNearChar, setIsNearChar] = useState(false);
  const screenRef = useRef(null);

  useEffect(() => {
    // Layout initial items evenly
    const list = config.items.map((item, index) => {
      const x = 180 + index * 260;
      const y = 430;
      return {
        ...item,
        x,
        y,
        ox: x,
        oy: y,
        taken: false,
      };
    });
    setItems(list);
    setCollected([]);
    setDone(false);
    setToast('');
    setActiveFact(null);
  }, [level]);

  const triggerParticles = (cx, cy) => {
    const newParticles = [];
    const colors = ['#FFD700', '#2ecc71', '#e74c3c', '#ffffff', '#a855f7', '#38bdf8'];
    for (let i = 0; i < 20; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 6;
      newParticles.push({
        id: Date.now() + Math.random(),
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        col: colors[Math.floor(Math.random() * colors.length)],
        r: 4 + Math.random() * 6,
      });
    }
    setParticles((prev) => [...prev, ...newParticles]);

    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !newParticles.includes(p)));
    }, 1200);
  };

  const handlePointerDown = (item, e) => {
    if (done || item.taken) return;
    const parentRect = screenRef.current.getBoundingClientRect();
    const scale = parentRect.width ? (parentRect.width / 960) : 1;
    const pointerX = (e.clientX - parentRect.left) / scale;
    const pointerY = (e.clientY - parentRect.top) / scale;

    setDragOffset({
      x: pointerX - item.x,
      y: pointerY - item.y
    });
    setDraggingItem(item);
    setDragPos({ x: item.x, y: item.y });
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!draggingItem) return;
    const parentRect = screenRef.current.getBoundingClientRect();
    const scale = parentRect.width ? (parentRect.width / 960) : 1;
    const pointerX = (e.clientX - parentRect.left) / scale;
    const pointerY = (e.clientY - parentRect.top) / scale;

    const newX = pointerX - dragOffset.x;
    const newY = pointerY - dragOffset.y;
    setDragPos({ x: newX, y: newY });

    // Target Character is centered around X=480, Y=260
    const charX = 480;
    const charY = 260;
    const dist = Math.hypot(newX - charX, newY - charY);
    setIsNearChar(dist < 75);
  };

  const handlePointerUp = (item, e) => {
    if (!draggingItem) return;
    e.currentTarget.releasePointerCapture(e.pointerId);

    const charX = 480;
    const charY = 260;
    const dist = Math.hypot(dragPos.x - charX, dragPos.y - charY);

    if (dist < 75) {
      if (item.isRequired) {
        // Collect required item
        triggerParticles(charX, charY);
        const newCollected = [...collected, item.id];
        setCollected(newCollected);
        setItems((prev) =>
          prev.map((it) => (it.id === item.id ? { ...it, taken: true } : it))
        );
        setActiveFact(item);

        // Check if all required items gathered
        const requiredIds = config.items.filter(it => it.isRequired).map(it => it.id);
        const allRequiredCollected = requiredIds.every(id => newCollected.includes(id));
        if (allRequiredCollected) {
          setDone(true);
        }
      } else {
        // Distractor item dragged
        setToast(`Aduh! ${item.name} (${item.emoji}) adalah pengaruh negatif yang sebaiknya diabaikan!`);
        setTimeout(() => setToast(''), 3500);
      }
    }

    setDraggingItem(null);
    setIsNearChar(false);
  };

  const handleCloseFact = () => {
    setActiveFact(null);
  };

  const handleNextLevel = () => {
    onNext(config.scoreBonus);
  };

  const isNight = config.decor === 'night';

  return (
    <div
      className="scene-container"
      ref={screenRef}
      style={{
        background: config.bg,
        transition: 'background 1s ease',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <StatusBar hp={scores.physical} energy={scores.independence} />
      <ParticleEffect particles={particles} />

      {/* Decorative stars for night */}
      {isNight && (
        <>
          {[
            [100,50],[250,30],[400,60],[600,20],[750,45],[880,35]
          ].map(([x, y], i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: `${x}px`,
                top: `${y}px`,
                width: '3px',
                height: '3px',
                backgroundColor: 'white',
                borderRadius: '50%',
                opacity: 0.7,
                boxShadow: '0 0 4px white',
                animation: 'pulseGlow 2s infinite alternate',
              }}
            />
          ))}
        </>
      )}

      {/* Time and Title Header Badge */}
      <div
        style={{
          position: 'absolute',
          top: '16px',
          right: '16px',
          background: isNight ? 'rgba(15,23,42,0.85)' : 'rgba(255,255,255,0.85)',
          border: `1.5px solid ${isNight ? 'rgba(99,102,241,0.4)' : 'rgba(255,255,255,0.6)'}`,
          color: isNight ? '#E2E8F0' : '#1E293B',
          padding: '6px 12px',
          borderRadius: '12px',
          fontSize: '0.75rem',
          fontWeight: 800,
          zIndex: 10,
          boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
        }}
      >
        {config.timeLabel}
      </div>

      {/* Instructions header card */}
      <div
        className="glass-panel"
        style={{
          position: 'absolute',
          top: '75px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '80%',
          maxWidth: '560px',
          borderRadius: '16px',
          padding: '12px 20px',
          textAlign: 'center',
          border: '1.5px solid rgba(255,255,255,0.5)',
          zIndex: 8,
          boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
        }}
      >
        <h3 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--red)', marginBottom: '4px' }}>
          {config.title}
        </h3>
        <p style={{ fontSize: '0.75rem', fontWeight: 550, color: 'hsl(215, 25%, 32%)', marginBottom: '6px' }}>
          {config.sub}
        </p>
        <p style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-dark)' }}>
          👉 {config.instructions}
        </p>
      </div>

      {/* CHARACTER Target */}
      <div style={{ position: 'absolute', bottom: '110px', left: '50%', transform: 'translateX(-50%)', zIndex: 3 }}>
        <Character
          name={char.name}
          gender={char.gender}
          mood={done ? 'excited' : (isNearChar ? 'happy' : 'normal')}
          size={165}
          glow={isNearChar}
        />
        {/* Soft Target Highlight Ring */}
        <div
          style={{
            position: 'absolute',
            bottom: '10px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '120px',
            height: '35px',
            borderRadius: '50%',
            backgroundColor: isNearChar ? 'rgba(34,197,94,0.25)' : 'rgba(0,0,0,0.06)',
            border: `2px dashed ${isNearChar ? '#22C55E' : 'rgba(0,0,0,0.15)'}`,
            zIndex: -1,
            transition: 'all 0.3s ease',
          }}
        />
      </div>

      {/* Table top / Desk Overlay */}
      <div
        style={{
          position: 'absolute',
          bottom: '0',
          left: '0',
          width: '100%',
          height: '170px',
          backgroundColor: isNight ? 'hsl(220, 20%, 15%)' : 'hsl(25, 45%, 35%)',
          borderTop: `8px solid ${isNight ? 'hsl(220, 20%, 25%)' : 'hsl(25, 45%, 45%)'}`,
          boxShadow: 'inset 0 10px 20px rgba(0,0,0,0.3)',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />

      {/* Items Spawning Dock */}
      <div
        className="drag-items-container"
        style={{
          background: 'transparent',
          border: 'none',
          boxShadow: 'none',
          zIndex: 5,
        }}
      >
        {items.map((item) => {
          const isDragging = draggingItem && draggingItem.id === item.id;
          if (item.taken) return <div key={item.id} style={{ width: '80px', height: '80px' }} />;

          return (
            <div
              key={item.id}
              className={`drag-item ${isDragging ? 'dragging' : ''}`}
              onPointerDown={(e) => handlePointerDown(item, e)}
              onPointerMove={handlePointerMove}
              onPointerUp={(e) => handlePointerUp(item, e)}
              style={{
                position: isDragging ? 'absolute' : 'relative',
                left: isDragging ? `${dragPos.x}px` : 'auto',
                top: isDragging ? `${dragPos.y}px` : 'auto',
                border: item.isRequired ? `2.5px solid ${item.col}` : '2.5px solid var(--panel-dark)',
                boxShadow: isDragging
                  ? '0 12px 28px rgba(0, 0, 0, 0.25)'
                  : item.isRequired
                  ? `0 0 12px ${item.col}30`
                  : '0 4px 8px rgba(0,0,0,0.06)',
                transform: isDragging ? 'translate(-50%, -50%) scale(1.15)' : 'none',
                zIndex: isDragging ? 99 : 5,
              }}
            >
              <span className="drag-item-emoji" style={{ fontSize: '1.8rem', marginBottom: '2px' }}>
                {item.emoji}
              </span>
              <span
                className="drag-item-label"
                style={{
                  fontSize: '0.62rem',
                  fontWeight: 800,
                  color: isNight ? '#E2E8F0' : '#1E293B',
                  textAlign: 'center',
                }}
              >
                {item.name}
              </span>
            </div>
          );
        })}
      </div>

      {/* Toast Alert Feedback */}
      {toast && (
        <div
          className="glass-panel"
          style={{
            position: 'absolute',
            top: '200px',
            left: '50%',
            transform: 'translateX(-50%)',
            padding: '10px 20px',
            borderRadius: '12px',
            border: '2px solid var(--red)',
            backgroundColor: 'rgba(254,242,242,0.95)',
            color: '#991B1B',
            fontSize: '0.8rem',
            fontWeight: 'bold',
            zIndex: 100,
            maxWidth: '85%',
            textAlign: 'center',
            boxShadow: '0 10px 20px rgba(0,0,0,0.1)',
            animation: 'fadeIn 0.3s ease',
          }}
        >
          {toast}
        </div>
      )}

      {/* EDUCATIONAL FACT POPUP MODAL */}
      {activeFact && (
        <div className="modal-overlay" style={{ zIndex: 120 }}>
          <div
            className="modal-content"
            style={{
              width: '520px',
              background: 'linear-gradient(160deg, #F0FDF4, #DCFCE7)',
              border: `3px solid ${activeFact.col}`,
              boxShadow: '0 25px 50px rgba(0,0,0,0.25)',
              borderRadius: '26px',
              padding: '24px 30px',
              textAlign: 'center',
              animation: 'scaleIn 0.35s cubic-bezier(0.175,0.885,0.32,1.15)',
            }}
          >
            <div
              style={{
                width: '74px',
                height: '74px',
                borderRadius: '22px',
                backgroundColor: activeFact.col,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2.5rem',
                color: 'white',
                margin: '0 auto 16px',
                boxShadow: `0 8px 20px ${activeFact.col}40`,
              }}
            >
              {activeFact.emoji}
            </div>

            <h3
              style={{
                fontFamily: 'var(--font-title)',
                fontSize: '1.35rem',
                fontWeight: 800,
                color: '#15803D',
                marginBottom: '10px',
              }}
            >
              {activeFact.name} Berhasil Didapatkan!
            </h3>

            <p
              style={{
                fontSize: '0.88rem',
                lineHeight: '1.6',
                color: '#1F2937',
                marginBottom: '22px',
                fontWeight: 550,
                textAlign: 'justify',
              }}
            >
              {activeFact.desc}
            </p>

            <button
              onClick={handleCloseFact}
              style={{
                background: `linear-gradient(135deg, ${activeFact.col}, #16A34A)`,
                color: 'white',
                border: 'none',
                borderRadius: '14px',
                padding: '10px 32px',
                fontSize: '0.9rem',
                fontWeight: 800,
                cursor: 'pointer',
                boxShadow: '0 4px 0 #15803D, 0 6px 12px rgba(0,0,0,0.1)',
                transition: 'all 0.1s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              Lanjutkan!
            </button>
          </div>
        </div>
      )}

      {/* DONE / NEXT LEVEL BUTTON */}
      {done && !activeFact && (
        <div
          className="glass-panel"
          style={{
            position: 'absolute',
            bottom: '190px',
            left: '50%',
            transform: 'translateX(-50%)',
            padding: '18px 24px',
            borderRadius: '22px',
            border: '2.5px solid #22C55E',
            backgroundColor: 'rgba(240,253,244,0.92)',
            zIndex: 80,
            width: '460px',
            textAlign: 'center',
            boxShadow: '0 12px 32px rgba(34,197,94,0.2)',
            animation: 'scaleIn 0.4s cubic-bezier(0.175,0.885,0.32,1.15)',
          }}
        >
          <span style={{ fontSize: '2.2rem', display: 'block', marginBottom: '8px' }}>🎉</span>
          <p style={{ fontSize: '0.9rem', fontWeight: 700, color: '#15803D', marginBottom: '14px' }}>
            {config.successMessage}
          </p>
          <button
            className="btn-primary"
            onClick={handleNextLevel}
            style={{
              width: '200px',
              backgroundColor: '#22C55E',
              borderColor: '#16A34A',
              boxShadow: '0 4px 0 #15803D',
            }}
          >
            Lanjut Level Berikutnya ➔
          </button>
        </div>
      )}
    </div>
  );
}
