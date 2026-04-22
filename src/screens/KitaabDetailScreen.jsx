import { useState, useEffect, useRef } from 'react';
import {
  ChevronLeft, Play, Pause, SkipBack, SkipForward,
  BookOpen, Eye, Type
} from 'lucide-react';

const MODES = [
  { id: 'normal',   label: 'Normal',   icon: <BookOpen size={13} />, labelAr: 'عادي'    },
  { id: 'contrast', label: 'Contraste',icon: <Eye      size={13} />, labelAr: 'تباين'   },
  { id: 'dyslexia', label: 'Dyslexie', icon: <Type     size={13} />, labelAr: 'ديسلكسيا'},
];

export default function KitaabDetailScreen({ book, onBack }) {
  const [mode, setMode] = useState('normal');
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [elapsed, setElapsed] = useState(0);
  const utterRef = useRef(null);
  const timerRef = useRef(null);

  // Parse total duration in seconds
  const [totalMins, totalSecs] = book.duration.split(':').map(Number);
  const totalSeconds = totalMins * 60 + totalSecs;

  const fmt = s => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, '0')}`;
  };

  const stopEverything = () => {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    if (utterRef.current) utterRef.current = null;
    clearInterval(timerRef.current);
    setIsPlaying(false);
  };

  const handlePlayPause = () => {
    if (isPlaying) {
      stopEverything();
      return;
    }

    // TTS
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(book.text);
      utt.lang = 'ar-MA';
      utt.rate = speed;
      utt.onend = () => {
        setIsPlaying(false);
        setProgress(100);
        setElapsed(totalSeconds);
        clearInterval(timerRef.current);
      };
      utterRef.current = utt;
      window.speechSynthesis.speak(utt);
    }

    setIsPlaying(true);
    // Simulate progress
    const startElapsed = elapsed;
    const startTime = Date.now();
    timerRef.current = setInterval(() => {
      const secondsPassed = (Date.now() - startTime) / 1000 * speed;
      const newElapsed = Math.min(startElapsed + secondsPassed, totalSeconds);
      setElapsed(newElapsed);
      setProgress((newElapsed / totalSeconds) * 100);
      if (newElapsed >= totalSeconds) clearInterval(timerRef.current);
    }, 300);
  };

  const changeSpeed = () => {
    const speeds = [1, 1.5, 2];
    const next = speeds[(speeds.indexOf(speed) + 1) % speeds.length];
    setSpeed(next);
    if (isPlaying && utterRef.current) {
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(book.text);
      utt.lang = 'ar-MA';
      utt.rate = next;
      utterRef.current = utt;
      window.speechSynthesis.speak(utt);
    }
  };

  const restart = () => {
    stopEverything();
    setProgress(0);
    setElapsed(0);
  };

  useEffect(() => () => stopEverything(), []);

  return (
    <div className="fade-in">
      {/* Header */}
      <div className="screen-header">
        <button className="back-btn" onClick={() => { stopEverything(); onBack(); }} aria-label="Retour">
          <ChevronLeft size={20} />
        </button>
        <h1 style={{ fontSize: 16 }}>{book.titleFr}</h1>
      </div>

      {/* Book Cover + Info */}
      <div style={{ padding: '8px 20px 20px', display: 'flex', gap: 16, alignItems: 'flex-start' }}>
        <div style={{
          width: 100, height: 134, borderRadius: 12,
          overflow: 'hidden', flexShrink: 0,
          boxShadow: '0 8px 24px rgba(0,0,0,0.6), 0 0 20px rgba(27,94,32,0.3)',
        }}>
          <img src={book.cover} alt={book.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{ flex: 1, paddingTop: 4 }}>
          <p style={{ fontSize: 18, fontWeight: 900, lineHeight: 1.3, marginBottom: 6 }}>{book.title}</p>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 10 }}>{book.author}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {book.tags.map(t => (
              <span key={t} className="pill pill-green" style={{ fontSize: 10 }}>{t}</span>
            ))}
          </div>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 10, lineHeight: 1.6 }}>
            {book.summaryFr}
          </p>
        </div>
      </div>

      {/* Audio Player */}
      <div className="audio-player">
        <p style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>
          🔊 Lecteur Audio — TTS Darija
        </p>

        {/* Progress bar */}
        <div className="player-progress">
          <div className="player-progress-bar" style={{ width: `${progress}%` }} />
        </div>

        {/* Controls */}
        <div className="player-controls">
          <span className="player-time">{fmt(elapsed)}</span>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button className="btn btn-ghost btn-icon" onClick={restart} aria-label="Restart" style={{ width: 36, height: 36 }}>
              <SkipBack size={16} />
            </button>

            <button
              className="player-play-btn"
              onClick={handlePlayPause}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              id="kitaab-play-btn"
            >
              {isPlaying
                ? <Pause size={24} fill="white" />
                : <Play size={24} fill="white" style={{ marginLeft: 2 }} />
              }
            </button>

            <button className="btn btn-ghost btn-icon" style={{ width: 36, height: 36 }} aria-label="Forward">
              <SkipForward size={16} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
            <span className="player-time" style={{ textAlign: 'right' }}>{fmt(totalSeconds)}</span>
            <button className="btn player-speed-btn" onClick={changeSpeed} id="kitaab-speed-btn">
              {speed}×
            </button>
          </div>
        </div>

        {isPlaying && (
          <div style={{ marginTop: 12, padding: '8px 12px', background: 'rgba(27,94,32,0.2)', borderRadius: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
            <div className="waveform" style={{ height: 24 }}>
              {[...Array(7)].map((_, i) => (
                <div key={i} className="wave-bar" style={{ height: 4, background: 'var(--green-light)', width: 3 }} />
              ))}
            </div>
            <span style={{ fontSize: 11, color: 'var(--green-light)', fontWeight: 700 }}>جاري التشغيل...</span>
          </div>
        )}
      </div>

      {/* Display Mode Selector */}
      <div style={{ margin: '20px 0 0', padding: '0 20px 12px' }}>
        <p style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>
          وضع العرض
        </p>
        <div className="mode-selector" style={{ padding: 0 }}>
          {MODES.map(m => (
            <button
              key={m.id}
              className={`mode-btn ${mode === m.id ? 'active' : ''}`}
              onClick={() => setMode(m.id)}
              id={`mode-${m.id}`}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                {m.icon}
              </div>
              <div style={{ marginTop: 2 }}>{m.label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Reading Text */}
      <div
        className={`reading-area mode-${mode}`}
        style={{ direction: 'rtl' }}
        id="kitaab-reading-area"
      >
        <p style={{ fontWeight: 700, marginBottom: 12, fontSize: 14, opacity: 0.7 }}>
          {book.title}
        </p>
        {book.text}
        <p style={{ marginTop: 20, opacity: 0.5, fontSize: 13 }}>
          … {book.summaryFr}
        </p>
      </div>

      {/* Dyslexia mode info */}
      {mode === 'dyslexia' && (
        <div style={{
          margin: '0 20px 16px',
          padding: '12px 16px',
          background: 'rgba(212,160,23,0.1)',
          border: '1px solid rgba(212,160,23,0.3)',
          borderRadius: 'var(--radius-sm)',
          fontSize: 12,
          color: 'var(--gold-light)',
          display: 'flex', gap: 8, alignItems: 'center',
        }}>
          <Type size={14} />
          Mode Dyslexie activé — police et espacement adaptés
        </div>
      )}
    </div>
  );
}
