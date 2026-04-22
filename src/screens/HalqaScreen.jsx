import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { circles } from '../data/mockData';
import CircleDetailScreen from './CircleDetailScreen';

export default function HalqaScreen() {
  const [selectedCircle, setSelectedCircle] = useState(null);

  if (selectedCircle) {
    return <CircleDetailScreen circle={selectedCircle} onBack={() => setSelectedCircle(null)} />;
  }

  return (
    <div className="fade-in">
      {/* Header */}
      <div className="screen-header">
        <h1>
          <span style={{ color: 'var(--red-light)' }}>حلقة</span>
          {' '}HALQA
        </h1>
        <span className="pill pill-red">3 حلقات</span>
      </div>

      {/* Hero Banner */}
      <div style={{
        margin: '0 20px 20px',
        padding: '20px',
        background: 'linear-gradient(135deg, #5c0011 0%, #1a0008 100%)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid rgba(196,30,58,0.25)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', right: -10, top: -10,
          fontSize: 80, opacity: 0.1, lineHeight: 1,
        }}>⭕</div>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <p style={{ fontSize: 11, color: 'var(--red-light)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1.5 }}>
            حلقة المعرفة
          </p>
          <p style={{ fontSize: 17, fontWeight: 800, marginTop: 4, marginBottom: 8 }}>
            شارك قصتك مع الحلقة
          </p>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', lineHeight: 1.6 }}>
            أستمع لقصص • سجّل حكايتك • شارك بالبلوتوث
          </p>
          <div style={{ marginTop: 14, display: 'flex', gap: 8 }}>
            <span className="pill pill-red">🎙️ 259 قصة</span>
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', display: 'flex', alignItems: 'center', gap: 4 }}>
              📡 شبكة محلية نشطة
            </span>
          </div>
        </div>
      </div>

      {/* Bluetooth Sync Banner */}
      <div style={{
        margin: '0 20px 20px',
        padding: '12px 16px',
        background: 'rgba(196,30,58,0.1)',
        border: '1px solid rgba(196,30,58,0.2)',
        borderRadius: 'var(--radius-md)',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
      }}>
        <div style={{
          width: 8, height: 8, borderRadius: '50%',
          background: 'var(--red-light)',
          animation: 'pulse 1.5s ease-in-out infinite',
          flexShrink: 0,
        }} />
        <div style={{ flex: 1 }}>
          <p style={{ fontSize: 13, fontWeight: 700 }}>بلوتوث — 3 أجهزة قريبة</p>
          <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>500 كتاب • مشاركة فورية بدون انترنت</p>
        </div>
        <button className="btn btn-red" style={{ fontSize: 11, padding: '6px 12px', minHeight: 'unset' }}>
          مزامنة
        </button>
      </div>

      {/* Circles */}
      <p className="section-title">الحلقات النشطة</p>
      {circles.map((circle, i) => (
        <div
          key={circle.id}
          className="circle-card fade-in"
          style={{ animationDelay: `${i * 0.08}s` }}
          onClick={() => setSelectedCircle(circle)}
          id={`circle-${circle.name}`}
        >
          {/* Colored header */}
          <div className="circle-header" style={{ background: `${circle.color}22` }}>
            <div
              className="circle-emoji"
              style={{
                background: `${circle.color}33`,
                border: `2px solid ${circle.color}55`,
              }}
            >
              {circle.emoji}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <p style={{ fontSize: 16, fontWeight: 900 }}>#{circle.name}</p>
                <span style={{ fontSize: 18 }}>{circle.nameArabic}</span>
                <span
                  className="pill"
                  style={{
                    background: `${circle.color}33`,
                    color: circle.colorLight,
                    border: `1px solid ${circle.color}55`,
                    fontSize: 10,
                    marginLeft: 'auto',
                  }}
                >
                  {circle.nameFr}
                </span>
              </div>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                {circle.descriptionFr}
              </p>
            </div>
            <ChevronRight size={18} style={{ color: 'var(--text-faint)', flexShrink: 0 }} />
          </div>

          {/* Stats */}
          <div className="circle-body">
            <div className="circle-stats">
              <span>👥 {circle.members} membres</span>
              <span>🎙️ {circle.stories.length} histoires</span>
              <span>❤️ {circle.stories.reduce((s, st) => s + st.likes, 0)} j'aimes</span>
            </div>

            {/* Latest story preview */}
            <div style={{
              marginTop: 12,
              padding: '10px 12px',
              background: 'var(--dark)',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border)',
            }}>
              <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>Dernière histoire</p>
              <p style={{ fontSize: 13, fontWeight: 700 }}>{circle.stories[0].title}</p>
              <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
                {circle.stories[0].authorAvatar} {circle.stories[0].author} · {circle.stories[0].duration}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
