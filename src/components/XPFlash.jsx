import { useEffect, useState } from 'react';

// XP rewards per action
export const XP_EVENTS = {
  PLAY_STORY:   { xp: 20, label: 'Histoire écoutée',  emoji: '🎙️' },
  OPEN_BOOK:    { xp: 30, label: 'Livre ouvert',       emoji: '📖' },
  LIKE_STORY:   { xp: 10, label: 'Histoire aimée',     emoji: '❤️' },
  RECORD_STORY: { xp: 50, label: 'Histoire enregistrée', emoji: '🎤' },
  JOIN_CIRCLE:  { xp: 15, label: 'Cercle rejoint',     emoji: '⭕' },
};

const LEVEL_THRESHOLDS = [0, 100, 250, 450, 700, 1000];

export function getLevel(xp) {
  let level = 1;
  for (let i = 0; i < LEVEL_THRESHOLDS.length; i++) {
    if (xp >= LEVEL_THRESHOLDS[i]) level = i + 1;
  }
  return Math.min(level, LEVEL_THRESHOLDS.length);
}

export function getLevelProgress(xp) {
  const level = getLevel(xp);
  const current = LEVEL_THRESHOLDS[level - 1] || 0;
  const next = LEVEL_THRESHOLDS[level] || LEVEL_THRESHOLDS[level - 1] + 300;
  return { level, current, next, progress: Math.min(((xp - current) / (next - current)) * 100, 100) };
}

export default function XPFlash({ flash, xp }) {
  const [visible, setVisible] = useState(true);
  const { level, next, progress } = getLevelProgress(xp);
  const levelledUp = xp - flash.xp < LEVEL_THRESHOLDS[level - 1] && xp >= LEVEL_THRESHOLDS[level - 1];

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 2800);
    return () => clearTimeout(t);
  }, []);

  if (!visible) return null;

  return (
    <div style={{
      position: 'absolute',
      bottom: 80, left: 20, right: 20,
      zIndex: 250,
      animation: 'xp-float-up 2.8s cubic-bezier(0.2,0.8,0.4,1) both',
      pointerEvents: 'none',
    }}>
      <style>{`
        @keyframes xp-float-up {
          0%   { transform: translateY(0);   opacity: 1; }
          70%  { transform: translateY(-30px); opacity: 1; }
          100% { transform: translateY(-50px); opacity: 0; }
        }
      `}</style>

      <div style={{
        background: 'rgba(15,30,16,0.96)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(76,175,80,0.4)',
        borderRadius: 16,
        padding: '14px 16px',
        boxShadow: '0 8px 32px rgba(27,94,32,0.5)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
          <span style={{ fontSize: 28 }}>{flash.emoji}</span>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', marginBottom: 1 }}>{flash.label}</p>
            <p style={{ fontSize: 22, fontWeight: 900, color: 'var(--green-light)', lineHeight: 1 }}>
              +{flash.xp} XP
            </p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>Niveau</p>
            <p style={{ fontSize: 18, fontWeight: 900, color: 'var(--gold-light)' }}>{level}</p>
          </div>
        </div>

        {/* XP Progress bar */}
        <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 4, height: 6, overflow: 'hidden' }}>
          <div style={{
            height: '100%',
            width: `${progress}%`,
            background: 'linear-gradient(90deg, var(--green-mid), var(--green-light))',
            borderRadius: 4,
            transition: 'width 0.6s ease',
          }} />
        </div>
        <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', marginTop: 4, textAlign: 'right' }}>
          {xp} / {next} XP
        </p>

        {levelledUp && (
          <div style={{ marginTop: 8, textAlign: 'center', fontSize: 13, fontWeight: 800, color: 'var(--gold-light)', animation: 'pulse 0.5s ease 3' }}>
            🎉 Level Up! Niveau {level}!
          </div>
        )}
      </div>
    </div>
  );
}
