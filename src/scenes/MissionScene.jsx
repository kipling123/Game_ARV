import React, { useState, useEffect, useRef } from 'react';
import Character from '../components/Character';
import StatusBar from '../components/StatusBar';

const MISSION_ITEMS = [
  { 
    name: 'ARV', 
    emoji: '💊', 
    worldX: 450, 
    col: 'hsl(0, 75%, 45%)',
    fact: 'Menjaga kedisiplinan minum obat ARV secara teratur sangat penting agar jumlah virus dalam tubuh (viral load) tetap rendah dan tidak terdeteksi.' 
  },
  { 
    name: 'Vitamin', 
    emoji: '🔵', 
    worldX: 850, 
    col: 'hsl(210, 75%, 50%)',
    fact: 'Konsumsi vitamin tambahan membantu memperkuat daya tahan tubuh alami Anda serta mendukung sistem kekebalan tubuh tetap prima.' 
  },
  { 
    name: 'Air Putih', 
    emoji: '💧', 
    worldX: 1250, 
    col: 'hsl(195, 80%, 55%)',
    fact: 'Hidrasi cairan yang cukup membantu memperlancar metabolisme ginjal dalam menyerap pengobatan harian tanpa membuat tubuh lelah.' 
  },
  { 
    name: 'Masker', 
    emoji: '😷', 
    worldX: 1650, 
    col: 'hsl(180, 20%, 80%)',
    fact: 'Mengenakan masker di tempat umum melindungi diri Anda dari paparan penyakit oportunistik seperti virus batuk, pilek, atau TBC.' 
  },
];

const LEVEL_WIDTH = 2100;
const VIEWPORT_WIDTH = 960;

export default function MissionScene({ char, hp, energy, onFinish }) {
  const [worldX, setWorldX] = useState(150); // player position in the scroll world
  const [score, setScore] = useState(0);
  const [collected, setCollected] = useState([]);
  const [activeFact, setActiveFact] = useState(null);
  const [showIntro, setShowIntro] = useState(true);
  const [movingLeft, setMovingLeft] = useState(false);
  const [movingRight, setMovingRight] = useState(false);
  const [items, setItems] = useState(MISSION_ITEMS.map(it => ({ ...it, collected: false })));
  const [animFrame, setAnimFrame] = useState(0);
  
  const moveSpeed = 6;
  const loopRef = useRef();

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (showIntro || activeFact) return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') setMovingLeft(true);
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') setMovingRight(true);
    };

    const handleKeyUp = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') setMovingLeft(false);
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') setMovingRight(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [showIntro, activeFact]);

  // Main game physics loop
  useEffect(() => {
    const tick = () => {
      setAnimFrame((prev) => prev + 1);

      if (!showIntro && !activeFact) {
        let dx = 0;
        if (movingLeft) dx -= moveSpeed;
        if (movingRight) dx += moveSpeed;

        if (dx !== 0) {
          setWorldX((prev) => {
            const nextX = prev + dx;
            return Math.max(80, Math.min(LEVEL_WIDTH - 80, nextX));
          });
        }
      }
      loopRef.current = requestAnimationFrame(tick);
    };

    loopRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(loopRef.current);
  }, [movingLeft, movingRight, showIntro, activeFact]);

  // Collision checks
  useEffect(() => {
    if (showIntro || activeFact) return;
    
    setItems((prevItems) => {
      return prevItems.map((item) => {
        if (!item.collected && Math.abs(worldX - item.worldX) < 40) {
          // Collected item!
          setActiveFact(item);
          setCollected((prev) => [...prev, item.name]);
          setScore((prev) => prev + 25);
          return { ...item, collected: true };
        }
        return item;
      });
    });
  }, [worldX, showIntro, activeFact]);

  const handleCloseFact = () => {
    setActiveFact(null);
  };

  const handleFinish = () => {
    // Finish level, apply bonuses
    const finalHp = Math.min(100, hp + 15);
    const finalEnergy = Math.min(100, energy + 10);
    onFinish(finalHp, finalEnergy, score);
  };

  // Parallax camera offset: scroll the world background relative to player
  // Keep the player centered at W/2, unless they are near the absolute edges (80 to LEVEL_WIDTH-80)
  const cameraX = Math.max(0, Math.min(LEVEL_WIDTH - VIEWPORT_WIDTH, worldX - VIEWPORT_WIDTH / 2));
  
  // Player screen X coordinate
  const playerScreenX = worldX - cameraX;

  const allCollected = collected.length === MISSION_ITEMS.length;

  return (
    <div 
      className="scene-container"
      style={{
        background: 'linear-gradient(180deg, hsl(43, 93%, 92%) 0%, hsl(37, 85%, 83%) 100%)',
        overflow: 'hidden',
      }}
    >
      <StatusBar hp={hp} energy={energy} score={score} />

      {/* PARALLAX WORLD CONTAINER */}
      <div 
        style={{
          width: `${LEVEL_WIDTH}px`,
          height: '100%',
          position: 'absolute',
          left: `-${cameraX}px`,
          top: '0',
          transition: 'transform 0.1s ease-out',
        }}
      >
        {/* Parallax Clouds */}
        <div style={{ position: 'absolute', top: '40px', left: '100px', width: '120px', height: '40px', backgroundColor: 'white', borderRadius: '20px', opacity: 0.8 }} />
        <div style={{ position: 'absolute', top: '70px', left: '600px', width: '150px', height: '50px', backgroundColor: 'white', borderRadius: '25px', opacity: 0.8 }} />
        <div style={{ position: 'absolute', top: '30px', left: '1100px', width: '110px', height: '36px', backgroundColor: 'white', borderRadius: '18px', opacity: 0.8 }} />
        <div style={{ position: 'absolute', top: '65px', left: '1500px', width: '140px', height: '46px', backgroundColor: 'white', borderRadius: '23px', opacity: 0.8 }} />

        {/* Decorative Background Buildings */}
        <div style={{ position: 'absolute', bottom: '160px', left: '200px', width: '120px', height: '180px', backgroundColor: 'hsl(37, 45%, 72%)', border: '3px solid hsl(25, 45%, 35%)', borderRadius: '8px' }} />
        <div style={{ position: 'absolute', bottom: '160px', left: '500px', width: '160px', height: '220px', backgroundColor: 'hsl(25, 45%, 68%)', border: '3px solid hsl(25, 45%, 35%)', borderRadius: '8px' }} />
        <div style={{ position: 'absolute', bottom: '160px', left: '1000px', width: '130px', height: '200px', backgroundColor: 'hsl(37, 45%, 72%)', border: '3px solid hsl(25, 45%, 35%)', borderRadius: '8px' }} />

        {/* Educational Info Signpost */}
        <div 
          style={{
            position: 'absolute',
            bottom: '160px',
            left: '280px',
            width: '160px',
            height: '80px',
            backgroundColor: 'var(--panel)',
            border: '3px solid var(--panel-dark)',
            borderRadius: '12px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            padding: '6px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.05)',
            zIndex: 4,
          }}
        >
          <span style={{ fontSize: '0.62rem', fontWeight: 'bold', color: 'var(--text-dark)' }}>
            🏃‍♂️ AKTIF BERGERAK JAGA IMUN!
          </span>
        </div>
        <div style={{ position: 'absolute', bottom: '160px', left: '350px', width: '8px', height: '30px', backgroundColor: 'var(--panel-dark)', zIndex: 3 }} />

        {/* TARGET CLINIC BUILDING (at the end of world) */}
        <div 
          style={{
            position: 'absolute',
            bottom: '160px',
            right: '80px',
            width: '260px',
            height: '220px',
            backgroundColor: 'var(--white)',
            border: '4px solid var(--panel-dark)',
            borderRadius: '16px 16px 0 0',
            boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
            zIndex: 4,
          }}
        >
          {/* Clinic Roof */}
          <div 
            style={{
              position: 'absolute',
              top: '-40px',
              left: '-20px',
              width: '300px',
              height: '40px',
              backgroundColor: 'hsl(25, 45%, 35%)',
              borderBottom: '4px solid var(--panel-dark)',
              clipPath: 'polygon(10% 0%, 90% 0%, 100% 100%, 0% 100%)',
            }}
          />
          
          {/* Clinic Green Cross Sign */}
          <div 
            style={{
              position: 'absolute',
              top: '30px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '60px',
              height: '60px',
              backgroundColor: '#EAEAEA',
              border: '3px solid var(--panel-dark)',
              borderRadius: '8px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {/* Green cross cross-paths */}
            <div style={{ position: 'absolute', width: '30px', height: '10px', backgroundColor: 'var(--green)' }} />
            <div style={{ position: 'absolute', width: '10px', height: '30px', backgroundColor: 'var(--green)' }} />
          </div>

          <h4 style={{ position: 'absolute', top: '105px', width: '100%', textAlign: 'center', fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--text-dark)' }}>KLINIK KESEHATAN</h4>

          {/* Door */}
          <div 
            style={{
              position: 'absolute',
              bottom: '0',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '65px',
              height: '70px',
              backgroundColor: 'hsl(25, 40%, 40%)',
              border: '3px solid var(--panel-dark)',
              borderRadius: '12px 12px 0 0',
            }}
          />
        </div>

        {/* Level Path / Concrete Walkway */}
        <div 
          style={{
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '100%',
            height: '160px',
            backgroundColor: 'hsl(37, 45%, 70%)',
            borderTop: '8px solid hsl(37, 45%, 55%)',
            boxShadow: 'inset 0 10px 15px rgba(0,0,0,0.1)',
            zIndex: 2,
          }}
        >
          {/* Sidewalk border lines */}
          <div 
            style={{
              width: '100%',
              height: '10px',
              backgroundColor: 'hsl(37, 45%, 55%)',
              backgroundImage: 'linear-gradient(90deg, #fff 50%, transparent 50%)',
              backgroundSize: '100px 100%',
            }}
          />
        </div>

        {/* SPAWNED ITEMS */}
        {items.map((item, index) => {
          if (item.collected) return null;
          return (
            <div
              key={index}
              className="collectable-item"
              style={{
                left: `${item.worldX}px`,
                animationDelay: `${index * 0.4}s`,
                zIndex: 5,
              }}
            >
              <div className="collectable-glow" />
              <div 
                style={{
                  width: '45px',
                  height: '45px',
                  borderRadius: '50%',
                  backgroundColor: item.col,
                  border: '3px solid white',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  fontSize: '1.4rem',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
                }}
              >
                {item.emoji}
              </div>
              <span 
                style={{ 
                  marginTop: '8px', 
                  fontSize: '0.65rem', 
                  fontWeight: 'bold', 
                  backgroundColor: 'rgba(0,0,0,0.6)', 
                  color: 'white', 
                  padding: '2px 8px', 
                  borderRadius: '10px' 
                }}
              >
                {item.name}
              </span>
            </div>
          );
        })}
      </div>

      {/* CHARACTER (stays centered or tracks screenspace) */}
      <div 
        style={{ 
          position: 'absolute', 
          bottom: '100px', 
          left: `${playerScreenX}px`,
          transform: 'translateX(-50%)',
          zIndex: 6,
        }}
      >
        <Character 
          name={char.name} 
          gender={char.gender} 
          mood={activeFact ? 'excited' : (movingLeft || movingRight) ? 'normal' : 'happy'} 
          isWalking={!showIntro && !activeFact && (movingLeft || movingRight)} 
          size={140} 
        />
      </div>

      {/* VIRTUAL JOYSTICK FOR TOUCH SCREEN (at bottom left) */}
      {!showIntro && !activeFact && (
        <div className="joystick-container">
          <div 
            className="virtual-btn"
            onPointerDown={() => setMovingLeft(true)}
            onPointerUp={() => setMovingLeft(false)}
            onPointerLeave={() => setMovingLeft(false)}
          >
            ◀
          </div>
          <div 
            className="virtual-btn"
            onPointerDown={() => setMovingRight(true)}
            onPointerUp={() => setMovingRight(false)}
            onPointerLeave={() => setMovingRight(false)}
          >
            ▶
          </div>
        </div>
      )}

      {/* Virtual instructions label */}
      {!showIntro && !activeFact && (
        <p 
          style={{ 
            position: 'absolute', 
            bottom: '20px', 
            left: '180px', 
            fontSize: '0.75rem', 
            fontWeight: 'bold', 
            color: 'var(--text-dark)', 
            opacity: 0.65 
          }}
        >
          Gunakan tombol di layar atau tombol arah Keyboard (A / D) untuk bergerak
        </p>
      )}

      {/* INTRO SCREEN POPUP */}
      {showIntro && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ width: '480px' }}>
            <span style={{ fontSize: '3rem', marginBottom: '10px' }}>🏃‍♂️</span>
            <h2 style={{ fontFamily: 'var(--font-title)', color: 'var(--red)', marginBottom: '10px' }}>Misi Hari Ini</h2>
            <p style={{ fontSize: '0.88rem', lineHeight: '1.5', color: 'var(--text-dark)', marginBottom: '22px', fontWeight: 500 }}>
              Antarkan {char.name} ke Klinik untuk pemeriksaan rutin! Di sepanjang jalan, kumpulkan perlengkapan harian (ARV, Vitamin, Air, Masker) untuk menopang ketahanan tubuhnya!
            </p>
            <button className="btn-primary" onClick={() => setShowIntro(false)}>
              Mulai Misi!
            </button>
          </div>
        </div>
      )}

      {/* DYNAMIC FACT POPUP MODAL */}
      {activeFact && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ width: '540px' }}>
            <div 
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                backgroundColor: 'var(--gold)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                fontSize: '2.5rem',
                marginBottom: '14px',
                boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
                animation: 'pulseGlow 2s infinite alternate',
              }}
            >
              💡
            </div>
            
            <h3 
              style={{ 
                fontFamily: 'var(--font-title)', 
                fontSize: '1.3rem', 
                color: 'var(--text-dark)',
                marginBottom: '8px'
              }}
            >
              Tahukah Kamu? ({activeFact.emoji} {activeFact.name})
            </h3>

            <p 
              style={{ 
                fontSize: '0.88rem', 
                lineHeight: '1.55', 
                color: 'var(--text-dark)', 
                marginBottom: '20px',
                fontWeight: 500,
              }}
            >
              {activeFact.fact}
            </p>

            <button 
              className="btn-primary" 
              style={{ 
                background: 'var(--green)', 
                borderColor: 'hsl(140, 55%, 35%)', 
                boxShadow: '0 4px 0 hsl(140, 55%, 30%)',
                width: '150px' 
              }}
              onClick={handleCloseFact}
            >
              Mengerti!
            </button>
          </div>
        </div>
      )}

      {/* FINISH LEVEL BUTTON (Only appears when clinic is reached or all items collected) */}
      {allCollected && !activeFact && (
        <button
          className="btn-primary"
          onClick={handleFinish}
          style={{
            position: 'absolute',
            bottom: '24px',
            right: '24px',
            zIndex: 15,
            width: '180px',
            backgroundColor: 'var(--green)',
            borderColor: 'hsl(140, 55%, 35%)',
            boxShadow: '0 4px 0 hsl(140, 55%, 30%)',
            animation: 'fadeIn 0.5s ease',
          }}
        >
          Masuk Klinik 🏥
        </button>
      )}
    </div>
  );
}
