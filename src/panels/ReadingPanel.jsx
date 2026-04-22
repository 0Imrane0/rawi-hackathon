import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, Play, Pause, SkipBack, BookOpen, Eye, Type, ExternalLink } from 'lucide-react';
import { circles } from '../data/mockData';

const MODES = [
  { id: 'normal',   label: 'Normal',    icon: BookOpen },
  { id: 'contrast', label: 'Contraste', icon: Eye },
  { id: 'dyslexia', label: 'Dyslexie',  icon: Type },
];

export default function ReadingPanel({ book, fromCircle, onClose, onGoToCircle }) {
  const [mode, setMode] = useState('normal');
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [speed, setSpeed] = useState(1);
  const timerRef = useRef(null);

  const [totalMins, totalSecs] = book.duration.split(':').map(Number);
  const totalSeconds = totalMins * 60 + totalSecs;
  const fmt = s => `${Math.floor(s / 60)}:${Math.floor(s % 60).toString().padStart(2, '0')}`;

  const stopAudio = () => {
    window.speechSynthesis?.cancel();
    clearInterval(timerRef.current);
    setIsPlaying(false);
  };

  const handlePlay = () => {
    if (isPlaying) { stopAudio(); return; }
    window.speechSynthesis?.cancel();
    const utt = new SpeechSynthesisUtterance(book.text);
    utt.lang = 'ar-MA'; utt.rate = speed;
    utt.onend = () => { setIsPlaying(false); setProgress(100); clearInterval(timerRef.current); };
    window.speechSynthesis?.speak(utt);
    setIsPlaying(true);
    const startE = elapsed; const startT = Date.now();
    timerRef.current = setInterval(() => {
      const e = Math.min(startE + (Date.now() - startT) / 1000 * speed, totalSeconds);
      setElapsed(e); setProgress((e / totalSeconds) * 100);
      if (e >= totalSeconds) clearInterval(timerRef.current);
    }, 300);
  };

  useEffect(() => () => stopAudio(), []);

  const relatedCircles = circles.filter(c => book.relatedCircleIds?.includes(c.id));

  const modeStyle = {
    normal:   { background: '#FFFFFF', color: '#1A1A1A', fontSize: 16, lineHeight: 1.9 },
    contrast: { background: '#000000', color: '#FFFFFF', fontSize: 16, lineHeight: 1.9 },
    dyslexia: { background: '#FFFFF0', color: '#1A1A1A', fontSize: 19, lineHeight: 2.5, letterSpacing: '0.06em', wordSpacing: '0.2em' },
  };

  return (
    <div className="panel" style={{ zIndex: 60, maxHeight: '93%' }}>
      {/* Handle */}
      <div style={{ display: 'flex', justifyContent: 'center', padding: '10px 0 0' }}>
        <div style={{ width: 40, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.15)' }} />
      </div>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 20px 14px', borderBottom: '1px solid var(--border)' }}>
        <button onClick={onClose} style={{ background: 'none', color: 'var(--text-muted)', border: 'none', cursor: 'pointer', padding: 4 }}>
          <ChevronLeft size={22} />
        </button>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ fontSize: 15, fontWeight: 800, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{book.title}</p>
          <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>{book.author} · {book.duration}</p>
        </div>
        {fromCircle && (
          <div style={{ padding: '3px 10px', borderRadius: 10, background: `${fromCircle.color}22`, color: fromCircle.colorLight, fontSize: 10, fontWeight: 800, flexShrink: 0 }}>
            #{fromCircle.name}
          </div>
        )}
      </div>

      <div style={{ overflowY: 'auto' }}>
        {/* Book Cover + Info */}
        <div style={{ display: 'flex', gap: 14, padding: '16px 20px', alignItems: 'flex-start' }}>
          <div style={{ width: 84, height: 112, borderRadius: 10, overflow: 'hidden', flexShrink: 0, boxShadow: '0 6px 20px rgba(0,0,0,0.5)' }}>
            <img src={book.cover} alt={book.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 17, fontWeight: 900, lineHeight: 1.3, marginBottom: 4 }}>{book.titleAr}</p>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 10 }}>{book.author}</p>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.6 }}>{book.summaryAr}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 10 }}>
              {book.tags?.map(t => (
                <span key={t} style={{ fontSize: 10, padding: '2px 8px', borderRadius: 8, background: 'var(--green-glow)', color: 'var(--green-light)', border: '1px solid rgba(76,175,80,0.3)', fontWeight: 700 }}>{t}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Audio Player */}
        <div style={{ margin: '0 20px 16px', padding: 14, background: 'var(--surface-2)', borderRadius: 14, border: '1px solid var(--border)' }}>
          <p style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>
            🔊 TTS — Darija / Arabic
          </p>
          {/* Progress */}
          <div style={{ height: 3, background: 'rgba(255,255,255,0.1)', borderRadius: 2, marginBottom: 12, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${progress}%`, background: 'linear-gradient(90deg, var(--green-mid), var(--green-light))', transition: 'width 0.3s linear', borderRadius: 2 }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button onClick={() => { stopAudio(); setProgress(0); setElapsed(0); }} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '50%', width: 34, height: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', cursor: 'pointer' }}>
              <SkipBack size={14} />
            </button>
            <button
              onClick={handlePlay}
              id="reading-play-btn"
              style={{ width: 52, height: 52, borderRadius: '50%', background: 'linear-gradient(135deg, var(--green-mid), var(--green))', color: 'white', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 14px rgba(27,94,32,0.5)' }}
            >
              {isPlaying ? <Pause size={22} fill="white" /> : <Play size={22} fill="white" style={{ marginLeft: 2 }} />}
            </button>
            <div style={{ flex: 1 }}>
              {isPlaying && (
                <div style={{ display: 'flex', gap: 2, alignItems: 'center', marginBottom: 3 }}>
                  {[...Array(7)].map((_, i) => <div key={i} className="wave-bar" style={{ width: 2, background: 'var(--green-light)' }} />)}
                </div>
              )}
              <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{fmt(elapsed)} / {book.duration}</span>
            </div>
            <button
              onClick={() => { const s = [1, 1.5, 2]; setSpeed(s[(s.indexOf(speed) + 1) % s.length]); }}
              style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontSize: 12, fontWeight: 800, padding: '5px 10px', cursor: 'pointer', fontFamily: 'var(--font)' }}
              id="reading-speed-btn"
            >
              {speed}×
            </button>
          </div>
        </div>

        {/* Display Mode */}
        <div style={{ padding: '0 20px 12px' }}>
          <p style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>وضع العرض</p>
          <div style={{ display: 'flex', gap: 8 }}>
            {MODES.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setMode(id)}
                id={`reading-mode-${id}`}
                style={{
                  flex: 1, padding: '8px 4px', borderRadius: 10, fontSize: 11, fontWeight: 700,
                  background: mode === id ? 'var(--green-glow)' : 'var(--surface)',
                  color: mode === id ? 'var(--green-light)' : 'var(--text-muted)',
                  border: `1px solid ${mode === id ? 'var(--green-mid)' : 'var(--border)'}`,
                  cursor: 'pointer', fontFamily: 'var(--font)',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                  <Icon size={13} />
                  <span>{label}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Reading Text */}
        <div style={{ margin: '0 20px 16px', padding: '18px 16px', borderRadius: 12, ...modeStyle[mode] }}>
          <p style={{ fontWeight: 700, marginBottom: 12, opacity: 0.6, fontSize: 12 }}>{book.title} — {book.author}</p>
          <p style={{ direction: 'rtl' }}>{book.text}</p>
        </div>

        {/* Related Circles */}
        {relatedCircles.length > 0 && (
          <>
            <p style={{ padding: '0 20px 8px', fontSize: 10, color: 'var(--text-muted)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1 }}>
              ⭕ ناقش هاد الكتاب في
            </p>
            {relatedCircles.map(circle => (
              <button
                key={circle.id}
                onClick={() => onGoToCircle(circle)}
                style={{ width: 'calc(100% - 40px)', margin: '0 20px 10px', display: 'flex', alignItems: 'center', gap: 12, background: `${circle.color}18`, border: `1px solid ${circle.color}33`, borderRadius: 12, padding: '12px 14px', cursor: 'pointer', textAlign: 'left' }}
                id={`reading-go-circle-${circle.id}`}
              >
                <span style={{ fontSize: 24 }}>{circle.emoji}</span>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 13, fontWeight: 800, color: circle.colorLight }}>#{circle.name} {circle.nameAr}</p>
                  <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>{circle.members} membres · {circle.nameFr}</p>
                </div>
                <ExternalLink size={14} style={{ color: circle.colorLight, flexShrink: 0 }} />
              </button>
            ))}
          </>
        )}

        <div style={{ height: 24 }} />
      </div>
    </div>
  );
}
