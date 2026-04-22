import { useState } from 'react';
import worldImg from '../assets/world.png';
import logoImg from '../assets/logo.png';

export default function OnboardingScreen({ onEnter }) {
  const [mode, setMode] = useState('world');
  const [exiting, setExiting] = useState(false);

  const enter = () => {
    setExiting(true);
    setTimeout(() => onEnter(mode), 500);
  };

  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 200,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between',
      padding: '40px 28px 36px',
      opacity: exiting ? 0 : 1,
      transition: 'opacity 0.5s ease',
    }}>
      {/* Background */}
      <img src={worldImg} alt="" style={{
        position: 'absolute', inset: 0, width: '100%', height: '100%',
        objectFit: 'cover', filter: 'blur(6px) brightness(0.35)', transform: 'scale(1.05)',
      }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(15,30,16,0.5) 0%, rgba(15,30,16,0.92) 100%)' }} />

      {/* Top: Logo + Title */}
      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', animation: 'fadeIn 0.8s ease both' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
          <div style={{
            width: 80, height: 80, borderRadius: '50%',
            background: 'rgba(27,94,32,0.25)',
            border: '2px solid rgba(76,175,80,0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 40px rgba(27,94,32,0.5)',
          }}>
            <img src={logoImg} alt="RAWI" style={{ width: 52, height: 52, objectFit: 'contain' }} />
          </div>
        </div>
        <h1 style={{ fontSize: 38, fontWeight: 900, letterSpacing: 2, color: 'white', lineHeight: 1 }}>RAWI</h1>
        <p style={{ fontSize: 22, color: 'var(--green-light)', fontWeight: 700, marginTop: 4, letterSpacing: 1 }}>رَاوِي</p>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', marginTop: 10, lineHeight: 1.5 }}>
          The Global Oral Knowledge Ecosystem<br />
          <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11 }}>Morocco First. World Next. Voice Always.</span>
        </p>
      </div>

      {/* Middle: Concept Pills */}
      <div style={{ position: 'relative', zIndex: 1, width: '100%', display: 'flex', flexDirection: 'column', gap: 12, animation: 'fadeIn 0.8s 0.2s ease both' }}>
        <div style={{
          textAlign: 'center', marginBottom: 4,
          fontSize: 11, color: 'rgba(255,255,255,0.45)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 2,
        }}>واحد عالم — One Ecosystem</div>

        {[
          { emoji: '⭕', label: 'HALQA', sub: 'حلقة', desc: 'Circles of storytellers & listeners', color: '#C41E3A', colorLight: '#EF5350' },
          { emoji: '📖', label: 'KITAAB', sub: 'كتاب', desc: 'Books discovered inside circles', color: '#1B5E20', colorLight: '#4CAF50' },
          { emoji: '🌍', label: "FADA'", sub: 'فضاء', desc: 'The world IS Jemaa el-Fna', color: '#0D47A1', colorLight: '#42A5F5' },
        ].map((item, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 14,
            padding: '12px 16px',
            background: `${item.color}22`,
            border: `1px solid ${item.color}44`,
            borderRadius: 14,
            animationDelay: `${0.3 + i * 0.1}s`,
          }}>
            <span style={{ fontSize: 28, flexShrink: 0 }}>{item.emoji}</span>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'baseline' }}>
                <span style={{ fontSize: 14, fontWeight: 900, color: item.colorLight }}>{item.label}</span>
                <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>{item.sub}</span>
              </div>
              <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 1 }}>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom: Mode Toggle + Enter */}
      <div style={{ position: 'relative', zIndex: 1, width: '100%', display: 'flex', flexDirection: 'column', gap: 14, animation: 'fadeIn 0.8s 0.5s ease both' }}>
        {/* Mode toggle */}
        <div style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 14, padding: '4px', display: 'flex', gap: 4 }}>
          {[
            { id: 'world', label: '🌍 Immersive', sub: 'Vue carte interactive' },
            { id: 'flat',  label: '≡ Liste', sub: 'Vue accessible' },
          ].map(m => (
            <button
              key={m.id}
              onClick={() => setMode(m.id)}
              id={`onboard-mode-${m.id}`}
              style={{
                flex: 1, padding: '10px 8px', borderRadius: 10, cursor: 'pointer',
                background: mode === m.id ? 'rgba(27,94,32,0.6)' : 'transparent',
                border: mode === m.id ? '1px solid rgba(76,175,80,0.5)' : '1px solid transparent',
                color: mode === m.id ? 'var(--green-light)' : 'rgba(255,255,255,0.45)',
                fontFamily: 'var(--font)', fontWeight: 700, fontSize: 13,
                transition: 'all 0.2s ease',
                textAlign: 'center',
              }}
            >
              <div>{m.label}</div>
              <div style={{ fontSize: 10, opacity: 0.7, marginTop: 2 }}>{m.sub}</div>
            </button>
          ))}
        </div>

        {/* Enter button */}
        <button
          onClick={enter}
          id="onboard-enter-btn"
          style={{
            width: '100%', padding: '18px', borderRadius: 16,
            background: 'linear-gradient(135deg, #2E7D32, #1B5E20)',
            color: 'white', fontFamily: 'var(--font)', fontWeight: 900,
            fontSize: 17, cursor: 'pointer', border: 'none',
            boxShadow: '0 6px 24px rgba(27,94,32,0.6), 0 0 40px rgba(27,94,32,0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
            transition: 'transform 0.15s ease',
          }}
          onMouseDown={e => e.currentTarget.style.transform = 'scale(0.97)'}
          onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
        >
          <span>ادخل العالم</span>
          <span style={{ opacity: 0.7 }}>—</span>
          <span>Enter the World</span>
          <span style={{ fontSize: 20 }}>🌍</span>
        </button>

        <p style={{ textAlign: 'center', fontSize: 10, color: 'rgba(255,255,255,0.25)' }}>
          Rabat Smart Book 2026 · Hackathon Demo
        </p>
      </div>
    </div>
  );
}
