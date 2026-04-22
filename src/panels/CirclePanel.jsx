import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, Play, Pause, Mic, Heart, BookOpen, ExternalLink } from 'lucide-react';
import { books } from '../data/mockData';

export default function CirclePanel({ circle, onClose, onBookSelect, onRecord, onXP }) {
  const [playingId, setPlayingId] = useState(null);
  const [progress, setProgress] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [liked, setLiked] = useState({});
  const utterRef = useRef(null);
  const timerRef = useRef(null);
  const hasTriggeredXP = useRef({});

  const relatedBooks = books.filter(b => circle.relatedBookIds?.includes(b.id));

  const stopAudio = () => {
    window.speechSynthesis?.cancel();
    clearInterval(timerRef.current);
    setPlayingId(null);
    setProgress(0);
    setElapsed(0);
  };

  const playStory = (story) => {
    if (playingId === story.id) { stopAudio(); return; }
    stopAudio();
    const [m, s] = story.duration.split(':').map(Number);
    const total = m * 60 + s;
    const utt = new SpeechSynthesisUtterance(story.text);
    utt.lang = 'ar-MA'; utt.rate = 0.9;
    utt.onend = () => { setPlayingId(null); setProgress(100); };
    utterRef.current = utt;
    window.speechSynthesis?.speak(utt);
    setPlayingId(story.id);
    // XP for first play
    if (onXP && !hasTriggeredXP.current[story.id]) {
      hasTriggeredXP.current[story.id] = true;
      onXP('PLAY_STORY');
    }
    const start = Date.now();
    timerRef.current = setInterval(() => {
      const e = Math.min((Date.now() - start) / 1000, total);
      setElapsed(e); setProgress((e / total) * 100);
      if (e >= total) clearInterval(timerRef.current);
    }, 300);
  };

  useEffect(() => () => stopAudio(), []);

  const fmt = s => `${Math.floor(s / 60)}:${Math.floor(s % 60).toString().padStart(2, '0')}`;

  // Build avatar ring positions
  const avatarCount = Math.min(circle.avatars.length, 8);
  const radius = 58;

  return (
    <div className="panel" style={{ zIndex: 50, maxHeight: '88%' }}>
      {/* Handle */}
      <div style={{ display: 'flex', justifyContent: 'center', padding: '10px 0 0' }}>
        <div style={{ width: 40, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.15)' }} />
      </div>

      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 12,
        padding: '12px 20px 16px',
        borderBottom: '1px solid var(--border)',
      }}>
        <button onClick={onClose} style={{ background: 'none', color: 'var(--text-muted)', padding: 4 }}>
          <ChevronLeft size={22} />
        </button>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 20, fontWeight: 900, color: circle.colorLight }}>#{circle.name}</span>
            <span style={{ fontSize: 16 }}>{circle.nameAr}</span>
            {circle.live && (
              <span style={{ fontSize: 10, padding: '2px 8px', borderRadius: 10, background: `${circle.color}33`, color: circle.colorLight, fontWeight: 800, border: `1px solid ${circle.color}55` }}>
                🔴 LIVE
              </span>
            )}
            {circle.offline && (
              <span style={{ fontSize: 10, padding: '2px 8px', borderRadius: 10, background: 'rgba(230,81,0,0.2)', color: '#FF7043', fontWeight: 800 }}>
                📡 Offline
              </span>
            )}
          </div>
          <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
            {circle.nameFr} · {circle.members} membres · {circle.narratorRole && `Narré par ${circle.narrator}`}
          </p>
        </div>
      </div>

      <div style={{ overflowY: 'auto', flex: 1 }}>
        {/* ── Avatar Circle Visualization ── */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px 0 8px' }}>
          <div style={{ position: 'relative', width: 160, height: 160 }}>
            {/* Ring */}
            <div style={{
              position: 'absolute', inset: 0, borderRadius: '50%',
              border: `2px solid ${circle.color}44`,
              background: `radial-gradient(circle, ${circle.color}11 0%, transparent 70%)`,
            }} />
            {/* Center: narrator */}
            <div style={{
              position: 'absolute', left: '50%', top: '50%',
              transform: 'translate(-50%, -50%)',
              width: 46, height: 46, borderRadius: '50%',
              background: `linear-gradient(135deg, ${circle.colorLight}, ${circle.color})`,
              border: '2px solid white',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 22,
              boxShadow: `0 0 16px ${circle.glow}`,
              animation: circle.live ? 'pulse-dot 2s ease-in-out infinite' : 'none',
            }}>
              {circle.narrator ? '🎤' : '✨'}
            </div>
            {/* Avatars around ring */}
            {circle.avatars.slice(0, avatarCount).map((av, i) => {
              const angle = (i * (360 / avatarCount) - 90) * (Math.PI / 180);
              const x = 80 + radius * Math.cos(angle) - 16;
              const y = 80 + radius * Math.sin(angle) - 16;
              return (
                <div key={i} style={{
                  position: 'absolute', left: x, top: y,
                  width: 32, height: 32, borderRadius: '50%',
                  background: 'var(--surface-2)',
                  border: `2px solid ${circle.color}55`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 16,
                }}>{av}</div>
              );
            })}
          </div>
          {circle.narrator && (
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 8, textAlign: 'center' }}>
              🎤 {circle.narrator} · {circle.narratorRole}
            </p>
          )}
        </div>

        {/* ── Current Story ── */}
        {circle.currentStory && (
          <div style={{ margin: '0 20px 16px', padding: 16, background: `${circle.color}18`, border: `1px solid ${circle.color}33`, borderRadius: 14 }}>
            <p style={{ fontSize: 11, color: circle.colorLight, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>
              {circle.live ? '🔴 قصة الآن' : '📼 آخر قصة'}
            </p>
            <p style={{ fontSize: 15, fontWeight: 800, marginBottom: 4 }}>{circle.currentStory.title}</p>
            {/* Progress bar */}
            <div style={{ height: 3, background: 'rgba(255,255,255,0.1)', borderRadius: 2, margin: '10px 0', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${progress}%`, background: `linear-gradient(90deg, ${circle.colorLight}, ${circle.color})`, transition: 'width 0.3s linear', borderRadius: 2 }} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <button
                className="btn"
                style={{ width: 44, height: 44, borderRadius: '50%', background: circle.color, color: 'white', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: `0 4px 12px ${circle.glow}` }}
                onClick={() => playStory({ ...circle.currentStory, id: 0 })}
                id={`circle-play-current-${circle.id}`}
              >
                {playingId === 0 ? <Pause size={18} fill="white" /> : <Play size={18} fill="white" style={{ marginLeft: 2 }} />}
              </button>
              <div style={{ flex: 1 }}>
                {playingId === 0 && (
                  <div style={{ display: 'flex', gap: 2, alignItems: 'center', height: 20, marginBottom: 2 }}>
                    {[...Array(7)].map((_, i) => (
                      <div key={i} className="wave-bar" style={{ width: 3, background: circle.colorLight }} />
                    ))}
                  </div>
                )}
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{fmt(elapsed)} / {circle.currentStory.duration}</span>
              </div>
            </div>
          </div>
        )}

        {/* ── Story List ── */}
        {circle.stories.length > 0 && (
          <>
            <p style={{ padding: '0 20px 8px', fontSize: 11, color: 'var(--text-muted)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1 }}>
              كل القصص — {circle.stories.length}
            </p>
            <div style={{ margin: '0 20px 16px', background: 'var(--surface)', borderRadius: 14, border: '1px solid var(--border)', overflow: 'hidden' }}>
              {circle.stories.map((story, i) => (
                <div key={story.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', borderBottom: i < circle.stories.length - 1 ? '1px solid var(--border)' : 'none' }}>
                  <button
                    style={{ width: 36, height: 36, borderRadius: '50%', background: playingId === story.id ? circle.color : `${circle.color}33`, color: 'white', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
                    onClick={() => playStory(story)}
                  >
                    {playingId === story.id ? <Pause size={14} fill="white" /> : <Play size={14} fill="white" style={{ marginLeft: 1 }} />}
                  </button>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 13, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{story.title}</p>
                    <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>{story.authorEmoji} {story.author} · {story.duration}</p>
                  </div>
                  <button
                    onClick={() => {
                      const wasLiked = liked[story.id];
                      setLiked(p => ({ ...p, [story.id]: !p[story.id] }));
                      if (!wasLiked && onXP) onXP('LIKE_STORY');
                    }}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: liked[story.id] ? '#EF5350' : 'var(--text-faint)', display: 'flex', alignItems: 'center', gap: 3, fontSize: 11, fontWeight: 700, flexShrink: 0 }}
                  >
                    <Heart size={13} fill={liked[story.id] ? 'currentColor' : 'none'} />
                    {story.likes + (liked[story.id] ? 1 : 0)}
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ── Related Books ── */}
        {relatedBooks.length > 0 && (
          <>
            <p style={{ padding: '0 20px 8px', fontSize: 11, color: 'var(--text-muted)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1 }}>
              📚 كتب هاد الحلقة
            </p>
            {relatedBooks.map(book => (
              <button
                key={book.id}
                onClick={() => onBookSelect(book)}
                style={{ width: 'calc(100% - 40px)', margin: '0 20px 12px', display: 'flex', gap: 12, alignItems: 'center', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '12px 14px', cursor: 'pointer', textAlign: 'left' }}
                id={`circle-book-${book.id}`}
              >
                <img src={book.cover} alt={book.title} style={{ width: 44, height: 58, objectFit: 'cover', borderRadius: 6, flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: 14, fontWeight: 800, color: 'var(--text)' }}>{book.title}</p>
                  <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{book.author}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6 }}>
                    <span style={{ fontSize: 10, padding: '2px 8px', borderRadius: 8, background: `${circle.color}22`, color: circle.colorLight, fontWeight: 700 }}>📖 قراءة الآن</span>
                  </div>
                </div>
                <ExternalLink size={16} style={{ color: 'var(--text-faint)', flexShrink: 0 }} />
              </button>
            ))}
          </>
        )}

        {/* ── Record Button ── */}
        <div style={{ padding: '8px 20px 24px' }}>
          <button
            className="btn w-full"
            style={{ background: `linear-gradient(135deg, ${circle.colorLight}, ${circle.color})`, color: 'white', fontSize: 15, padding: '15px', borderRadius: 14, boxShadow: `0 4px 16px ${circle.glow}` }}
            onClick={onRecord}
            id={`circle-record-${circle.id}`}
          >
            <Mic size={18} />
            🎙️ سجّل قصتك في #{circle.name}
          </button>
        </div>
      </div>
    </div>
  );
}
