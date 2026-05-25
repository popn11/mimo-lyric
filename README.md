#  MiMo Lyric — AI Music Studio

> Your AI-powered songwriting and music analysis studio, powered by **MiMo V2.5** reasoning engine.

##  Features

###  Lyric Writer
- Generate original song lyrics from theme, genre, mood, and language
- Control song structure (verse-chorus-bridge patterns)
- Support for 7 languages (English, Indonesian, Japanese, Korean, Spanish, French, Malay)
- 12 genres, 10 moods to choose from
- BPM and key suggestions for production
- Imagery and metaphor identification
- Songwriter performance tips

###  Chord Generator
- Generate chord progressions in any key
- Style-aware: pop, rock, jazz, blues, folk, R&B, bossa nova, lo-fi, worship
- Roman numeral analysis with famous song examples
- Complexity levels: simple, intermediate, advanced, jazz
- Alternative scales and modes suggestions
- Composition tips for each key/mood combination

###  Playlist Curator
- Mood-based playlist generation with creative names
- Energy flow management (build, flat, wave, peak-start)
- Era filtering (modern, 2000s, 90s, 80s, 70s, classic)
- Per-track energy levels and curation reasoning
- Similar playlist suggestions

###  Song Analyzer
- Deep lyrical analysis: themes, mood, emotion progression
- Literary device detection with examples from lyrics
- Complexity, originality, and singability scoring (0-100)
- Rhyme scheme and syllable pattern detection
- Target audience identification
- Constructive improvement suggestions

###  Discover Music
- Artist-based recommendations (10 songs per search)
- Mainstream, indie, and underground suggestions
- Related genre exploration
- "Rabbit Hole" deep-cut suggestions for adventurous listeners

###  Rhyme Finder
- Perfect rhymes, near/slant rhymes, multisyllabic rhymes
- Famous song examples using each rhyme
- Quick lookup for songwriting sessions

###  Music Theory Explainer
- ELI5 and detailed explanations of any concept
- Practical examples and practice tips
- Popular music demonstrations
- Related concept discovery

##  Architecture

```
┌─────────────────────────────────────────────┐
│          Frontend (Next.js + Tailwind)      │
│    Dark violet/fuchsia creative theme       │
├─────────────────────────────────────────────┤
│             Backend (FastAPI)               │
│  4 routers: lyrics, theory, playlist, anal  │
├─────────────────────────────────────────────┤
│         MiMo V2.5 Reasoning Engine          │
│  Lyric gen, chord theory, curation, NLP    │
├─────────────────────────────────────────────┤
│              SQLite Database                │
│     Songs, playlists, analysis history     │
└─────────────────────────────────────────────┘
```

##  Quick Start

### Prerequisites
- Python 3.11+
- Node.js 18+
- MiMo V2.5 API key from [platform.xiaomimimo.com](https://platform.xiaomimimo.com)

### Setup

```bash
git clone https://github.com/your-username/mimo-lyric.git
cd mimo-lyric
cp .env.example .env
# Edit .env with your MiMo API key

# Backend
cd backend && pip install -r requirements.txt
uvicorn main:app --reload --port 8000

# Frontend (new terminal)
cd frontend && npm install && npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Docker
```bash
docker-compose up --build
```

##  Tech Stack

| Component | Technology |
|-----------|-----------|
| AI Engine | MiMo V2.5 Pro (Xiaomi) |
| Backend | Python 3.11 + FastAPI |
| Database | SQLite |
| Frontend | Next.js 16 + React 19 |
| Styling | Tailwind CSS 3.4 |
| HTTP Client | httpx (async) |

##  API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/lyrics/generate` | Generate song lyrics |
| POST | `/api/lyrics/rewrite` | Rewrite lyrics in different style |
| POST | `/api/lyrics/rhyme` | Find rhymes for a word |
| POST | `/api/theory/chords` | Generate chord progressions |
| POST | `/api/theory/analyze-progression` | Analyze existing progression |
| POST | `/api/theory/explain` | Explain music theory concept |
| POST | `/api/playlist/generate` | Generate mood-based playlist |
| POST | `/api/playlist/discover` | Discover music by artist |
| POST | `/api/analysis/song` | Analyze song lyrics |
| POST | `/api/analysis/genre` | Classify genre from description |
| POST | `/api/analysis/compare` | Compare multiple songs |

##  Powered By

- **MiMo V2.5 Pro** — Xiaomi's advanced reasoning LLM
- Built for the [MiMo Orbit 100T Token Creator Program](https://100t.xiaomimimo.com)

##  License

MIT License
