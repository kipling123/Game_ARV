import React, { useState, useEffect } from 'react';
import Character from '../components/Character';
import Doctor from '../components/Doctor';
import StatusBar from '../components/StatusBar';

function buildDialogue(char, avgScore) {
  const lines = [
    {
      speaker: 'doctor',
      name: 'Dr. Anita',
      emoji: '👩‍⚕️',
      text: `Selamat datang di Klinik Kesehatan, ${char.name}! Saya Dr. Anita. Hari ini kita akan cek kondisi kesehatanmu secara menyeluruh ya.`,
    },
    {
      speaker: 'doctor',
      name: 'Dr. Anita',
      emoji: '👩‍⚕️',
      text: 'Baik, saya periksa dulu… *membuka rekam medis* Hmm, mari kita lihat hasil pemeriksaanmu.',
    },
  ];

  if (avgScore >= 70) {
    lines.push(
      {
        speaker: 'doctor',
        name: 'Dr. Anita',
        emoji: '👩‍⚕️',
        text: `Luar biasa! Skor kesehatanmu ${avgScore}/100. Kedisiplinan minum ARV, pola hidup sehat, dan keseimbangan hidup sosial-spiritualmu sudah mencerminkan hasil yang sempurna!`,
      },
      {
        speaker: 'patient',
        name: char.name,
        emoji: char.gender === 'F' ? '👩' : '👦',
        text: 'Terima kasih, Dok! Perjalanan ini mengajarkan saya bahwa kesehatan itu bukan hanya fisik, tapi juga pikiran dan hubungan dengan orang lain.',
      },
      {
        speaker: 'doctor',
        name: 'Dr. Anita',
        emoji: '👩‍⚕️',
        text: `Tepat sekali! Itulah WHOQOL-HIV BREF. Kamu telah memahami bahwa kualitas hidup yang baik membutuhkan keseimbangan sempurna. Pertahankan ya! Sampai jumpa di kontrol berikutnya! 💚`,
      },
    );
  } else if (avgScore >= 50) {
    lines.push(
      {
        speaker: 'doctor',
        name: 'Dr. Anita',
        emoji: '👩‍⚕️',
        text: `Skor kesehatanmu ${avgScore}/100 — cukup baik, tapi masih banyak ruang untuk perbaikan. Bagaimana dengan keseimbangan antara kesehatan fisik, mental, sosial, dan spiritualmu?`,
      },
      {
        speaker: 'patient',
        name: char.name,
        emoji: char.gender === 'F' ? '👩' : '👦',
        text: 'Saya akan lebih perhatian pada semua aspek itu, Dok. Saya mengerti sekarang.',
      },
      {
        speaker: 'doctor',
        name: 'Dr. Anita',
        emoji: '👩‍⚕️',
        text: 'Itu semangat yang tepat! Ingat: Tubuh & Kemandirian, Hubungan Sosial, dan Kedamaian Pikiran — ketiga pilar itu sama pentingnya. Jangan ragu datang lagi kalau ada keluhan.',
      },
    );
  } else {
    lines.push(
      {
        speaker: 'doctor',
        name: 'Dr. Anita',
        emoji: '👩‍⚕️',
        text: `Hmm, skor kesehatanmu ${avgScore}/100 — perlu perhatian ekstra. Saya khawatir kamu mungkin mengabaikan beberapa aspek penting dalam hidupmu.`,
      },
      {
        speaker: 'patient',
        name: char.name,
        emoji: char.gender === 'F' ? '👩' : '👦',
        text: 'Maaf, Dok… saya merasa kewalahan menghadapi semua ini. Kadang saya fokus pada satu aspek saja.',
      },
      {
        speaker: 'doctor',
        name: 'Dr. Anita',
        emoji: '👩‍⚕️',
        text: `Tidak apa-apa. Perjalanan menuju kualitas hidup yang baik memang panjang. Mari kita fokus pada tiga pilar: kesehatan tubuh & kemandirian, hubungan sosial yang baik, dan kedamaian pikiran. Kamu pasti bisa! 🤝`,
      },
    );
  }

  return lines;
}

export default function ClinicScene({ 
  char, 
  physical = 50,
  psychological = 50,
  independence = 50,
  social = 50,
  environment = 50,
  srpb = 50,
  general = 50,
  onComplete 
}) {
  // Calculate average for overall health assessment
  const avgScore = Math.round((physical + psychological + independence + social + environment + srpb + general) / 7);
  
  const dialogue = buildDialogue(char, avgScore);
  const [step, setStep] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [textDone, setTextDone] = useState(false);

  const current = dialogue[step];
  const isDoctorTurn = current?.speaker === 'doctor';
  const isLastStep = step >= dialogue.length - 1;
  const accent = char.accent || '#3B82F6';

  useEffect(() => {
    setTypedText('');
    setTextDone(false);
    const full = current?.text ?? '';
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setTypedText(full.slice(0, i));
      if (i >= full.length) {
        clearInterval(timer);
        setTextDone(true);
      }
    }, 22);
    return () => clearInterval(timer);
  }, [step, current?.text]);

  const handleNext = () => {
    if (!textDone) {
      setTypedText(current.text);
      setTextDone(true);
      return;
    }
    if (isLastStep) {
      onComplete();
    } else {
      setStep((s) => s + 1);
    }
  };

  return (
    <div
      className="scene-container clinic-scene"
      style={{
        background: 'linear-gradient(180deg, hsl(200, 60%, 92%) 0%, hsl(160, 40%, 88%) 100%)',
        overflow: 'hidden',
      }}
    >
      <StatusBar scores={{ physical, psychological, independence, social, environment, srpb, general }} />

      <div className="clinic-room">
        <div className="clinic-wall" />
        <div className="clinic-cross-sign">
          <div className="clinic-cross-h" />
          <div className="clinic-cross-v" />
        </div>
        <h3 className="clinic-title">KLINIK KESEHATAN</h3>
        <div className="clinic-floor" />
        <div className="clinic-desk" />
      </div>

      <div className="clinic-characters">
        <div className={`clinic-doctor-slot ${isDoctorTurn ? 'clinic-active-speaker' : ''}`}>
          <Doctor size={150} speaking={isDoctorTurn && textDone} />
        </div>
        <div className={`clinic-patient-slot ${!isDoctorTurn ? 'clinic-active-speaker' : ''}`}>
          <Character
            name={char.name}
            gender={char.gender}
            mood={!isDoctorTurn ? 'excited' : (isLastStep && textDone) ? 'excited' : 'normal'}
            size={140}
          />
        </div>
      </div>

      <div className="glass-panel clinic-dialogue">
        <div
          className="clinic-speaker-chip"
          style={{
            background: isDoctorTurn ? 'rgba(34, 139, 90, 0.12)' : `${accent}18`,
            borderColor: isDoctorTurn ? 'rgba(34, 139, 90, 0.35)' : `${accent}40`,
          }}
        >
          <span>{current.emoji}</span>
          <span style={{ color: isDoctorTurn ? '#15803D' : accent }}>{current.name}</span>
          {isDoctorTurn && <span className="clinic-badge">Dokter</span>}
        </div>

        <p className="clinic-dialogue-text">
          {typedText}
          {!textDone && <span className="clinic-cursor" />}
        </p>

        <button type="button" className="btn-primary clinic-next-btn" onClick={handleNext}>
          {!textDone ? 'Lewati ▶' : isLastStep ? 'Lihat Hasil ✓' : 'Lanjut ▶'}
        </button>
      </div>

      <div className="clinic-progress">
        {dialogue.map((_, i) => (
          <div key={i} className={`clinic-dot ${i <= step ? 'active' : ''}`} />
        ))}
      </div>
    </div>
  );
}