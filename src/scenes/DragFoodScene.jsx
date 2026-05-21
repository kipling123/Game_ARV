import React, { useState, useRef, useEffect } from 'react';
import Character from '../components/Character';
import StatusBar from '../components/StatusBar';
import ParticleEffect from '../components/ParticleEffect';

const FOOD_ITEMS = [
  { name: 'Apel', emoji: '🍎', col: 'hsl(0, 70%, 50%)', isRequired: false },
  { name: 'Pisang', emoji: '🍌', col: 'hsl(48, 90%, 55%)', isRequired: false },
  { name: 'Roti', emoji: '🍞', col: 'hsl(30, 60%, 60%)', isRequired: false },
  { name: 'Jeruk', emoji: '🍊', col: 'hsl(28, 90%, 55%)', isRequired: false },
  { name: 'ARV', emoji: '💊', col: 'hsl(0, 75%, 45%)', isRequired: true },
  { name: 'Air Putih', emoji: '💧', col: 'hsl(195, 80%, 55%)', isRequired: true },
];

export default function DragFoodScene({ char, hp, energy, onNext }) {
  const [items, setItems] = useState([]);
  const [consumed, setConsumed] = useState([]);
  const [draggingItem, setDraggingItem] = useState(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [dragPos, setDragPos] = useState({ x: 0, y: 0 });
  const [toast, setToast] = useState('');
  const [done, setDone] = useState(false);
  const [particles, setParticles] = useState([]);
  const [isNearMouth, setIsNearMouth] = useState(false);
  const screenRef = useRef(null);

  // Initialize items positions
  useEffect(() => {
    const list = FOOD_ITEMS.map((item, index) => {
      // Calculate layout slots at bottom
      const x = 110 + index * 145;
      const y = 430;
      return {
        ...item,
        id: index,
        x,
        y,
        ox: x,
        oy: y,
        consumed: false,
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

    // Cleanup particles
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !newParticles.includes(p)));
    }, 1200);
  };

  const handlePointerDown = (item, e) => {
    if (done || item.consumed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const parentRect = screenRef.current.getBoundingClientRect();
    
    // Track offset of click inside the bubble relative to parent coordinate space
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

    // Check collision with mouth target: center around X=480, Y=255
    const mouthX = 480;
    const mouthY = 230;
    const dist = Math.hypot(newX - mouthX, newY - mouthY);
    setIsNearMouth(dist < 55);
  };

  const handlePointerUp = (item, e) => {
    if (!draggingItem) return;
    e.currentTarget.releasePointerCapture(e.pointerId);

    const mouthX = 480;
    const mouthY = 230;
    const dist = Math.hypot(dragPos.x - mouthX, dragPos.y - mouthY);

    if (dist < 55) {
      // Consume item!
      triggerParticles(mouthX, mouthY);
      setConsumed((prev) => [...prev, item.name]);
      setItems((prev) =>
        prev.map((it) => (it.id === item.id ? { ...it, consumed: true } : it))
      );
      setToast(`${item.name} dikonsumsi! ${item.isRequired ? '✨' : '😋'}`);
      setTimeout(() => setToast(''), 2000);

      // Check required items: "ARV" and "Air Putih"
      const currentConsumed = [...consumed, item.name];
      const hasARV = currentConsumed.includes('ARV');
      const hasWater = currentConsumed.includes('Air Putih');

      if (hasARV && hasWater) {
        setDone(true);
      }
    }

    setDraggingItem(null);
    setIsNearMouth(false);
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

      {/* Particles */}
      <ParticleEffect particles={particles} />

      {/* Wall Calendar Decoration */}
      <div 
        style={{
          position: 'absolute',
          top: '20px',
          right: '50px',
          width: '100px',
          height: '80px',
          backgroundColor: 'white',
          border: '2px solid var(--panel-dark)',
          borderRadius: '8px',
          boxShadow: '0 4px 8px rgba(0,0,0,0.05)',
          overflow: 'hidden',
          textAlign: 'center',
          pointerEvents: 'none',
        }}
      >
        <div style={{ backgroundColor: 'var(--red)', color: 'white', fontSize: '0.65rem', fontWeight: 'bold', padding: '2px 0' }}>JUNI</div>
        <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-dark)', marginTop: '4px' }}>15</div>
        <div style={{ fontSize: '0.55rem', color: 'var(--gray)', fontWeight: 'bold' }}>RABU</div>
      </div>

      {/* Wooden Desk / Table Overlay */}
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

      {/* Window */}
      <div 
        style={{
          position: 'absolute',
          top: '30px',
          left: '50px',
          width: '120px',
          height: '130px',
          backgroundColor: 'hsl(200, 80%, 80%)',
          border: '4px solid white',
          borderRadius: '8px',
          pointerEvents: 'none',
        }}
      >
        <div style={{ position: 'absolute', top: '25px', left: '15px', width: '35px', height: '14px', backgroundColor: 'white', borderRadius: '8px', opacity: 0.8 }} />
      </div>

      {/* CHARACTER */}
      <div style={{ position: 'absolute', bottom: '105px', left: '50%', transform: 'translateX(-50%)', zIndex: 3 }}>
        <Character 
          name={char.name} 
          gender={char.gender} 
          mood={isNearMouth ? 'eating' : 'normal'} 
          size={160} 
          glow={isNearMouth}
        />
      </div>

      {/* Instruction Overlay */}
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
          💡 Seret <span style={{ color: 'var(--red)' }}>ARV 💊</span> dan <span style={{ color: 'var(--green)' }}>Air Putih 💧</span> ke mulut {char.name} untuk konsumsi sarapan sehat!
        </p>
      </div>

      {/* Items Container at bottom table */}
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
          if (item.consumed) return <div key={item.id} style={{ width: '74px', height: '74px' }} />;
          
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
                // Keep item strictly anchored to pointer center when dragging
                transform: isDragging ? 'translate(-50%, -50%) scale(1.1)' : 'none',
              }}
            >
              <span className="drag-item-emoji">{item.emoji}</span>
              <span className="drag-item-label">{item.name}</span>
            </div>
          );
        })}
      </div>

      {/* Consumed status checklist */}
      <div 
        style={{
          position: 'absolute',
          top: '20px',
          left: '260px',
          display: 'flex',
          gap: '12px',
          zIndex: 8,
        }}
      >
        <div 
          style={{ 
            fontSize: '0.8rem', 
            fontWeight: 'bold', 
            backgroundColor: consumed.includes('ARV') ? 'var(--green)' : 'rgba(0,0,0,0.1)', 
            color: consumed.includes('ARV') ? 'white' : 'var(--text-dark)',
            padding: '4px 10px',
            borderRadius: '10px',
            transition: 'all 0.3s ease',
          }}
        >
          {consumed.includes('ARV') ? '✓ ARV Diminum' : '□ Minum ARV'}
        </div>
        <div 
          style={{ 
            fontSize: '0.8rem', 
            fontWeight: 'bold', 
            backgroundColor: consumed.includes('Air Putih') ? 'var(--green)' : 'rgba(0,0,0,0.1)', 
            color: consumed.includes('Air Putih') ? 'white' : 'var(--text-dark)',
            padding: '4px 10px',
            borderRadius: '10px',
            transition: 'all 0.3s ease',
          }}
        >
          {consumed.includes('Air Putih') ? '✓ Air Putih Diminum' : '□ Minum Air Putih'}
        </div>
      </div>

      {/* Feedback Toast */}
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

      {/* Next scene button */}
      {done && (
        <button 
          className="btn-primary"
          onClick={() => onNext(hp + 10, energy + 5)}
          style={{
            position: 'absolute',
            bottom: '210px',
            right: '40px',
            zIndex: 15,
            width: '160px',
            backgroundColor: 'var(--green)',
            borderColor: 'hsl(140, 55%, 35%)',
            boxShadow: '0 4px 0 hsl(140, 55%, 30%)',
            animation: 'fadeIn 0.5s ease',
          }}
        >
          Lanjut ▶
        </button>
      )}
    </div>
  );
}
