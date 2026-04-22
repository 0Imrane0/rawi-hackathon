# RAWI — The Global Oral Knowledge Ecosystem
### راوي — عالم واحد، كل الحكايات

> **Rabat Smart Book 2026 Hackathon** · Morocco First. World Next. Voice Always.

---

## What is RAWI?

RAWI is not a reading app. Not a podcast platform. Not a social network.

**RAWI is a digital Jemaa el-Fna.**

Imagine walking into the famous square in Marrakech at night. You see circles of storytellers (HALQA). You can join any circle and listen. While listening, someone references a book — you read it right there (KITAAB). You discuss it, record your response. All in ONE living world (FADA').

**RAWI digitizes this 1000-year-old Moroccan tradition of oral knowledge sharing.**

---

## The Three Pillars (One World)

| Pillar | Arabic | Role |
|--------|--------|------|
| **HALQA** | حلقة | Storytelling circles — the heart of the world |
| **KITAAB** | كتاب | Books discovered *inside* circles, not separately |
| **FADA'** | فضاء | The world itself — an isometric Jemaa el-Fna |

> These are **NOT** three separate apps. They are one unified ecosystem.

---

## Key Features

### 🌍 Immersive World View
- 2.5D isometric Jemaa el-Fna map
- 6 live circle markers (pulsing, color-coded)
- Tap any circle → it slides up with narrator, stories, related books

### 📖 KITAAB Integration
- Books discovered inside circles, not a separate library tab
- 3 accessibility modes: Normal / High Contrast / Dyslexia
- TTS audio playback in Darija (ar-MA)
- Reading panel slides over circle panel (layered, connected)

### ⭕ HALQA Circles
- 6 active circles: #3ilm (Science), #9raya (Reading), #din (Religion), #Ta3lim (Education), #Hagg (Local stories), #Jadid (New)
- Avatar ring visualization (narrator in center)
- Like, play, record response — all in one panel

### 📡 Offline First
- Bluetooth mesh sync simulation
- 500 books cached for offline access
- Khalid's classroom use case (rural Morocco, no internet)

### ♿ Accessibility
- Dyslexia mode (larger font, cream background, word spacing)
- High contrast mode (white on black)
- TTS in Darija — knowledge heard, not just read
- Flat list mode toggle for users who prefer simple UI

### 🎮 Gamification
- XP system: +10 (like), +20 (play), +30 (open book), +50 (record)
- Level progression: Mubtadi → Qari → Rawi → Hakeem → Ustadh
- Badge collection (8 badges, locked/unlocked)
- Activity feed in profile

---

## Three Personas

| Persona | Context | RAWI Use Case |
|---------|---------|---------------|
| **Fatima**, 22, Marrakech | Visually impaired student | Search Les Misérables → Dyslexia mode → TTS → Join #9raya → Record response |
| **Khalid**, 35, Ouarzazate | Rural teacher, no internet | Create #Ta3lim → Bluetooth sync → 30 students hear solar energy lesson offline |
| **Amira**, 17, Fès | Gen Z explorer | Join circles → Earn XP → Record stories → Level up → Collect badges |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Styling | Vanilla CSS (custom design system) |
| Audio | Web SpeechSynthesis API (Darija TTS, `ar-MA`) |
| Icons | Lucide React |
| Data | Mock data (no backend needed for demo) |
| Fonts | Cairo (Google Fonts) |

---

## Running Locally

```bash
cd rawi-hackathon
npm install
npm run dev
# Opens at http://localhost:5173
```

---

## Project Structure

```
rawi-hackathon/src/
├── App.jsx                    # State machine (onboarding → world)
├── index.css                  # Full design system (Moroccan palette)
├── data/mockData.js           # 5 books + 6 circles + badges
│
├── screens/
│   └── OnboardingScreen.jsx   # First screen: concept + mode toggle
│
├── views/
│   ├── WorldView.jsx          # 2.5D world map + circle markers
│   └── FlatListView.jsx       # Accessible list mode
│
├── panels/
│   ├── CirclePanel.jsx        # Circle detail (TTS, avatar ring, books)
│   └── ReadingPanel.jsx       # Book reading (TTS, 3 modes, circle link)
│
├── modals/
│   ├── SearchModal.jsx        # Search books + circles together
│   └── RecordingModal.jsx     # Voice recording with waveform
│
└── components/
    ├── XPFlash.jsx            # Floating XP notification
    └── ProfileModal.jsx       # Profile: circles, books, badges, activity
```

---

## Design Philosophy

> *"The user never thinks 'which layer should I use?' They think: 'What do I want to do right now?'"*
> — description.txt

- **One world** — FADA' is the environment, not a feature
- **Darija first** — Morocco's living language (75% literacy rate higher than Fusha)
- **Community over consumption** — Circles generate content, not just consume it
- **Heritage rooted** — The halqa format is 1000+ years old. RAWI preserves it digitally.

---

## Hackathon Context

**Event:** Rabat Smart Book 2026  
**Format:** 5-day sprint + live presentation (April 29, Rabat)  
**Submission:** Pitch deck + GitHub + Demo  

---

## Business Model (Brief)

**B2B:**
- Ministry of Education (Khalid use case — rural schools)
- Universities & cultural institutes

**B2C:**
- Freemium: public circles
- Premium: 39 MAD/month (private circles, unlimited offline books)

**Partnerships:**
- UNESCO (oral heritage preservation)
- OCP Group (rural education CSR)

**Market:** 37M Moroccans + 5M diaspora + 300M Arabic speakers

---

## Tagline

```
Morocco First. World Next. Voice Always.
المغرب أولاً. العالم بعدين. الصوت دائماً.
```

---

*RAWI — رَاوِي — The one who narrates. The one who preserves. The one who connects.*
