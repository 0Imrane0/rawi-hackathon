import { useState, useEffect } from 'react';
import { X, Square } from 'lucide-react';

export default function RecordingModal({ circle, onClose, onSent }) {
  const [phase, setPhase] = useState('ready'); // ready | recording | sending | done
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (phase !== 'recording') return;
    const t = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(t);
  }, [phase]);

  const fmt = s => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

  const stop = () => {
    setPhase('sending');
    setTimeout(() => setPhase('done'), 2000);
    setTimeout(() => onSent(), 3200);
  };

  const color = circle?.color || '#C41E3A';
  const colorLight = circle?.colorLight || '#EF5350';

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 90, display: 'flex', flexDirection: 'column' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(10px)' }} />
      <div className="slide-up" style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--border)', flexShrink: 0 }}>
          <div>
            <p style={{ fontSize: 16, fontWeight: 800 }}>تسجيل — Enregistrement</p>
            {circle && <p style={{ fontSize: 11, color: colorLight, marginTop: 2 }}>#{circle.name} {circle.nameAr}</p>}
          </div>
          <button onClick={onClose} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '50%', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <X size={18} />
          </button>
        </div>

        {/* Main */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28, padding: '0 32px' }}>
          {/* Recording circle */}
          <div style={{
            width: 180, height: 180, borderRadius: '50%',
            border: `3px solid ${phase === 'recording' ? color : 'var(--border)'}`,
            background: phase === 'recording' ? `radial-gradient(circle, ${color}33, transparent)` : 'var(--surface)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8,
            boxShadow: phase === 'recording' ? `0 0 40px ${color}55` : 'none',
            transition: 'all 0.5s ease',
          }}>
            {phase === 'ready' && <><span style={{ fontSize: 52 }}>🎙️</span><span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 700 }}>جاهز</span></>}
            {phase === 'recording' && (
              <>
                <div className="waveform">
                  {[...Array(7)].map((_, i) => <div key={i} className="wave-bar" style={{ background: colorLight }} />)}
                </div>
                <span style={{ fontSize: 24, fontWeight: 900, color: colorLight, fontFeatureSettings: '"tnum"' }}>{fmt(seconds)}</span>
                <span style={{ fontSize: 11, color: colorLight, fontWeight: 700 }}>● جاري التسجيل</span>
              </>
            )}
            {phase === 'sending' && <><div className="spinner" /><span style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 10 }}>إرسال...</span></>}
            {phase === 'done' && <><span style={{ fontSize: 52 }}>✅</span><span style={{ fontSize: 13, color: 'var(--green-light)', fontWeight: 700 }}>تم الإرسال!</span></>}
          </div>

          {/* Info */}
          {phase === 'ready' && <div style={{ textAlign: 'center' }}><p style={{ fontSize: 16, fontWeight: 800, marginBottom: 6 }}>احكي قصتك</p><p style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.7 }}>اضغط وابدأ الحديث — قصتك ستوصل لأعضاء الحلقة</p></div>}
          {phase === 'recording' && <p style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center' }}>🤖 الذكاء الاصطناعي يحوّل صوتك للنص</p>}

          {/* Button */}
          {phase === 'ready' && (
            <button onClick={() => setPhase('recording')} id="rec-start-btn" style={{ background: `linear-gradient(135deg, ${colorLight}, ${color})`, color: 'white', border: 'none', borderRadius: 28, padding: '16px 48px', fontSize: 16, fontWeight: 800, cursor: 'pointer', fontFamily: 'var(--font)', boxShadow: `0 4px 20px ${color}55` }}>
              🎙️ ابدأ التسجيل
            </button>
          )}
          {phase === 'recording' && (
            <button onClick={stop} id="rec-stop-btn" style={{ background: 'var(--surface-2)', border: `2px solid ${color}`, color: colorLight, borderRadius: 28, padding: '16px 48px', fontSize: 16, fontWeight: 800, cursor: 'pointer', fontFamily: 'var(--font)', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Square size={16} fill="currentColor" /> أوقف التسجيل
            </button>
          )}
        </div>

        {/* Tips */}
        <div style={{ padding: '0 20px 24px', flexShrink: 0 }}>
          <div style={{ padding: '12px 16px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.7 }}>
            💡 تحدث بوضوح · ابتعد عن الضوضاء · مدة مثالية 2–7 دقائق
          </div>
        </div>
      </div>
    </div>
  );
}
