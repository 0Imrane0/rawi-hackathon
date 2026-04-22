import { useState, useEffect } from 'react';
import { ChevronLeft, Square, Send } from 'lucide-react';

export default function RecordingScreen({ circle, onBack, onSent }) {
  const [phase, setPhase] = useState('ready'); // ready | recording | sending | done
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (phase !== 'recording') return;
    const t = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(t);
  }, [phase]);

  const fmt = s => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

  const handleRecord = () => {
    setPhase('recording');
    setSeconds(0);
  };

  const handleStop = () => {
    setPhase('sending');
    setTimeout(() => { setPhase('done'); }, 2000);
    setTimeout(() => { onSent(); }, 3500);
  };

  return (
    <div className="fade-in" style={{ minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div className="screen-header" style={{ background: 'linear-gradient(180deg, rgba(196,30,58,0.3) 0%, transparent 100%)' }}>
        <button className="back-btn" onClick={onBack}>
          <ChevronLeft size={20} />
        </button>
        <h1 style={{ color: 'var(--red-light)' }}>تسجيل — Enregistrement</h1>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 32px', gap: 32 }}>

        {/* Circle badge */}
        <div style={{
          padding: '8px 20px',
          background: `${circle.color}22`,
          border: `1px solid ${circle.color}44`,
          borderRadius: 20,
          fontSize: 14, fontWeight: 700,
          color: circle.colorLight,
        }}>
          {circle.emoji} #{circle.name} · {circle.nameArabic}
        </div>

        {/* Main recording area */}
        <div style={{
          width: 180, height: 180,
          borderRadius: '50%',
          background: phase === 'recording'
            ? 'radial-gradient(circle, rgba(196,30,58,0.3) 0%, rgba(196,30,58,0.1) 60%, transparent 100%)'
            : 'var(--surface)',
          border: `3px solid ${phase === 'recording' ? 'var(--red)' : 'var(--border)'}`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          boxShadow: phase === 'recording' ? '0 0 40px rgba(196,30,58,0.4)' : 'none',
          transition: 'all 0.5s ease',
        }}>
          {phase === 'ready' && (
            <>
              <span style={{ fontSize: 48 }}>🎙️</span>
              <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 700 }}>جاهز</span>
            </>
          )}
          {phase === 'recording' && (
            <>
              <div className="waveform">
                {[...Array(7)].map((_, i) => (
                  <div key={i} className="wave-bar" />
                ))}
              </div>
              <span style={{ fontSize: 22, fontWeight: 900, fontFeatureSettings: '"tnum"', color: 'var(--red-light)' }}>
                {fmt(seconds)}
              </span>
              <span style={{ fontSize: 11, color: 'var(--red-light)', fontWeight: 700, opacity: 0.8 }}>
                ● جاري التسجيل
              </span>
            </>
          )}
          {phase === 'sending' && (
            <>
              <div className="spinner" />
              <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 700, marginTop: 8 }}>إرسال...</span>
            </>
          )}
          {phase === 'done' && (
            <>
              <span style={{ fontSize: 48 }}>✅</span>
              <span style={{ fontSize: 12, color: 'var(--green-light)', fontWeight: 700 }}>تم الإرسال!</span>
            </>
          )}
        </div>

        {/* Instructions */}
        {phase === 'ready' && (
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontSize: 16, fontWeight: 800, marginBottom: 8 }}>احكي قصتك</p>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6 }}>
              اضغط على زر التسجيل وابدأ في الحديث.<br />
              قصتك ستصل لكل أعضاء الحلقة.
            </p>
            <p style={{ fontSize: 11, color: 'var(--text-faint)', marginTop: 8 }}>
              Appuyez sur le bouton pour commencer
            </p>
          </div>
        )}

        {phase === 'recording' && (
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>
              🎙️ يسمعك الذكاء الاصطناعي ويحوّل صوتك للنص
            </p>
          </div>
        )}

        {/* Action Button */}
        {phase === 'ready' && (
          <button
            className="btn btn-red"
            style={{ fontSize: 16, padding: '16px 48px', borderRadius: 'var(--radius-xl)' }}
            onClick={handleRecord}
            id="recording-start-btn"
          >
            🎙️ ابدأ التسجيل
          </button>
        )}

        {phase === 'recording' && (
          <button
            className="btn"
            style={{
              fontSize: 16, padding: '16px 48px',
              borderRadius: 'var(--radius-xl)',
              background: 'var(--surface-2)',
              border: '2px solid var(--red)',
              color: 'var(--red-light)',
            }}
            onClick={handleStop}
            id="recording-stop-btn"
          >
            <Square size={16} fill="currentColor" />
            أوقف التسجيل
          </button>
        )}
      </div>

      {/* Tips */}
      <div style={{ padding: '0 20px 20px' }}>
        <div style={{
          padding: '14px 16px',
          background: 'var(--surface)',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border)',
          fontSize: 12,
          color: 'var(--text-muted)',
          lineHeight: 1.7,
        }}>
          💡 <strong>نصائح:</strong> تحدث بوضوح · ابتعد عن الضوضاء · مدة مثالية 2-7 دقائق
        </div>
      </div>
    </div>
  );
}
