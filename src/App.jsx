import React, { useState } from 'react';
import './App.css';
import MobileFrame from './components/MobileFrame';
import MenuScene from './scenes/MenuScene';
import CharSelectScene from './scenes/CharSelectScene';
import StoryScene from './scenes/StoryScene';
import LevelDragScene from './scenes/LevelDragScene';
import ClinicScene from './scenes/ClinicScene';
import ResultScene from './scenes/ResultScene';

const STORY_DATA = {
  L1_1: {
    id: 'l1_1',
    bg: 'morning_room',
    mood: 'tired',
    dialog: 'Huft… waktunya minum ARV, tubuhku lemas dan ada sedikit mual.',
    choices: [
      {
        text: '1. Bangun, sarapan sedikit, lalu minum ARV tepat waktu.',
        good: true,
        feedback: 'Pilihan tepat! Sarapan sedikit dan minum ARV tepat waktu membantumu tetap sehat dan berenergi!',
        effect: { physical: 20, general: 10 },
        next: 'STORY_L1_2',
      },
      {
        text: '2. Memilih tidur lagi dan melewatkan dosis obat hari ini karena malas.',
        good: false,
        feedback: 'Melewatkan dosis ARV membuat virus bisa berkembang biak kembali dan menurunkan energimu secara drastis dalam jangka panjang! (Domain Fisik)',
        effect: { physical: -20, general: -10 },
        next: 'STORY_L1_2',
      },
    ],
  },
  L1_2: {
    id: 'l1_2',
    bg: 'morning_room',
    mood: 'sad',
    dialog: 'Sekarang waktunya berangkat beraktivitas, tapi aku merasa kurang percaya diri…',
    choices: [
      {
        text: '1. Tetap berangkat menggunakan transportasi umum, melatih mobilitas diri.',
        good: true,
        feedback: 'Luar biasa! Menjaga kemandirian dan tetap produktif bekerja sangat memengaruhi kepuasan hidupmu secara keseluruhan.',
        effect: { independence: 20, general: 10 },
        next: 'DRAG_L1',
      },
      {
        text: '2. Memutuskan bolos kerja dan meminta orang lain membelikan kebutuhanku.',
        good: false,
        feedback: 'Menjaga kemandirian dan produktivitas memengaruhi kepuasan hidupmu. Jangan menyerah pada rasa malas! (Domain Kemandirian)',
        effect: { independence: -20, general: -10 },
        next: 'DRAG_L1',
      },
    ],
  },
  L2_1: {
    id: 'l2_1',
    bg: 'day_room',
    mood: 'sad',
    dialog: 'Di tempat kerja, ada yang membicarakan rumor soal HIV dengan nada diskriminatif…',
    choices: [
      {
        text: '1. Tetap tenang, alihkan obrolan, dan cari teman dekat untuk bercerita nanti.',
        good: true,
        feedback: 'Langkah bijak! Menjaga ketenangan dan mengandalkan support system membantumu mengatasi stigma.',
        effect: { social: 25, environment: 5 },
        next: 'STORY_L2_2',
      },
      {
        text: '2. Langsung pulang, menangis, dan memutus kontak dengan teman-teman.',
        good: false,
        feedback: 'Stigma memang menyakitkan, tetapi menarik diri sepenuhnya akan menghilangkan dukungan sosial yang sangat kamu butuhkan untuk bertahan! (Domain Sosial)',
        effect: { social: -25, environment: -5 },
        next: 'STORY_L2_2',
      },
    ],
  },
  L2_2: {
    id: 'l2_2',
    bg: 'day_room',
    mood: 'normal',
    dialog: 'Ada brosur seminar kesehatan gratis di dekat RS, haruskah aku datang mencari informasi?',
    choices: [
      {
        text: '1. Datang ke seminar untuk mencari informasi valid dan memeriksa kesehatan.',
        good: true,
        feedback: 'Bagus sekali! Akses informasi dan fasilitas kesehatan resmi menjauhkanmu dari kecemasan yang tak perlu.',
        effect: { environment: 25, social: 5 },
        next: 'DRAG_L2',
      },
      {
        text: '2. Abaikan saja dan cari gejalanya di medsos yang belum tentu akurat.',
        good: false,
        feedback: 'Hati-hati! Memanfaatkan akses layanan kesehatan resmi & informasi benar menjauhkanmu dari kecemasan yang tidak perlu! (Domain Lingkungan)',
        effect: { environment: -25, social: -5 },
        next: 'DRAG_L2',
      },
    ],
  },
  L3_1: {
    id: 'l3_1',
    bg: 'night_room',
    mood: 'sad',
    dialog: 'Melihat ke cermin sebelum tidur, aku kadang meratapi tubuhku dan merasa bersalah atas masa laluku.',
    choices: [
      {
        text: '1. Meditasi/berdoa, memaafkan diri, dan fokus pada hal yang masih bisa diubah.',
        good: true,
        feedback: 'Sangat menyentuh! Memaafkan diri dan menerima kondisi saat ini adalah langkah pertama menuju kesembuhan mental.',
        effect: { psychological: 25, srpb: 10 },
        next: 'STORY_L3_2',
      },
      {
        text: '2. Terlarut dalam rasa bersalah (self-blame), menganggap ini akhir segalanya.',
        good: false,
        feedback: 'Menyalahkan diri tidak akan mengubah apapun. Memaafkan diri adalah kunci kedamaian batin. (Domain Psikologis & Keyakinan)',
        effect: { psychological: -25, srpb: -10 },
        next: 'STORY_L3_2',
      },
    ],
  },
  L3_2: {
    id: 'l3_2',
    bg: 'night_room',
    mood: 'tired',
    dialog: 'Pikiran cemas datang: Apakah aku bisa punya keluarga dan masa depan yang panjang?',
    choices: [
      {
        text: '1. Buka jurnal, tulis rencana masa depan, tanamkan bahwa ODHIV bisa hidup normal.',
        good: true,
        feedback: 'Pikiran yang luar biasa! Dengan sains medis modern, kamu punya harapan hidup yang sama untuk mewujudkan cita-cita.',
        effect: { srpb: 25, psychological: 10 },
        next: 'DRAG_L3',
      },
      {
        text: '2. Menyerah pada impian, batalkan rencana karena merasa usia tak lama lagi.',
        good: false,
        feedback: 'HIV bukan lagi vonis mati! Kehilangan harapan hanya akan melemahkan kualitas hidupmu. (Domain Spiritualitas/Harapan)',
        effect: { srpb: -25, psychological: -10 },
        next: 'DRAG_L3',
      },
    ],
  },
};

export default function App() {
  const [scene, setScene] = useState('MENU');
  const [char, setChar] = useState(null);
  const [scores, setScores] = useState({
    general: 50,
    physical: 50,
    psychological: 50,
    independence: 50,
    social: 50,
    environment: 50,
    srpb: 50,
  });

  const resetGame = () => {
    setScores({
      general: 50,
      physical: 50,
      psychological: 50,
      independence: 50,
      social: 50,
      environment: 50,
      srpb: 50,
    });
    setChar(null);
    setScene('MENU');
  };

  const handleStartGame = () => {
    setScene('CHAR_SELECT');
  };

  const handleSelectChar = (selectedChar) => {
    setChar(selectedChar);
    setScene('STORY_L1_1');
  };

  const applyScoreEffect = (effect) => {
    setScores((prev) => {
      const newScores = { ...prev };
      Object.keys(effect).forEach((key) => {
        if (newScores[key] !== undefined) {
          newScores[key] = Math.max(0, Math.min(100, newScores[key] + effect[key]));
        }
      });
      return newScores;
    });
  };

  const handleChoiceSelected = (good, effect, nextScene) => {
    applyScoreEffect(effect);
    setScene(nextScene);
  };

  const handleDragFinished = (effect, nextScene) => {
    applyScoreEffect(effect);
    setScene(nextScene);
  };

  const handleClinicComplete = () => {
    setScene('RESULT');
  };

  // Render scenes dynamically based on the state machine
  const renderActiveScene = () => {
    switch (scene) {
      case 'MENU':
        return <MenuScene onStartGame={handleStartGame} />;
      case 'CHAR_SELECT':
        return <CharSelectScene onSelectChar={handleSelectChar} />;
      case 'STORY_L1_1':
        return <StoryScene sceneData={STORY_DATA.L1_1} char={char} scores={scores} onChoiceSelected={handleChoiceSelected} />;
      case 'STORY_L1_2':
        return <StoryScene sceneData={STORY_DATA.L1_2} char={char} scores={scores} onChoiceSelected={handleChoiceSelected} />;
      case 'DRAG_L1':
        return <LevelDragScene level={1} char={char} scores={scores} onNext={(eff) => handleDragFinished(eff, 'STORY_L2_1')} />;
      case 'STORY_L2_1':
        return <StoryScene sceneData={STORY_DATA.L2_1} char={char} scores={scores} onChoiceSelected={handleChoiceSelected} />;
      case 'STORY_L2_2':
        return <StoryScene sceneData={STORY_DATA.L2_2} char={char} scores={scores} onChoiceSelected={handleChoiceSelected} />;
      case 'DRAG_L2':
        return <LevelDragScene level={2} char={char} scores={scores} onNext={(eff) => handleDragFinished(eff, 'STORY_L3_1')} />;
      case 'STORY_L3_1':
        return <StoryScene sceneData={STORY_DATA.L3_1} char={char} scores={scores} onChoiceSelected={handleChoiceSelected} />;
      case 'STORY_L3_2':
        return <StoryScene sceneData={STORY_DATA.L3_2} char={char} scores={scores} onChoiceSelected={handleChoiceSelected} />;
      case 'DRAG_L3':
        return <LevelDragScene level={3} char={char} scores={scores} onNext={(eff) => handleDragFinished(eff, 'CLINIC')} />;
      case 'CLINIC':
        return (
          <ClinicScene 
            char={char} 
            physical={scores.physical}
            psychological={scores.psychological}
            independence={scores.independence}
            social={scores.social}
            environment={scores.environment}
            srpb={scores.srpb}
            general={scores.general}
            onComplete={handleClinicComplete} 
          />
        );
      case 'RESULT':
        return <ResultScene char={char} scores={scores} onRestart={resetGame} onMenu={resetGame} />;
      default:
        return <MenuScene onStartGame={handleStartGame} />;
    }
  };

  return (
    <MobileFrame>
      {renderActiveScene()}
    </MobileFrame>
  );
}
