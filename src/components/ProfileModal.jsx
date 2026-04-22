import { useState } from 'react';
import { X, Star, BookOpen, Mic, Heart, Award, TrendingUp, Globe, WifiOff } from 'lucide-react';
import { badges } from '../data/mockData';
import { getLevelProgress } from './XPFlash';

const ACTIVITY = [
  { time: 'منذ 5 دقائق', action: 'استمعت لقصة في #9raya', icon: '🎙️', xp: 20 },
  { time: 'منذ 20 دقائق', action: 'فتحت كتاب Les Misérables', icon: '📖', xp: 30 },
  { time: 'منذ ساعة', action: 'انضمت لحلقة #3ilm', icon: '⭕', xp: 15 },
  { time: 'منذ يومين', action: 'سجّلت قصة في #9raya', icon: '🎤', xp: 50 },
  { time: 'منذ أسبوع', action: 'أكملت فصلاً من The Alchemist', icon: '⭐', xp: 50 },
];

const MY_CIRCLES = [
  { name: '9raya', nameAr: 'قراءة', emoji: '📖', color: '#C41E3A', colorLight: '#EF5350', stories: 3, role: 'عضو' },
  { name: '3ilm', nameAr: 'علم', emoji: '🔬', color: '#1B5E20', colorLight: '#4CAF50', stories: 1, role: 'مستمع' },
];

const MY_BOOKS = [
  { title: 'Les Misérables', author: 'Victor Hugo', progress: 35, emoji: '📕' },
  { title: 'The Alchemist', author: 'Paulo Coelho', progress: 72, emoji: '📗' },
];

export default function ProfileModal({ xp, onClose }) {
  const [tab, setTab] = useState('profile'); // profile | badges | activity
  const { level, next, progress, current } = getLevelProgress(xp);

  const LEVEL_NAMES = ['', 'Mubtadi مبتدئ', 'Qari قارئ', 'Rawi راوي', 'Hakeem حكيم', 'Ustadh أستاذ', 'Legend أسطورة'];

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 90 }}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }} onClick={onClose} />

      <div className="slide-up" style={{
        position: 'absolute', inset: 0,
        background: 'var(--dark)',
        display: 'flex', flexDirection: 'column',
        overflowY: 'auto',
      }}>
        {/* Header */}
        <div style={{
          padding: '16px 20px 0',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexShrink: 0,
        }}>
          <p style={{ fontSize: 18, fontWeight: 900 }}>حسابي — Mon Profil</p>
          <button onClick={onClose} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '50%', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <X size={18} />
          </button>
        </div>

        {/* Avatar + Level */}
        <div style={{
          padding: '20px',
          background: 'linear-gradient(180deg, rgba(27,94,32,0.2) 0%, transparent 100%)',
          borderBottom: '1px solid var(--border)',
          flexShrink: 0,
        }}>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            {/* Avatar */}
            <div style={{
              width: 72, height: 72, borderRadius: '50%', flexShrink: 0,
              background: 'linear-gradient(135deg, var(--green-mid), var(--green))',
              border: '3px solid var(--green-light)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 32,
              boxShadow: '0 0 24px rgba(27,94,32,0.5)',
            }}>
              👩
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 18, fontWeight: 900 }}>فاطمة</p>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>
                {LEVEL_NAMES[level] || 'Rawi'} · Niveau {level}
              </p>
              {/* XP bar */}
              <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 4, height: 8, overflow: 'hidden', marginBottom: 4 }}>
                <div style={{
                  height: '100%', width: `${progress}%`,
                  background: 'linear-gradient(90deg, var(--green-mid), var(--green-light))',
                  borderRadius: 4, transition: 'width 0.5s ease',
                }} />
              </div>
              <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>
                ⚡ {xp} / {next} XP — {Math.round(next - xp)} XP jusqu'au niveau {level + 1}
              </p>
            </div>
          </div>

          {/* Stats row */}
          <div style={{ display: 'flex', gap: 0, marginTop: 16, background: 'var(--surface)', borderRadius: 12, overflow: 'hidden', border: '1px solid var(--border)' }}>
            {[
              { icon: '⭕', label: 'حلقات', value: 2 },
              { icon: '📖', label: 'كتب', value: 2 },
              { icon: '🎙️', label: 'قصص', value: 1 },
              { icon: '⭐', label: 'XP', value: xp },
            ].map((s, i, arr) => (
              <div key={i} style={{
                flex: 1, textAlign: 'center', padding: '10px 4px',
                borderRight: i < arr.length - 1 ? '1px solid var(--border)' : 'none',
              }}>
                <p style={{ fontSize: 16 }}>{s.icon}</p>
                <p style={{ fontSize: 16, fontWeight: 900, color: 'var(--green-light)' }}>{s.value}</p>
                <p style={{ fontSize: 9, color: 'var(--text-muted)' }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border)', flexShrink: 0 }}>
          {[
            { id: 'profile', label: 'ملفي', icon: Star },
            { id: 'badges', label: 'الشارات', icon: Award },
            { id: 'activity', label: 'النشاط', icon: TrendingUp },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              style={{
                flex: 1, padding: '12px 4px', background: 'none',
                border: 'none', cursor: 'pointer',
                borderBottom: tab === id ? '2px solid var(--green-light)' : '2px solid transparent',
                color: tab === id ? 'var(--green-light)' : 'var(--text-muted)',
                fontFamily: 'var(--font)', fontSize: 12, fontWeight: 700,
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
                transition: 'all 0.2s',
              }}
            >
              <Icon size={14} />
              {label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div style={{ flex: 1, overflowY: 'auto' }}>

          {/* ── Profile Tab ── */}
          {tab === 'profile' && (
            <div>
              {/* My Circles */}
              <p style={{ padding: '16px 20px 8px', fontSize: 11, color: 'var(--text-muted)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1 }}>
                ⭕ حلقاتي — {MY_CIRCLES.length}
              </p>
              {MY_CIRCLES.map((c, i) => (
                <div key={i} style={{ margin: '0 20px 10px', padding: '12px 14px', background: `${c.color}18`, border: `1px solid ${c.color}33`, borderRadius: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: 24 }}>{c.emoji}</span>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 14, fontWeight: 800, color: c.colorLight }}>#{c.name} {c.nameAr}</p>
                    <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>{c.stories} قصص · {c.role}</p>
                  </div>
                </div>
              ))}

              {/* My Books */}
              <p style={{ padding: '8px 20px 8px', fontSize: 11, color: 'var(--text-muted)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1 }}>
                📚 مكتبتي — {MY_BOOKS.length}
              </p>
              {MY_BOOKS.map((b, i) => (
                <div key={i} style={{ margin: '0 20px 10px', padding: '12px 14px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                    <span style={{ fontSize: 22 }}>{b.emoji}</span>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: 13, fontWeight: 800 }}>{b.title}</p>
                      <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>{b.author}</p>
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--green-light)' }}>{b.progress}%</span>
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 3, height: 4, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${b.progress}%`, background: 'linear-gradient(90deg, var(--green-mid), var(--green-light))', borderRadius: 3 }} />
                  </div>
                </div>
              ))}

              {/* Offline status */}
              <div style={{ margin: '8px 20px 24px', padding: '12px 14px', background: 'rgba(230,81,0,0.1)', border: '1px solid rgba(230,81,0,0.25)', borderRadius: 12, display: 'flex', gap: 10, alignItems: 'center' }}>
                <WifiOff size={16} style={{ color: '#FF7043', flexShrink: 0 }} />
                <div>
                  <p style={{ fontSize: 12, fontWeight: 700 }}>500 كتاب offline · 2 حلقات محفوظة</p>
                  <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>متاح بدون انترنت — Available offline</p>
                </div>
              </div>
            </div>
          )}

          {/* ── Badges Tab ── */}
          {tab === 'badges' && (
            <div style={{ padding: '16px' }}>
              <p style={{ fontSize: 11, color: 'var(--text-muted)', textAlign: 'center', marginBottom: 14 }}>
                {badges.filter(b => b.unlocked).length}/{badges.length} شارات مفتوحة
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
                {badges.map(badge => (
                  <div
                    key={badge.id}
                    style={{
                      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
                      padding: '12px 4px', borderRadius: 12, textAlign: 'center',
                      background: badge.unlocked ? 'rgba(212,160,23,0.12)' : 'var(--surface)',
                      border: `1px solid ${badge.unlocked ? 'rgba(212,160,23,0.4)' : 'var(--border)'}`,
                      boxShadow: badge.unlocked ? '0 0 12px rgba(212,160,23,0.2)' : 'none',
                    }}
                  >
                    <span style={{ fontSize: 26, filter: badge.unlocked ? 'none' : 'grayscale(1) opacity(0.35)' }}>
                      {badge.icon}
                    </span>
                    <span style={{ fontSize: 9, fontWeight: 700, color: badge.unlocked ? 'var(--gold-light)' : 'var(--text-faint)', lineHeight: 1.2 }}>
                      {badge.name}
                    </span>
                    {badge.unlocked && <span style={{ fontSize: 8, color: 'var(--green-light)' }}>✓</span>}
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 20, padding: '12px 14px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12 }}>
                <p style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.7 }}>
                  💡 لفتح "المستكشف": انضم لـ 3 حلقات<br />
                  💡 لفتح "صوت المغرب": سجّل 5 قصص
                </p>
              </div>
            </div>
          )}

          {/* ── Activity Tab ── */}
          {tab === 'activity' && (
            <div>
              <p style={{ padding: '16px 20px 8px', fontSize: 11, color: 'var(--text-muted)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1 }}>
                آخر الأنشطة
              </p>
              {ACTIVITY.map((act, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, padding: '12px 20px', borderBottom: '1px solid var(--border)', alignItems: 'center' }}>
                  <span style={{ fontSize: 22, flexShrink: 0 }}>{act.icon}</span>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 13, fontWeight: 700 }}>{act.action}</p>
                    <p style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>{act.time}</p>
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--green-light)', flexShrink: 0 }}>+{act.xp} XP</span>
                </div>
              ))}
              <div style={{ height: 24 }} />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
