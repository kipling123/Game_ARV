import React, { useState, useRef, useEffect } from 'react';
import Character from '../components/Character';
import StatusBar from '../components/StatusBar';
import ParticleEffect from '../components/ParticleEffect';

const PACK_ITEMS = [
  { name: 'Kartu ID', emoji: '🪪', col: 'hsl(210, 50%, 60%)', isRequired: false },
  { name: 'e-Money', emoji: '💳', col: 'hsl(140, 50%, 55%)', isRequired: true },
  { name: 'Botol Minum', emoji: '🍶', col: 'hsl(190, 60%, 60%)', isRequired: false },
  { name: 'ARV', emoji: '💊', col: 'hsl(0, 75%, 45%)', isRequired: true },
  { name: 'Bekal', emoji: '🎒', col: 'hsl(25, 60%, 55%)', isRequired: false },
  { name: 'Masker', emoji: '😷', col: 'hsl(180, 20%, 80%)', isRequired: true },
  { name: 'Hand Sani', emoji: '🧴', col: 'hsl(150, 40%, 65%)', isRequired: false },
];

export default function DragPackScene({ char, hp, energy, onNext }) {
  const [items, setItems] = useState([]);
  const [collected, setCollected] = useState([]);
  const [draggingItem, setDraggingItem] = useState(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [dragPos, setDragPos] = useState({ x: 0, y: 0 });
  const [toast, setToast] = useState('');
  const [done, setDone] = useState(false);
  const [particles, setParticles] = useState([]);
  const [isNearBackpack, setIsNearBackpack] = useState(false);
  const screenRef = useRef(null);

  // Layout slots
  useEffect(() => {
    const list = PACK_ITEMS.map((item, index) => {
      const x = 75 + index * 132;
      const y = 430;
      return {
        ...item,
        id: index,
        x,
        y,
        ox: x,
        oy: y,
        taken: false,
      };
    });
    setItems(list);
  }, []);

  const triggerParticles = (cx, cy) => {
    const newParticles = [];
    const colors = ['#FFD700', '#2ecc71', '#e74c3c', '#ffffff', '#3498db'];
    for (let i = 0; i < 15; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 5;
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
    const pointerX = e.clientX - parentRect.left;
    const pointerY = e.clientY - parentRect.top;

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
    const pointerX = e.clientX - parentRect.left;
    const pointerY = e.clientY - parentRect.top;

    const newX = pointerX - dragOffset.x;
    const newY = pointerY - dragOffset.y;
    setDragPos({ x: newX, y: newY });

    // Target backpack: around center of character, X=480, Y=260
    const backpackX = 480;
    const backpackY = 250;
    const dist = Math.hypot(newX - backpackX, newY - backpackY);
    setIsNearBackpack(dist < 70);
  };

  const handlePointerUp = (item, e) => {
    if (!draggingItem) return;
    e.currentTarget.releasePointerCapture(e.pointerId);

    const backpackX = 480;
    const backpackY = 250;
    const dist = Math.hypot(dragPos.x - backpackX, dragPos.y - backpackY);

    if (dist < 70) {
      // Pack item!
      triggerParticles(backpackX, backpackY);
      setCollected((prev) => [...prev, item.name]);
      setItems((prev) =>
        prev.map((it) => (it.id === item.id ? { ...it, taken: true } : it))
      );
      setToast(`${item.name} dimasukkan ke tas! ${item.isRequired ? '💼' : '🎒'}`);
      setTimeout(() => setToast(''), 2000);

      // Check required items: "ARV", "Masker", and "e-Money"
      const currentCollected = [...collected, item.name];
      const hasARV = currentCollected.includes('ARV');
      const hasMask = currentCollected.includes('Masker');
      const hasEMoney = currentCollected.includes('e-Money');

      if (hasARV && hasMask && hasEMoney) {
        setDone(true);
      }
    }

    setDraggingItem(null);
    setIsNearBackpack(false);
  };

  return (
    <div 
      className="scene-container" 
      ref={screenRef}
      style={{
        background: 'linear-gradient(180deg, hsl(37, 89%, 88%) 0%, hsl(37, 80%, 75%) 100%)',
      }}
    >
      <StatusBar hp={hp} energy={energy} />
      <ParticleEffect particles={particles} />

      {/* Cozy room decor */}
      {/* Wooden mirror on right wall */}
      <div 
        style={{
          position: 'absolute',
          top: '30px',
          right: '50px',
          width: '120px',
          height: '200px',
          backgroundColor: 'hsl(210, 20%, 90%)',
          border: '6px solid hsl(25, 40%, 30%)',
          borderRadius: '12px',
          boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
          pointerEvents: 'none',
        }}
      >
        {/* Sticky Notes inside mirror */}
        <div style={{ position: 'absolute', top: '15px', left: '10px', width: '45px', height: '35px', backgroundColor: 'hsl(60, 100%, 80%)', border: '1px solid #ddd', borderRadius: '4px', transform: 'rotate(-5deg)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '0.45rem', fontWeight: 'bold' }}>Kamu Bisa!</div>
        <div style={{ position: 'absolute', top: '55px', right: '10px', width: '50px', height: '40px', backgroundColor: 'hsl(140, 100%, 85%)', border: '1px solid #ddd', borderRadius: '4px', transform: 'rotate(5deg)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '0.45rem', fontWeight: 'bold', textAlign: 'center' }}>Jangan<br/>Menyerah!</div>
      </div>

      {/* bulletin board on left wall */}
      <div 
        style={{
          position: 'absolute',
          top: '35px',
          left: '40px',
          width: '130px',
          height: '140px',
          backgroundColor: 'hsl(40, 60%, 90%)',
          border: '4px solid hsl(25, 45%, 35%)',
          borderRadius: '6px',
          padding: '8px',
          boxShadow: '0 6px 12px rgba(0,0,0,0.08)',
          pointerEvents: 'none',
        }}
      >
        <div style={{ fontSize: '0.55rem', fontWeight: 800, color: 'var(--red)', marginBottom: '4px', textAlign: 'center' }}>JANGAN LUPA!</div>
        <div style={{ fontSize: '0.45rem', fontWeight: 650, color: 'var(--text-dark)', lineHeight: '1.4' }}>
          ✓ Minum ARV<br/>
          ✓ Pakai Masker<br/>
          ✓ Jaga Kebersihan
        </div>
      </div>

      {/* Desk and drawer */}
      <div 
        style={{
          position: 'absolute',
          bottom: '0',
          left: '0',
          width: '100%',
          height: '180px',
          backgroundColor: 'hsl(25, 45%, 35%)',
          borderTop: '10px solid hsl(25, 45%, 45%)',
          boxShadow: 'inset 0 10px 20px rgba(0,0,0,0.3)',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />

      {/* Drawer box on floor */}
      <div 
        style={{
          position: 'absolute',
          bottom: '80px',
          right: '240px',
          width: '110px',
          height: '100px',
          backgroundColor: 'hsl(25, 40%, 25%)',
          border: '2px solid hsl(25, 40%, 20%)',
          borderRadius: '4px',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      >
        <div style={{ width: '80%', height: '4px', backgroundColor: 'rgba(0,0,0,0.2)', margin: '15px auto 0' }} />
        <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: 'gold', margin: '5px auto 0' }} />
      </div>

      {/* CHARACTER (carrying a backpack) */}
      <div style={{ position: 'absolute', bottom: '105px', left: '50%', transform: 'translateX(-50%)', zIndex: 3 }}>
        <Character 
          name={char.name} 
          gender={char.gender} 
          mood="normal" 
          size={160} 
          glow={isNearBackpack}
        />
      </div>

      {/* Instructions */}
      <div 
        className="glass-panel dialogue-card"
        style={{
          top: '120px',
          width: '60%',
          maxWidth: '480px',
          padding: '10px 18px',
          borderRadius: '14px',
          border: '1.5px solid rgba(255,255,255,0.4)',
        }}
      >
        <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-dark)' }}>
          💼 Seret perlengkapan kerja (<span style={{ color: 'var(--red)' }}>ARV 💊</span>, <span style={{ color: 'var(--green)' }}>Masker 😷</span>, <span style={{ color: 'hsl(215, 60%, 45%)' }}>e-Money 💳</span>) ke tas!
        </p>
      </div>

      {/* Backpack target checklist in upper-middle */}
      <div 
        style={{
          position: 'absolute',
          top: '20px',
          left: '260px',
          display: 'flex',
          gap: '8px',
          zIndex: 8,
        }}
      >
        <div 
          style={{ 
            fontSize: '0.75rem', 
            fontWeight: 'bold', 
            backgroundColor: collected.includes('ARV') ? 'var(--green)' : 'rgba(0,0,0,0.1)', 
            color: collected.includes('ARV') ? 'white' : 'var(--text-dark)',
            padding: '4px 8px',
            borderRadius: '8px',
          }}
        >
          {collected.includes('ARV') ? '✓ ARV Packed' : '□ ARV'}
        </div>
        <div 
          style={{ 
            fontSize: '0.75rem', 
            fontWeight: 'bold', 
            backgroundColor: collected.includes('Masker') ? 'var(--green)' : 'rgba(0,0,0,0.1)', 
            color: collected.includes('Masker') ? 'white' : 'var(--text-dark)',
            padding: '4px 8px',
            borderRadius: '8px',
          }}
        >
          {collected.includes('Masker') ? '✓ Masker Packed' : '□ Masker'}
        </div>
        <div 
          style={{ 
            fontSize: '0.75rem', 
            fontWeight: 'bold', 
            backgroundColor: collected.includes('e-Money') ? 'var(--green)' : 'rgba(0,0,0,0.1)', 
            color: collected.includes('e-Money') ? 'white' : 'var(--text-dark)',
            padding: '4px 8px',
            borderRadius: '8px',
          }}
        >
          {collected.includes('e-Money') ? '✓ e-Money Packed' : '□ e-Money'}
        </div>
      </div>

      {/* Items in table */}
      <div 
        className="drag-items-container"
        style={{
          background: 'rgba(255, 255, 255, 0.15)',
          border: 'none',
          boxShadow: 'none',
          zIndex: 5,
        }}
      >
        {items.map((item) => {
          const isDragging = draggingItem && draggingItem.id === item.id;
          if (item.taken) return <div key={item.id} style={{ width: '74px', height: '74px' }} />;
          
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
                border: item.isRequired ? `2px solid var(--red)` : `2px solid var(--panel-dark)`,
                boxShadow: item.isRequired ? '0 0 10px rgba(180, 20, 20, 0.15)' : 'none',
                // Keep item centered on mouse pointer during drag
                transform: isDragging ? 'translate(-50%, -50%) scale(1.1)' : 'none',
              }}
            >
              <span className="drag-item-emoji">{item.emoji}</span>
              <span className="drag-item-label">{item.name}</span>
            </div>
          );
        })}
      </div>

      {/* Toast Feedback */}
      {toast && (
        <div 
          className="glass-panel"
          style={{
            position: 'absolute',
            top: '185px',
            left: '50%',
            transform: 'translateX(-50%)',
            padding: '8px 16px',
            borderRadius: '10px',
            border: '2px solid var(--green)',
            color: 'var(--text-dark)',
            fontSize: '0.85rem',
            fontWeight: 'bold',
            zIndex: 10,
          }}
        >
          {toast}
        </div>
      )}

      {/* Done button */}
      {done && (
        <button 
          className="btn-primary"
          onClick={() => onNext(hp, energy + 10)}
          style={{
            position: 'absolute',
            bottom: '210px',
            right: '40px',
            zIndex: 15,
            width: '190px',
            backgroundColor: 'var(--green)',
            borderColor: 'hsl(140, 55%, 35%)',
            boxShadow: '0 4px 0 hsl(140, 55%, 30%)',
            animation: 'fadeIn 0.5s ease',
          }}
        >
          Berangkat! ▶
        </button>
      )}
    </div>
  );
}
