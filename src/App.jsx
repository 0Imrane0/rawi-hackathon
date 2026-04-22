import { useState, useCallback } from 'react';
import WorldView from './views/WorldView';
import FlatListView from './views/FlatListView';
import CirclePanel from './panels/CirclePanel';
import ReadingPanel from './panels/ReadingPanel';
import SearchModal from './modals/SearchModal';
import RecordingModal from './modals/RecordingModal';
import OnboardingScreen from './screens/OnboardingScreen';
import XPFlash, { XP_EVENTS } from './components/XPFlash';
import ProfileModal from './components/ProfileModal';
import logoImg from './assets/logo.png';

export default function App() {
  const [phase, setPhase] = useState('onboarding'); // 'onboarding' | 'app'
  const [mode, setMode] = useState('world');
  const [activeCircle, setActiveCircle] = useState(null);
  const [activeBook, setActiveBook] = useState(null);
  const [showSearch, setShowSearch] = useState(false);
  const [showRecording, setShowRecording] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [toast, setToast] = useState(null);
  const [xp, setXp] = useState(245);
  const [xpFlash, setXpFlash] = useState(null);

  const showToast = useCallback((msg, color = 'var(--green-light)') => {
    setToast({ msg, color });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const triggerXP = useCallback((eventKey) => {
    const event = XP_EVENTS[eventKey];
    if (!event) return;
    setXp(prev => prev + event.xp);
    setXpFlash({ ...event, key: Date.now() });
    setTimeout(() => setXpFlash(null), 3200);
  }, []);

  const openCircle = useCallback((circle) => {
    setActiveCircle(circle);
    setActiveBook(null);
    setShowSearch(false);
    triggerXP('JOIN_CIRCLE');
  }, [triggerXP]);

  const openBook = useCallback((book) => {
    setActiveBook(book);
    setShowSearch(false);
    triggerXP('OPEN_BOOK');
  }, [triggerXP]);

  const closeAll = useCallback(() => {
    setActiveBook(null);
    setActiveCircle(null);
  }, []);

  if (phase === 'onboarding') {
    return (
      <div className="phone-shell">
        <OnboardingScreen onEnter={(selectedMode) => {
          setMode(selectedMode);
          setPhase('app');
        }} />
      </div>
    );
  }

  return (
    <div className="phone-shell">
      {/* ── Status Bar ── */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '12px 20px 4px', fontSize: '12px', fontWeight: 700,
        color: 'var(--text-muted)', flexShrink: 0, zIndex: 10, position: 'relative',
        background: mode === 'flat' ? 'rgba(15,30,16,0.97)' : 'linear-gradient(180deg, rgba(15,30,16,0.95) 0%, transparent 100%)',
      }}>
        <span>01:19</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <img src={logoImg} alt="RAWI" style={{ width: 18, height: 18, objectFit: 'contain' }} />
          <span style={{ color: 'var(--green-light)', fontWeight: 900, fontSize: 13, letterSpacing: 1 }}>RAWI</span>
          <span style={{ fontSize: 9, color: 'var(--text-faint)', fontWeight: 600 }}>راوي</span>
        </div>
        {/* XP indicator — tap to open profile */}
        <button
          onClick={() => setShowProfile(true)}
          id="status-xp-btn"
          style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
        >
          <span style={{ fontSize: 9, color: 'var(--gold-light)', fontWeight: 800 }}>⚡{xp} XP</span>
          <span style={{ fontSize: 9, color: 'var(--text-faint)' }}>👤</span>
        </button>
      </div>

      {/* ── Main Content ── */}
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        {/* Base view */}
        {mode === 'world' ? (
          <WorldView
            onCircleSelect={openCircle}
            onSearchOpen={() => setShowSearch(true)}
            onToggleMode={() => setMode('flat')}
          />
        ) : (
          <FlatListView
            onCircleSelect={openCircle}
            onBookSelect={openBook}
            onSearchOpen={() => setShowSearch(true)}
            onToggleMode={() => setMode('world')}
          />
        )}

        {/* Circle panel backdrop */}
        {activeCircle && !activeBook && (
          <div className="panel-backdrop" onClick={closeAll} />
        )}

        {/* Circle panel */}
        {activeCircle && (
          <CirclePanel
            circle={activeCircle}
            onClose={() => { setActiveCircle(null); setActiveBook(null); }}
            onBookSelect={openBook}
            onRecord={() => setShowRecording(true)}
            onXP={triggerXP}
          />
        )}

        {/* Reading panel */}
        {activeBook && (
          <>
            <div className="panel-backdrop" style={{ zIndex: 59 }} onClick={() => setActiveBook(null)} />
            <ReadingPanel
              book={activeBook}
              fromCircle={activeCircle}
              onClose={() => setActiveBook(null)}
              onGoToCircle={(circle) => { setActiveBook(null); setActiveCircle(circle); }}
              onXP={triggerXP}
            />
          </>
        )}

        {/* Search modal */}
        {showSearch && (
          <SearchModal
            onClose={() => setShowSearch(false)}
            onBookSelect={openBook}
            onCircleSelect={openCircle}
          />
        )}

        {/* Recording modal */}
        {showRecording && (
          <RecordingModal
            circle={activeCircle}
            onClose={() => setShowRecording(false)}
            onSent={() => {
              setShowRecording(false);
              triggerXP('RECORD_STORY');
              showToast(`✅ قصتك وصلت لـ #${activeCircle?.name || 'الحلقة'}!`);
            }}
          />
        )}

        {/* Profile modal */}
        {showProfile && (
          <ProfileModal xp={xp} onClose={() => setShowProfile(false)} />
        )}

        {/* XP Flash */}
        {xpFlash && <XPFlash key={xpFlash.key} flash={xpFlash} xp={xp} />}

        {/* Toast */}
        {toast && (
          <div className="toast" style={{ borderColor: toast.color, color: toast.color }}>
            {toast.msg}
          </div>
        )}
      </div>
    </div>
  );
}
