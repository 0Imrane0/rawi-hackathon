import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { badges, personas } from '../data/mockData';
import heroImg from '../assets/hero.png';
import ar1 from '../assets/ar/ar1.png';
import ar2 from '../assets/ar/ar2.png';

const AR_IMAGES = [
  { img: ar1, title: 'مئذنة الكتبية — Minaret Koutoubia', desc: 'Pointez votre téléphone sur un monument historique → contenu culturel interactif' },
  { img: ar2, title: 'شفشاون — Chefchaouen', desc: 'Explorez les rues bleues et découvrez les histoires cachées de la ville' },
];

export default function FadaScreen() {
  const [view, setView] = useState('world'); // world | ar | badges
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [toast, setToast] = useState(null);
  const [unlockedBadges, setUnlockedBadges] = useState(new Set([1, 2, 3]));

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const unlockBadge = (badge) => {
    if (unlockedBadges.has(badge.id)) {
      showToast(`🏅 ${badge.name} — déjà débloqué!`);
    } else if (badge.id === 4) {
      setUnlockedBadges(prev => new Set([...prev, badge.id]));
      showToast(`🎉 Badge débloqué: ${badge.name}!`);
    } else {
      showToast(`🔒 Continue à utiliser RAWI pour débloquer: ${badge.nameFr}`);
    }
  };

  if (view === 'ar') {
    return (
      <div className="fade-in">
        <div className="screen-header" style={{ background: 'linear-gradient(180deg, rgba(13,71,161,0.4) 0%, transparent 100%)' }}>
          <button className="back-btn" onClick={() => setView('world')}><ChevronLeft size={20} /></button>
          <h1 style={{ color: 'var(--blue-light)' }}>AR — واقع معزز</h1>
        </div>

        <div style={{ padding: '0 0 20px' }}>
          <p style={{ padding: '0 20px 12px', fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6 }}>
            وجّه كاميرتك نحو أي موقع تاريخي مغربي لتكتشف قصصه وحكاياته بالواقع المعزز.
          </p>

          {/* Carousel */}
          <div className="carousel">
            <div className="carousel-track" style={{ transform: `translateX(-${carouselIdx * 100}%)` }}>
              {AR_IMAGES.map((item, i) => (
                <div key={i} className="carousel-slide">
                  <img src={item.img} alt={item.title} />
                  <div style={{
                    position: 'absolute', bottom: 0, left: 0, right: 0,
                    padding: '40px 20px 16px',
                    background: 'linear-gradient(to top, rgba(13,71,161,0.9) 0%, transparent 100%)',
                  }}>
                    <p style={{ fontWeight: 800, marginBottom: 4 }}>{item.title}</p>
                    <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)', lineHeight: 1.5 }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots */}
          <div className="carousel-dots">
            {AR_IMAGES.map((_, i) => (
              <div key={i} className={`carousel-dot ${i === carouselIdx ? 'active' : ''}`} onClick={() => setCarouselIdx(i)} />
            ))}
          </div>

          {/* Nav Arrows */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 16 }}>
            <button className="btn btn-ghost btn-icon"
              onClick={() => setCarouselIdx(i => (i - 1 + AR_IMAGES.length) % AR_IMAGES.length)}
              style={{ width: 44, height: 44 }}>
              <ChevronLeft size={18} />
            </button>
            <button className="btn btn-ghost btn-icon"
              onClick={() => setCarouselIdx(i => (i + 1) % AR_IMAGES.length)}
              style={{ width: 44, height: 44 }}>
              <ChevronRight size={18} />
            </button>
          </div>

          {/* CTA */}
          <div style={{ padding: '20px 20px 0' }}>
            <button className="btn btn-blue w-full" style={{ fontSize: 14, padding: '14px' }} id="ar-scan-btn"
              onClick={() => showToast('📱 Pointez sur un monument réel pour activer l\'AR!')}>
              📍 Scanner un Monument
            </button>
          </div>
        </div>

        {toast && <div className="toast" style={{ borderColor: 'var(--blue-light)', color: 'var(--blue-light)', boxShadow: 'var(--shadow-glow-blue)' }}>{toast}</div>}
      </div>
    );
  }

  if (view === 'badges') {
    return (
      <div className="fade-in">
        <div className="screen-header">
          <button className="back-btn" onClick={() => setView('world')}><ChevronLeft size={20} /></button>
          <h1>🏆 شاراتي — Mes Badges</h1>
        </div>

        <div style={{ padding: '0 0 8px' }}>
          <div style={{ padding: '0 20px 16px', display: 'flex', gap: 12 }}>
            <div style={{ flex: 1, padding: '14px', background: 'var(--surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', textAlign: 'center' }}>
              <p style={{ fontSize: 28, fontWeight: 900, color: 'var(--gold-light)' }}>{unlockedBadges.size}</p>
              <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>débloqués</p>
            </div>
            <div style={{ flex: 1, padding: '14px', background: 'var(--surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', textAlign: 'center' }}>
              <p style={{ fontSize: 28, fontWeight: 900, color: 'var(--text-muted)' }}>{badges.length - unlockedBadges.size}</p>
              <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>à débloquer</p>
            </div>
          </div>

          <p className="section-title">الشارات — Badges</p>
          <div className="badge-grid">
            {badges.map(b => (
              <div
                key={b.id}
                className={`badge-item ${unlockedBadges.has(b.id) ? 'unlocked' : 'locked'}`}
                onClick={() => unlockBadge(b)}
                id={`badge-${b.id}`}
              >
                <span className="badge-emoji">{b.icon}</span>
                <span className="badge-name">{b.nameFr}</span>
              </div>
            ))}
          </div>

          <p style={{ padding: '16px 20px 0', fontSize: 11, color: 'var(--text-faint)', textAlign: 'center', lineHeight: 1.6 }}>
            Appuyez sur un badge pour le débloquer ou voir ses conditions
          </p>
        </div>

        {toast && <div className="toast" style={{ borderColor: 'var(--gold)', color: 'var(--gold-light)', boxShadow: '0 0 20px rgba(212,160,23,0.3)' }}>{toast}</div>}
      </div>
    );
  }

  // World view (default)
  return (
    <div className="fade-in">
      <div className="screen-header" style={{ background: 'linear-gradient(180deg, rgba(13,71,161,0.3) 0%, transparent 100%)' }}>
        <h1>
          <span style={{ color: 'var(--blue-light)' }}>فضاء</span>
          {' '}FADA&apos;
        </h1>
        <span className="pill pill-blue">6/6 en ligne</span>
      </div>

      {/* World Image */}
      <div className="fada-world" style={{ marginBottom: 20 }}>
        <img src={heroImg} alt="RAWI Virtual World — Jemaa el-Fna" />
        <div className="fada-overlay" />

        {/* Floating Avatars */}
        <div className="avatar-cluster" style={{ top: '30%', left: '20%' }}>
          <div className="avatar-dot">👩</div>
          <div className="avatar-dot" style={{ marginTop: 16 }}>👨</div>
          <div className="avatar-dot">🧒</div>
        </div>

        {/* World Title */}
        <div style={{
          position: 'absolute', bottom: 16, left: 16, right: 16,
          display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
        }}>
          <div>
            <p style={{ fontWeight: 900, fontSize: 16 }}>حلقة جمعة الفنا</p>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>Cercle Virtuel · 6 participants</p>
          </div>
          <span className="pill pill-blue" style={{ flexShrink: 0 }}>🔴 Live</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
        <button
          className="btn btn-blue w-full"
          style={{ fontSize: 14, padding: '14px' }}
          onClick={() => showToast('🌐 Vous avez rejoint la Halqa virtuelle!')}
          id="fada-join-btn"
        >
          🌐 Rejoindre la Halqa (6/6)
        </button>
        <div style={{ display: 'flex', gap: 10 }}>
          <button
            className="btn btn-ghost"
            style={{ flex: 1, fontSize: 13 }}
            onClick={() => showToast('🧑‍🎨 Créateur d\'avatar — Bientôt disponible!')}
            id="fada-avatar-btn"
          >
            🧑‍🎨 Créer Avatar
          </button>
          <button
            className="btn btn-ghost"
            style={{ flex: 1, fontSize: 13 }}
            onClick={() => setView('ar')}
            id="fada-ar-btn"
          >
            📍 Sites AR
          </button>
        </div>
      </div>

      {/* Personas Section */}
      <p className="section-title">قصص المستخدمين — Personas</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '0 20px', marginBottom: 20 }}>
        {personas.map((p, i) => (
          <div key={p.id} className="card" style={{ display: 'flex', gap: 12, padding: '14px', alignItems: 'center' }}>
            <img
              src={p.image}
              alt={p.name}
              style={{ width: 52, height: 52, borderRadius: '50%', objectFit: 'cover', border: `2px solid ${p.color}` }}
            />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'baseline', marginBottom: 2 }}>
                <p style={{ fontSize: 15, fontWeight: 900 }}>{p.name}</p>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{p.city} · {p.age} ans</span>
              </div>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>{p.roleFr}</p>
              <p style={{ fontSize: 12, fontStyle: 'italic', color: 'var(--text-muted)', lineHeight: 1.4 }}>"{p.quoteFr}"</p>
              <span
                className="pill"
                style={{
                  marginTop: 6,
                  background: `${p.color}22`,
                  color: p.color === '#1B5E20' ? 'var(--green-light)' : p.color === '#C41E3A' ? 'var(--red-light)' : 'var(--blue-light)',
                  border: `1px solid ${p.color}44`,
                  fontSize: 10,
                }}
              >
                {p.feature}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Gamification CTA */}
      <div style={{ padding: '0 20px 20px' }}>
        <button
          className="btn w-full"
          style={{
            background: 'linear-gradient(135deg, rgba(212,160,23,0.2), rgba(212,160,23,0.05))',
            border: '1px solid rgba(212,160,23,0.4)',
            color: 'var(--gold-light)',
            fontSize: 14, padding: '14px',
            borderRadius: 'var(--radius-md)',
          }}
          onClick={() => setView('badges')}
          id="fada-badges-btn"
        >
          🏆 Mes Badges — {unlockedBadges.size}/{badges.length} débloqués
        </button>
      </div>

      {toast && (
        <div className="toast" style={{ borderColor: 'var(--blue-light)', color: 'var(--blue-light)', boxShadow: 'var(--shadow-glow-blue)' }}>
          {toast}
        </div>
      )}
    </div>
  );
}
