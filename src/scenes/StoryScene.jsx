import React, { useState, useEffect } from 'react';
import Character from '../components/Character';
import StatusBar from '../components/StatusBar';

export default function StoryScene({ sceneData, char, scores, onChoiceSelected }) {
  const [typedText, setTypedText] = useState('');
  const [textFinished, setTextFinished] = useState(false);
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isNight, setIsNight] = useState(sceneData.bg === 'night_room');
  const [hoveredChoice, setHoveredChoice] = useState(null);

  useEffect(() => {
    setTypedText('');
    setTextFinished(false);
    setSelectedChoice(null);
    setShowFeedback(false);
    setIsNight(sceneData.bg === 'night_room');

    let index = 0;
    const dialog = sceneData.dialog;
    const interval = setInterval(() => {
      setTypedText((prev) => prev + dialog.charAt(index));
      index++;
      if (index >= dialog.length) {
        clearInterval(interval);
        setTextFinished(true);
      }
    }, 25);
    return () => clearInterval(interval);
  }, [sceneData]);

  const handleChoice = (choice) => {
    setSelectedChoice(choice);
    setShowFeedback(true);
  };

  const handleUnderstand = () => {
    onChoiceSelected(selectedChoice.good, selectedChoice.effect, selectedChoice.next);
  };

  // Theme tokens
  const theme = isNight ? {
    skyGrad: 'linear-gradient(180deg, hsl(230,35%,12%) 0%, hsl(220,25%,8%) 100%)',
    wallColor: 'hsl(220,20%,18%)',
    floorColor: 'hsl(220,15%,12%)',
    floorBorder: 'hsl(220,15%,20%)',
    windowBg: 'hsl(220,40%,14%)',
    blanketColor: 'hsl(255,45%,42%)',
    blanketStripe: 'hsl(255,45%,55%)',
    lampGlow: false,
    starOpacity: 1,
    dialogBg: 'rgba(15,20,40,0.88)',
    dialogBorder: 'rgba(120,140,255,0.3)',
    dialogText: '#E2E8F0',
    choiceBg: 'rgba(20,25,50,0.85)',
    choiceBorder: 'rgba(120,140,255,0.25)',
    choiceText: '#CBD5E1',
    choiceHoverBg: 'rgba(60,80,180,0.35)',
    choiceHoverBorder: 'rgba(140,160,255,0.7)',
    choiceNum: '#818CF8',
  } : {
    skyGrad: 'linear-gradient(180deg, hsl(200,70%,82%) 0%, hsl(37,80%,80%) 100%)',
    wallColor: 'hsl(37,55%,82%)',
    floorColor: 'hsl(25,30%,28%)',
    floorBorder: 'hsl(25,35%,40%)',
    windowBg: 'hsl(200,75%,85%)',
    blanketColor: 'hsl(140,42%,52%)',
    blanketStripe: 'hsl(140,42%,65%)',
    lampGlow: true,
    starOpacity: 0,
    dialogBg: 'rgba(255,252,245,0.92)',
    dialogBorder: 'rgba(200,170,130,0.5)',
    dialogText: '#3D2B1A',
    choiceBg: 'rgba(255,250,240,0.88)',
    choiceBorder: 'rgba(180,150,100,0.35)',
    choiceText: '#3D2B1A',
    choiceHoverBg: 'rgba(255,240,210,0.95)',
    choiceHoverBorder: 'rgba(220,38,38,0.5)',
    choiceNum: '#DC2626',
  };

  return (
    <div
      className="scene-container"
      style={{ background: theme.skyGrad, transition: 'background 1.2s ease', overflow: 'hidden' }}
    >
      {/* Stars (night only) */}
      {[
        [120,40],[200,25],[310,55],[450,20],[560,38],[680,15],[780,48],[870,30],
      ].map(([x,y], i) => (
        <div key={i} style={{
          position:'absolute', left:`${x}px`, top:`${y}px`,
          width: i%3===0?'3px':'2px', height: i%3===0?'3px':'2px',
          borderRadius:'50%', backgroundColor:'#fff',
          opacity: isNight ? (0.5 + (i%3)*0.2) : 0,
          transition:'opacity 1.2s ease',
          boxShadow: isNight ? '0 0 4px #fff' : 'none',
        }} />
      ))}

      {/* ─── ROOM WALL ─── */}
      <div style={{
        position:'absolute', top:0, left:0, right:0, bottom:'130px',
        backgroundColor: theme.wallColor,
        transition:'background-color 1.2s ease',
      }}>
        {/* Wall texture stripes */}
        <div style={{
          position:'absolute', inset:0,
          backgroundImage: isNight
            ? 'linear-gradient(180deg, rgba(255,255,255,0.02) 1px, transparent 1px)'
            : 'linear-gradient(180deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize:'100% 40px',
        }} />

        {/* ─── WINDOW ─── */}
        <div style={{
          position:'absolute', top:'30px', left:'80px',
          width:'120px', height:'130px',
          backgroundColor: theme.windowBg,
          border:'5px solid rgba(255,255,255,0.7)',
          borderRadius:'8px', overflow:'hidden',
          boxShadow: isNight
            ? '0 0 20px rgba(100,120,255,0.15), inset 0 0 10px rgba(0,0,50,0.3)'
            : '0 0 15px rgba(255,220,100,0.2), inset 0 0 8px rgba(200,230,255,0.2)',
          transition:'all 1.2s ease',
        }}>
          {/* Window cross bars */}
          <div style={{ position:'absolute', top:0, bottom:0, left:'50%', width:'4px', background:'rgba(255,255,255,0.6)', transform:'translateX(-50%)' }} />
          <div style={{ position:'absolute', left:0, right:0, top:'50%', height:'4px', background:'rgba(255,255,255,0.6)', transform:'translateY(-50%)' }} />

          {isNight ? (
            <>
              <div style={{ position:'absolute', top:'18px', right:'18px', width:'26px', height:'26px', borderRadius:'50%', backgroundColor:'#FFEAA7', boxShadow:'0 0 14px rgba(255,234,167,0.7)' }} />
              {[['15px','60px'],['50px','30px'],['80px','75px'],['30px','90px']].map(([l,t],i) => (
                <div key={i} style={{ position:'absolute', left:l, top:t, width:'2px', height:'2px', borderRadius:'50%', backgroundColor:'white', opacity:0.8 }} />
              ))}
            </>
          ) : (
            <>
              {/* Sun */}
              <div style={{ position:'absolute', top:'15px', right:'15px', width:'30px', height:'30px', borderRadius:'50%', backgroundColor:'#FFD700', boxShadow:'0 0 14px rgba(255,215,0,0.7)' }} />
              <div style={{ position:'absolute', top:'50px', left:'8px', width:'50px', height:'18px', backgroundColor:'white', borderRadius:'10px', opacity:0.85 }} />
              <div style={{ position:'absolute', top:'80px', left:'30px', width:'38px', height:'14px', backgroundColor:'white', borderRadius:'8px', opacity:0.7 }} />
            </>
          )}
        </div>

        {/* ─── NIGHTSTAND ─── */}
        <div style={{
          position:'absolute', bottom:'-40px', right:'100px',
          width:'90px', height:'100px',
          backgroundColor:'hsl(25,45%,32%)',
          borderTop:'6px solid hsl(25,45%,42%)',
          borderRadius:'8px 8px 0 0',
          boxShadow:'0 8px 20px rgba(0,0,0,0.25)',
        }}>
          {/* ARV bottle */}
          <div style={{
            position:'absolute', top:'-38px', left:'28px',
            width:'28px', height:'36px',
            backgroundColor:'white',
            border:'2.5px solid #aaa',
            borderRadius:'5px 5px 3px 3px',
            display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
            boxShadow:'0 2px 8px rgba(0,0,0,0.15)',
          }}>
            <div style={{ width:'100%', height:'7px', backgroundColor:'#DC2626' }} />
            <span style={{ fontSize:'0.42rem', fontWeight:900, color:'#333', marginTop:'2px' }}>ARV</span>
          </div>

          {/* Lamp */}
          <div style={{ position:'absolute', top:'-18px', right:'12px', width:'18px', height:'18px', backgroundColor:'#444', borderRadius:'4px 4px 0 0' }} />
          <div style={{
            position:'absolute', top:'-55px', right:'-5px',
            width:'50px', height:'50px', borderRadius:'50%',
            background: theme.lampGlow
              ? 'radial-gradient(circle, rgba(255,235,140,0.75) 0%, rgba(255,235,140,0) 70%)'
              : 'radial-gradient(circle, rgba(150,180,255,0.4) 0%, rgba(150,180,255,0) 70%)',
            animation:'pulseGlow 2s infinite alternate',
            opacity: isNight ? 0.6 : 0.9,
          }} />
        </div>
      </div>

      {/* ─── BED ─── */}
      <div style={{
        position:'absolute', bottom:'130px', left:'240px',
        width:'350px', height:'80px',
        backgroundColor:'hsl(25,40%,28%)',
        borderRadius:'14px 14px 0 0',
        boxShadow:'0 -6px 20px rgba(0,0,0,0.2)',
        transition:'all 1.2s ease',
      }}>
        {/* Headboard */}
        <div style={{
          position:'absolute', top:'-28px', left:0, right:0, height:'28px',
          backgroundColor:'hsl(25,40%,35%)',
          borderRadius:'12px 12px 0 0',
          borderBottom:'3px solid hsl(25,40,24%)',
        }} />
        {/* Blanket */}
        <div style={{
          position:'absolute', top:'6px', left:'12px', right:'12px', bottom:0,
          backgroundColor: theme.blanketColor,
          borderRadius:'10px 10px 0 0',
          borderTop:`4px solid ${theme.blanketStripe}`,
          transition:'background-color 1.2s ease',
          overflow:'hidden',
        }}>
          {/* Blanket stripes */}
          {[80,160,240].map(x => (
            <div key={x} style={{
              position:'absolute', top:0, bottom:0, left:`${x}px`, width:'16px',
              backgroundColor: theme.blanketStripe, opacity:0.35,
            }} />
          ))}
        </div>
        {/* Pillow */}
        <div style={{
          position:'absolute', top:'-14px', left:'24px',
          width:'90px', height:'34px',
          backgroundColor:'hsl(210,20%,94%)',
          borderRadius:'14px',
          border:'2px solid rgba(0,0,0,0.08)',
          boxShadow:'0 3px 8px rgba(0,0,0,0.1)',
        }} />
      </div>

      {/* ─── FLOOR ─── */}
      <div style={{
        position:'absolute', bottom:0, left:0, right:0, height:'130px',
        backgroundColor: theme.floorColor,
        borderTop:`7px solid ${theme.floorBorder}`,
        transition:'all 1.2s ease',
      }}>
        <div style={{
          width:'100%', height:'100%',
          backgroundImage:`linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px),
                           linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize:'80px 80px',
        }} />
      </div>

      {/* ─── CHARACTER ─── */}
      <div style={{ position:'absolute', bottom:'75px', left:'50%', transform:'translateX(-50%)', zIndex:6 }}>
        <Character name={char.name} gender={char.gender} mood={sceneData.mood} size={155} />
      </div>

      {/* ─── HUD ─── */}
      <StatusBar scores={scores} />

      {/* ─── DAY/NIGHT TOGGLE ─── */}
      <div style={{
        position:'absolute', top:'14px', right:'14px',
        display:'flex', alignItems:'center', gap:'8px',
        zIndex:20,
      }}>
        <span style={{ fontSize:'0.7rem', fontWeight:700, color: isNight ? 'rgba(200,210,255,0.7)' : 'rgba(100,60,20,0.6)', transition:'color 0.5s ease' }}>
          {isNight ? '🌙 Malam' : '☀️ Siang'}
        </span>
        <button
          onClick={() => setIsNight(n => !n)}
          title="Toggle Siang/Malam"
          style={{
            width:'62px', height:'32px',
            borderRadius:'16px',
            border:'none',
            cursor:'pointer',
            position:'relative',
            background: isNight
              ? 'linear-gradient(135deg, #1e2a6e, #2d3a8c)'
              : 'linear-gradient(135deg, #60a5fa, #38bdf8)',
            boxShadow: isNight
              ? '0 0 12px rgba(80,100,255,0.5), inset 0 1px 2px rgba(255,255,255,0.1)'
              : '0 0 12px rgba(96,165,250,0.5), inset 0 1px 2px rgba(255,255,255,0.3)',
            transition:'all 0.5s cubic-bezier(0.175,0.885,0.32,1.15)',
            padding:0,
          }}
        >
          {/* Stars/Sun decoration inside track */}
          {isNight ? (
            <>
              <span style={{ position:'absolute', left:'8px', top:'6px', fontSize:'0.5rem', opacity:0.7 }}>✦</span>
              <span style={{ position:'absolute', left:'14px', top:'16px', fontSize:'0.35rem', opacity:0.5 }}>✦</span>
            </>
          ) : (
            <span style={{ position:'absolute', right:'8px', top:'50%', transform:'translateY(-50%)', fontSize:'0.55rem', opacity:0.8 }}>✦</span>
          )}
          {/* Thumb */}
          <div style={{
            position:'absolute',
            top:'4px',
            left: isNight ? '33px' : '4px',
            width:'24px', height:'24px',
            borderRadius:'50%',
            backgroundColor:'white',
            boxShadow:'0 2px 8px rgba(0,0,0,0.3)',
            transition:'left 0.4s cubic-bezier(0.175,0.885,0.32,1.15)',
            display:'flex', alignItems:'center', justifyContent:'center',
            fontSize:'0.75rem',
          }}>
            {isNight ? '🌙' : '☀️'}
          </div>
        </button>
      </div>

      {/* ─── DIALOGUE BOX ─── */}
      <div style={{
        position:'absolute', top:'24px', left:'50%',
        transform:'translateX(-50%)',
        width:'68%', maxWidth:'580px',
        background: theme.dialogBg,
        backdropFilter:'blur(14px)',
        WebkitBackdropFilter:'blur(14px)',
        border:`2px solid ${theme.dialogBorder}`,
        borderRadius:'22px',
        padding:'14px 22px',
        zIndex:10,
        boxShadow: isNight
          ? '0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(120,140,255,0.1)'
          : '0 8px 28px rgba(0,0,0,0.1), 0 0 0 1px rgba(255,255,255,0.5)',
        transition:'all 1.2s ease',
      }}>
        {/* Character name chip */}
        <div style={{
          display:'inline-flex', alignItems:'center', gap:'5px',
          background: isNight ? 'rgba(100,120,255,0.2)' : 'rgba(220,38,38,0.1)',
          border: `1px solid ${isNight ? 'rgba(120,140,255,0.35)' : 'rgba(220,38,38,0.25)'}`,
          borderRadius:'20px', padding:'2px 10px',
          marginBottom:'7px',
        }}>
          <span style={{ fontSize:'0.7rem' }}>{char.gender === 'F' ? '👩' : '👦'}</span>
          <span style={{ fontSize:'0.65rem', fontWeight:800, color: isNight ? '#A5B4FC' : '#DC2626', letterSpacing:'0.5px' }}>
            {char.name}
          </span>
        </div>

        <p style={{
          fontSize:'0.95rem', fontWeight:500,
          lineHeight:'1.55', color: theme.dialogText,
          transition:'color 1.2s ease',
          minHeight:'40px',
        }}>
          {typedText}
          {!textFinished && (
            <span style={{
              display:'inline-block', width:'2px', height:'1em',
              backgroundColor: isNight ? '#818CF8' : '#DC2626',
              marginLeft:'2px', verticalAlign:'text-bottom',
              animation:'fadeIn 0.7s infinite alternate',
            }} />
          )}
        </p>
      </div>

      {/* ─── CHOICE BUTTONS ─── */}
      {textFinished && !showFeedback && (
        <div style={{
          position:'absolute', bottom:'16px', left:'30px', right:'30px',
          display:'flex', flexDirection:'column', gap:'10px', zIndex:10,
          animation:'scaleIn 0.4s cubic-bezier(0.175,0.885,0.32,1.15)',
        }}>
          {sceneData.choices.map((choice, i) => (
            <button
              key={i}
              onClick={() => handleChoice(choice)}
              onMouseEnter={() => setHoveredChoice(i)}
              onMouseLeave={() => setHoveredChoice(null)}
              style={{
                width:'100%',
                display:'flex', alignItems:'center', gap:'14px',
                padding:'13px 18px',
                background: hoveredChoice === i ? theme.choiceHoverBg : theme.choiceBg,
                backdropFilter:'blur(14px)',
                WebkitBackdropFilter:'blur(14px)',
                border:`2px solid ${hoveredChoice === i ? theme.choiceHoverBorder : theme.choiceBorder}`,
                borderRadius:'18px',
                cursor:'pointer',
                textAlign:'left',
                boxShadow: hoveredChoice === i
                  ? '0 8px 24px rgba(0,0,0,0.18)'
                  : '0 4px 14px rgba(0,0,0,0.1)',
                transform: hoveredChoice === i ? 'translateY(-2px) scale(1.01)' : 'translateY(0) scale(1)',
                transition:'all 0.2s cubic-bezier(0.175,0.885,0.32,1.15)',
              }}
            >
              {/* Number badge */}
              <div style={{
                width:'28px', height:'28px', borderRadius:'10px', flexShrink:0,
                background: hoveredChoice === i
                  ? (isNight ? '#6366F1' : '#DC2626')
                  : (isNight ? 'rgba(99,102,241,0.25)' : 'rgba(220,38,38,0.12)'),
                display:'flex', alignItems:'center', justifyContent:'center',
                fontSize:'0.75rem', fontWeight:900, color: hoveredChoice === i ? 'white' : theme.choiceNum,
                transition:'all 0.2s ease',
              }}>
                {i + 1}
              </div>
              <span style={{
                fontSize:'0.9rem', fontWeight:600,
                lineHeight:'1.45', color: theme.choiceText,
                transition:'color 0.3s ease',
              }}>
                {choice.text}
              </span>
              {/* Arrow */}
              <span style={{
                marginLeft:'auto', fontSize:'1rem', flexShrink:0,
                color: theme.choiceNum, opacity: hoveredChoice === i ? 1 : 0.3,
                transform: hoveredChoice === i ? 'translateX(3px)' : 'translateX(0)',
                transition:'all 0.2s ease',
              }}>➔</span>
            </button>
          ))}
        </div>
      )}

      {/* ─── FEEDBACK MODAL ─── */}
      {showFeedback && selectedChoice && (
        <div className="modal-overlay" style={{ zIndex:120 }}>
          <div style={{
            width:'520px',
            background: selectedChoice.good
              ? 'linear-gradient(160deg, #F0FDF4, #DCFCE7)'
              : 'linear-gradient(160deg, #FFF5F5, #FEE2E2)',
            border: `3px solid ${selectedChoice.good ? '#22C55E' : '#EF4444'}`,
            borderRadius:'28px',
            padding:'30px',
            display:'flex', flexDirection:'column', alignItems:'center',
            textAlign:'center',
            boxShadow:'0 25px 50px rgba(0,0,0,0.25)',
            animation:'scaleIn 0.35s cubic-bezier(0.175,0.885,0.32,1.15)',
          }}>
            {/* Result icon */}
            <div style={{
              width:'70px', height:'70px', borderRadius:'24px',
              background: selectedChoice.good
                ? 'linear-gradient(135deg, #22C55E, #16A34A)'
                : 'linear-gradient(135deg, #EF4444, #DC2626)',
              display:'flex', alignItems:'center', justifyContent:'center',
              fontSize:'2.4rem', marginBottom:'16px',
              boxShadow: selectedChoice.good
                ? '0 8px 20px rgba(34,197,94,0.35)'
                : '0 8px 20px rgba(239,68,68,0.35)',
            }}>
              {selectedChoice.good ? '✅' : '⚠️'}
            </div>

            <h3 style={{
              fontFamily:'var(--font-title)',
              fontSize:'1.5rem', fontWeight:800,
              color: selectedChoice.good ? '#15803D' : '#B91C1C',
              marginBottom:'10px',
            }}>
              {selectedChoice.good ? 'Keputusan Sangat Baik! 🎉' : 'Perhatian Kesehatan ⚠️'}
            </h3>

            <p style={{
              fontSize:'0.9rem', lineHeight:'1.6',
              color:'#374151', marginBottom:'20px', fontWeight:500,
            }}>
              {selectedChoice.feedback}
            </p>

            {/* Stat chips */}
            <div style={{ display:'flex', gap:'12px', marginBottom:'22px', flexWrap:'wrap', justifyContent:'center' }}>
              {selectedChoice.effect.hp !== 0 && (
                <div style={{
                  display:'flex', alignItems:'center', gap:'6px',
                  background: selectedChoice.effect.hp > 0 ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)',
                  border: `1.5px solid ${selectedChoice.effect.hp > 0 ? '#22C55E' : '#EF4444'}`,
                  borderRadius:'12px', padding:'6px 14px',
                }}>
                  <span>❤️</span>
                  <span style={{ fontSize:'0.9rem', fontWeight:800, color: selectedChoice.effect.hp > 0 ? '#15803D' : '#B91C1C' }}>
                    HP {selectedChoice.effect.hp > 0 ? `+${selectedChoice.effect.hp}` : selectedChoice.effect.hp}
                  </span>
                </div>
              )}
              {selectedChoice.effect.energy !== 0 && (
                <div style={{
                  display:'flex', alignItems:'center', gap:'6px',
                  background: selectedChoice.effect.energy > 0 ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)',
                  border: `1.5px solid ${selectedChoice.effect.energy > 0 ? '#22C55E' : '#EF4444'}`,
                  borderRadius:'12px', padding:'6px 14px',
                }}>
                  <span>⚡</span>
                  <span style={{ fontSize:'0.9rem', fontWeight:800, color: selectedChoice.effect.energy > 0 ? '#15803D' : '#B91C1C' }}>
                    Energi {selectedChoice.effect.energy > 0 ? `+${selectedChoice.effect.energy}` : selectedChoice.effect.energy}
                  </span>
                </div>
              )}
            </div>

            <button
              onClick={handleUnderstand}
              style={{
                display:'inline-flex', alignItems:'center', gap:'8px',
                background: selectedChoice.good
                  ? 'linear-gradient(135deg, #22C55E, #16A34A)'
                  : 'linear-gradient(135deg, #EF4444, #DC2626)',
                color:'white', border:'none', borderRadius:'16px',
                padding:'13px 36px', fontSize:'1rem', fontWeight:800,
                fontFamily:'var(--font-title)', cursor:'pointer',
                boxShadow: selectedChoice.good
                  ? '0 5px 0 #15803D, 0 8px 20px rgba(34,197,94,0.3)'
                  : '0 5px 0 #B91C1C, 0 8px 20px rgba(239,68,68,0.3)',
                transition:'all 0.15s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; }}
              onMouseDown={e => { e.currentTarget.style.transform = 'translateY(4px)'; }}
              onMouseUp={e => { e.currentTarget.style.transform = 'translateY(-2px)'; }}
            >
              Mengerti ✓
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
