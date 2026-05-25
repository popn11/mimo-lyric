"use client";
import { useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

type View = "home" | "lyrics" | "chords" | "playlist" | "analyze" | "discover" | "rhyme" | "theory";

export default function Home() {
  const [view, setView] = useState<View>("home");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  // Lyrics
  const [theme, setTheme] = useState("");
  const [genre, setGenre] = useState("pop");
  const [mood, setMood] = useState("upbeat");
  const [language, setLanguage] = useState("english");
  const [structure, setStructure] = useState("verse-chorus-verse-chorus-bridge-chorus");

  // Chords
  const [chordKey, setChordKey] = useState("C");
  const [chordStyle, setChordStyle] = useState("pop");
  const [chordMood, setChordMood] = useState("happy");
  const [chordComplexity, setChordComplexity] = useState("simple");

  // Playlist
  const [playlistMood, setPlaylistMood] = useState("");
  const [playlistGenre, setPlaylistGenre] = useState("mixed");
  const [playlistEra, setPlaylistEra] = useState("modern");
  const [playlistCount, setPlaylistCount] = useState(15);

  // Analyze
  const [analyzeLyrics, setAnalyzeLyrics] = useState("");
  const [analyzeTitle, setAnalyzeTitle] = useState("");

  // Discover
  const [discoverArtist, setDiscoverArtist] = useState("");

  // Rhyme
  const [rhymeWord, setRhymeWord] = useState("");

  // Theory
  const [theoryConcept, setTheoryConcept] = useState("");

  const generateLyrics = async () => {
    setLoading(true); setError(""); setResult(null);
    try {
      const res = await fetch(`${API}/api/lyrics/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ theme, genre, mood, language, structure, rhyme_scheme: "ABAB", explicit: false }),
      });
      const data = await res.json();
      if (data.status === "success") setResult(data.song);
      else setError(data.detail || "Failed");
    } catch (e: any) { setError(e.message); }
    setLoading(false);
  };

  const generateChords = async () => {
    setLoading(true); setError(""); setResult(null);
    try {
      const res = await fetch(`${API}/api/theory/chords`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: chordKey, style: chordStyle, mood: chordMood, complexity: chordComplexity }),
      });
      const data = await res.json();
      if (data.status === "success") setResult(data.theory);
      else setError(data.detail || "Failed");
    } catch (e: any) { setError(e.message); }
    setLoading(false);
  };

  const generatePlaylist = async () => {
    setLoading(true); setError(""); setResult(null);
    try {
      const res = await fetch(`${API}/api/playlist/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mood: playlistMood, genre: playlistGenre, era: playlistEra, count: playlistCount, energy_curve: "build" }),
      });
      const data = await res.json();
      if (data.status === "success") setResult(data.playlist);
      else setError(data.detail || "Failed");
    } catch (e: any) { setError(e.message); }
    setLoading(false);
  };

  const analyzeSong = async () => {
    setLoading(true); setError(""); setResult(null);
    try {
      const res = await fetch(`${API}/api/analysis/song`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lyrics: analyzeLyrics, title: analyzeTitle }),
      });
      const data = await res.json();
      if (data.status === "success") setResult(data.analysis);
      else setError(data.detail || "Failed");
    } catch (e: any) { setError(e.message); }
    setLoading(false);
  };

  const discoverMusic = async () => {
    setLoading(true); setError(""); setResult(null);
    try {
      const res = await fetch(`${API}/api/playlist/discover`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ artist: discoverArtist, count: 10 }),
      });
      const data = await res.json();
      if (data.status === "success") setResult(data.discover);
      else setError(data.detail || "Failed");
    } catch (e: any) { setError(e.message); }
    setLoading(false);
  };

  const findRhymes = async () => {
    setLoading(true); setError(""); setResult(null);
    try {
      const res = await fetch(`${API}/api/lyrics/rhyme?word=${encodeURIComponent(rhymeWord)}&count=10`, { method: "POST" });
      const data = await res.json();
      if (data.status === "success") setResult(data.rhymes);
      else setError(data.detail || "Failed");
    } catch (e: any) { setError(e.message); }
    setLoading(false);
  };

  const explainTheory = async () => {
    setLoading(true); setError(""); setResult(null);
    try {
      const res = await fetch(`${API}/api/theory/explain?concept=${encodeURIComponent(theoryConcept)}`, { method: "POST" });
      const data = await res.json();
      if (data.status === "success") setResult(data.explanation);
      else setError(data.detail || "Failed");
    } catch (e: any) { setError(e.message); }
    setLoading(false);
  };

  const nav = [
    { id: "lyrics" as View, label: "Lyric Writer", icon: " " },
    { id: "chords" as View, label: "Chord Generator", icon: " " },
    { id: "playlist" as View, label: "Playlist Curator", icon: " " },
    { id: "analyze" as View, label: "Song Analyzer", icon: " " },
    { id: "discover" as View, label: "Discover Music", icon: " " },
    { id: "rhyme" as View, label: "Rhyme Finder", icon: " " },
    { id: "theory" as View, label: "Music Theory", icon: " " },
  ];

  return (
    <div className="min-h-screen">
      <header className="border-b border-violet-900/30 bg-black/40 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600 flex items-center justify-center text-lg font-bold text-white shadow-lg shadow-violet-500/30"> </div>
            <div>
              <h1 className="text-xl font-bold text-white">MiMo Lyric</h1>
              <p className="text-xs text-violet-400/70">AI Music Studio</p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-400 text-xs font-medium">MiMo V2.5</span>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8 flex gap-8">
        <nav className="w-56 flex-shrink-0">
          <div className="glass-card p-4 space-y-1 sticky top-24">
            <button onClick={() => { setView("home"); setResult(null); }}
              className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${view === "home" ? "bg-violet-500/20 text-violet-300" : "text-gray-400 hover:text-white hover:bg-white/5"}`}>
              <span className="mr-2"> </span> Dashboard
            </button>
            {nav.map((n) => (
              <button key={n.id} onClick={() => { setView(n.id); setResult(null); }}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${view === n.id ? "bg-violet-500/20 text-violet-300" : "text-gray-400 hover:text-white hover:bg-white/5"}`}>
                <span className="mr-2">{n.icon}</span> {n.label}
              </button>
            ))}
          </div>
        </nav>

        <main className="flex-1 min-w-0">
          {view === "home" && (
            <div className="animate-slide-up">
              <h2 className="text-3xl font-bold text-white mb-2">Welcome to MiMo Lyric</h2>
              <p className="text-gray-400 mb-8">Your AI music studio powered by MiMo V2.5 reasoning engine</p>
              <div className="grid grid-cols-2 gap-4">
                {nav.map((n) => (
                  <button key={n.id} onClick={() => setView(n.id)}
                    className="glass-card p-6 text-left hover:border-violet-500/40 transition-all group">
                    <span className="text-3xl mb-3 block">{n.icon}</span>
                    <h3 className="text-white font-semibold mb-1 group-hover:text-violet-300 transition-colors">{n.label}</h3>
                    <p className="text-gray-500 text-sm">
                      {n.id === "lyrics" && "Write original song lyrics with theme, genre, mood, and structure control"}
                      {n.id === "chords" && "Generate chord progressions with theory analysis and famous examples"}
                      {n.id === "playlist" && "Curate mood-based playlists with energy flow management"}
                      {n.id === "analyze" && "Deep analysis of lyrics: themes, devices, complexity, interpretation"}
                      {n.id === "discover" && "Find new music based on artists you love"}
                      {n.id === "rhyme" && "Perfect, near, and multisyllabic rhymes with song examples"}
                      {n.id === "theory" && "Learn music theory concepts with practical examples"}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Lyric Writer */}
          {view === "lyrics" && (
            <div className="animate-slide-up space-y-6">
              <h2 className="text-2xl font-bold text-white">Lyric Writer</h2>
              <div className="glass-card p-6 space-y-4">
                <div>
                  <label className="text-gray-400 text-sm mb-1 block">Theme / Topic</label>
                  <input value={theme} onChange={e => setTheme(e.target.value)} placeholder="e.g. lost love, city lights, midnight drive..."
                    className="w-full bg-black/40 border border-violet-900/30 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-violet-500/50" />
                </div>
                <div className="grid grid-cols-4 gap-4">
                  <div>
                    <label className="text-gray-400 text-xs mb-1 block">Genre</label>
                    <select value={genre} onChange={e => setGenre(e.target.value)} className="w-full bg-black/40 border border-violet-900/30 rounded-xl px-3 py-2 text-white text-sm focus:outline-none">
                      {["pop","rock","hip-hop","r&b","jazz","country","electronic","indie","folk","ballad","metal","reggae"].map(g => <option key={g} value={g}>{g}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-gray-400 text-xs mb-1 block">Mood</label>
                    <select value={mood} onChange={e => setMood(e.target.value)} className="w-full bg-black/40 border border-violet-900/30 rounded-xl px-3 py-2 text-white text-sm focus:outline-none">
                      {["upbeat","melancholic","energetic","romantic","dark","dreamy","aggressive","peaceful","nostalgic","empowering"].map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-gray-400 text-xs mb-1 block">Language</label>
                    <select value={language} onChange={e => setLanguage(e.target.value)} className="w-full bg-black/40 border border-violet-900/30 rounded-xl px-3 py-2 text-white text-sm focus:outline-none">
                      {["english","indonesian","japanese","korean","spanish","french","malay"].map(l => <option key={l} value={l}>{l}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-gray-400 text-xs mb-1 block">Structure</label>
                    <select value={structure} onChange={e => setStructure(e.target.value)} className="w-full bg-black/40 border border-violet-900/30 rounded-xl px-3 py-2 text-white text-sm focus:outline-none">
                      <option value="verse-chorus-verse-chorus-bridge-chorus">V-C-V-C-B-C</option>
                      <option value="verse-verse-chorus-verse-chorus">V-V-C-V-C</option>
                      <option value="intro-verse-chorus-verse-chorus-bridge-chorus-outro">Full Structure</option>
                      <option value="verse-chorus-verse-chorus">Simple</option>
                    </select>
                  </div>
                </div>
                <button onClick={generateLyrics} disabled={loading}
                  className="px-8 py-3 bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-semibold rounded-xl transition-all">
                  {loading ? "Writing..." : " Write Lyrics"}
                </button>
              </div>
              {result && <LyricsCard data={result} />}
            </div>
          )}

          {/* Chord Generator */}
          {view === "chords" && (
            <div className="animate-slide-up space-y-6">
              <h2 className="text-2xl font-bold text-white">Chord Generator</h2>
              <div className="glass-card p-6 space-y-4">
                <div className="grid grid-cols-4 gap-4">
                  <div>
                    <label className="text-gray-400 text-xs mb-1 block">Key</label>
                    <select value={chordKey} onChange={e => setChordKey(e.target.value)} className="w-full bg-black/40 border border-violet-900/30 rounded-xl px-3 py-2 text-white text-sm focus:outline-none">
                      {["C","C#","D","D#","E","F","F#","G","G#","A","A#","B","Am","Cm","Dm","Em","Fm","Gm","Bm"].map(k => <option key={k} value={k}>{k}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-gray-400 text-xs mb-1 block">Style</label>
                    <select value={chordStyle} onChange={e => setChordStyle(e.target.value)} className="w-full bg-black/40 border border-violet-900/30 rounded-xl px-3 py-2 text-white text-sm focus:outline-none">
                      {["pop","rock","jazz","blues","folk","r&b","bossa nova","lo-fi","worship"].map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-gray-400 text-xs mb-1 block">Mood</label>
                    <select value={chordMood} onChange={e => setChordMood(e.target.value)} className="w-full bg-black/40 border border-violet-900/30 rounded-xl px-3 py-2 text-white text-sm focus:outline-none">
                      {["happy","sad","epic","chill","dark","uplifting","romantic","tense"].map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-gray-400 text-xs mb-1 block">Complexity</label>
                    <select value={chordComplexity} onChange={e => setChordComplexity(e.target.value)} className="w-full bg-black/40 border border-violet-900/30 rounded-xl px-3 py-2 text-white text-sm focus:outline-none">
                      <option value="simple">Simple</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                      <option value="jazz">Jazz</option>
                    </select>
                  </div>
                </div>
                <button onClick={generateChords} disabled={loading}
                  className="px-8 py-3 bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-semibold rounded-xl transition-all">
                  {loading ? "Generating..." : " Generate Chords"}
                </button>
              </div>
              {result && <ChordCard data={result} />}
            </div>
          )}

          {/* Playlist Curator */}
          {view === "playlist" && (
            <div className="animate-slide-up space-y-6">
              <h2 className="text-2xl font-bold text-white">Playlist Curator</h2>
              <div className="glass-card p-6 space-y-4">
                <div className="grid grid-cols-4 gap-4">
                  <div>
                    <label className="text-gray-400 text-xs mb-1 block">Mood</label>
                    <input value={playlistMood} onChange={e => setPlaylistMood(e.target.value)} placeholder="e.g. rainy night, workout..."
                      className="w-full bg-black/40 border border-violet-900/30 rounded-xl px-3 py-2 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-violet-500/50" />
                  </div>
                  <div>
                    <label className="text-gray-400 text-xs mb-1 block">Genre</label>
                    <select value={playlistGenre} onChange={e => setPlaylistGenre(e.target.value)} className="w-full bg-black/40 border border-violet-900/30 rounded-xl px-3 py-2 text-white text-sm focus:outline-none">
                      {["mixed","pop","rock","hip-hop","r&b","electronic","indie","jazz","lo-fi","classical"].map(g => <option key={g} value={g}>{g}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-gray-400 text-xs mb-1 block">Era</label>
                    <select value={playlistEra} onChange={e => setPlaylistEra(e.target.value)} className="w-full bg-black/40 border border-violet-900/30 rounded-xl px-3 py-2 text-white text-sm focus:outline-none">
                      {["modern","2000s","90s","80s","70s","classic","mixed"].map(e2 => <option key={e2} value={e2}>{e2}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-gray-400 text-xs mb-1 block">Tracks</label>
                    <select value={playlistCount} onChange={e => setPlaylistCount(+e.target.value)} className="w-full bg-black/40 border border-violet-900/30 rounded-xl px-3 py-2 text-white text-sm focus:outline-none">
                      {[10,15,20,25,30].map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <button onClick={generatePlaylist} disabled={loading}
                  className="px-8 py-3 bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-semibold rounded-xl transition-all">
                  {loading ? "Curating..." : " Curate Playlist"}
                </button>
              </div>
              {result && result.tracks && <PlaylistCard data={result} />}
            </div>
          )}

          {/* Song Analyzer */}
          {view === "analyze" && (
            <div className="animate-slide-up space-y-6">
              <h2 className="text-2xl font-bold text-white">Song Analyzer</h2>
              <div className="glass-card p-6 space-y-4">
                <div>
                  <label className="text-gray-400 text-sm mb-1 block">Song Title (optional)</label>
                  <input value={analyzeTitle} onChange={e => setAnalyzeTitle(e.target.value)} placeholder="Song name..."
                    className="w-full bg-black/40 border border-violet-900/30 rounded-xl px-4 py-2 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-violet-500/50" />
                </div>
                <div>
                  <label className="text-gray-400 text-sm mb-1 block">Lyrics</label>
                  <textarea value={analyzeLyrics} onChange={e => setAnalyzeLyrics(e.target.value)} rows={8}
                    placeholder="Paste lyrics here..." className="w-full bg-black/40 border border-violet-900/30 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-violet-500/50 font-mono" />
                </div>
                <button onClick={analyzeSong} disabled={loading}
                  className="px-8 py-3 bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-semibold rounded-xl transition-all">
                  {loading ? "Analyzing..." : " Analyze Song"}
                </button>
              </div>
              {result && <AnalysisCard data={result} />}
            </div>
          )}

          {/* Discover Music */}
          {view === "discover" && (
            <div className="animate-slide-up space-y-6">
              <h2 className="text-2xl font-bold text-white">Discover Music</h2>
              <div className="glass-card p-6 flex gap-4">
                <input value={discoverArtist} onChange={e => setDiscoverArtist(e.target.value)} placeholder="Enter an artist you love..."
                  className="flex-1 bg-black/40 border border-violet-900/30 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-violet-500/50" />
                <button onClick={discoverMusic} disabled={loading}
                  className="px-6 py-3 bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-semibold rounded-xl transition-all">
                  {loading ? "Finding..." : " Discover"}
                </button>
              </div>
              {result && result.recommendations && (
                <div className="space-y-3 animate-slide-up">
                  <div className="glass-card p-5">
                    <h3 className="text-violet-400 font-bold mb-3">Because you like {result.based_on}</h3>
                    <div className="space-y-2">
                      {result.recommendations.map((r: any, i: number) => (
                        <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-black/30 hover:bg-black/50 transition-all">
                          <div>
                            <span className="text-white font-medium">{r.song}</span>
                            <span className="text-gray-500 text-sm ml-2">by {r.artist}</span>
                          </div>
                          <span className={`px-2 py-0.5 rounded-full text-xs ${r.popularity === "mainstream" ? "bg-violet-500/20 text-violet-300" : r.popularity === "indie" ? "bg-fuchsia-500/20 text-fuchsia-300" : "bg-indigo-500/20 text-indigo-300"}`}>
                            {r.popularity}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  {result.rabbit_hole && (
                    <div className="glass-card p-5">
                      <h4 className="text-fuchsia-400 font-semibold mb-2">Rabbit Hole</h4>
                      {result.rabbit_hole.map((r: string, i: number) => <p key={i} className="text-gray-300 text-sm">{r}</p>)}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Rhyme Finder */}
          {view === "rhyme" && (
            <div className="animate-slide-up space-y-6">
              <h2 className="text-2xl font-bold text-white">Rhyme Finder</h2>
              <div className="glass-card p-6 flex gap-4">
                <input value={rhymeWord} onChange={e => setRhymeWord(e.target.value)} placeholder="Enter a word..."
                  className="flex-1 bg-black/40 border border-violet-900/30 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-violet-500/50" />
                <button onClick={findRhymes} disabled={loading}
                  className="px-6 py-3 bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-semibold rounded-xl transition-all">
                  {loading ? "Finding..." : " Find Rhymes"}
                </button>
              </div>
              {result && (
                <div className="grid grid-cols-3 gap-4 animate-slide-up">
                  <div className="glass-card p-5">
                    <h4 className="text-violet-400 font-semibold mb-3">Perfect Rhymes</h4>
                    <div className="flex flex-wrap gap-2">
                      {(result.perfect_rhymes || []).map((r: string, i: number) => (
                        <span key={i} className="px-3 py-1 rounded-full bg-violet-500/10 text-violet-300 text-sm">{r}</span>
                      ))}
                    </div>
                  </div>
                  <div className="glass-card p-5">
                    <h4 className="text-fuchsia-400 font-semibold mb-3">Near Rhymes</h4>
                    <div className="flex flex-wrap gap-2">
                      {(result.near_rhymes || []).map((r: string, i: number) => (
                        <span key={i} className="px-3 py-1 rounded-full bg-fuchsia-500/10 text-fuchsia-300 text-sm">{r}</span>
                      ))}
                    </div>
                  </div>
                  <div className="glass-card p-5">
                    <h4 className="text-indigo-400 font-semibold mb-3">Multisyllabic</h4>
                    <div className="flex flex-wrap gap-2">
                      {(result.multisyllabic || []).map((r: string, i: number) => (
                        <span key={i} className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 text-sm">{r}</span>
                      ))}
                    </div>
                  </div>
                  {result.used_in_songs && (
                    <div className="col-span-3 glass-card p-5">
                      <h4 className="text-violet-400 font-semibold mb-2">Used in Songs</h4>
                      {result.used_in_songs.map((s: string, i: number) => <p key={i} className="text-gray-300 text-sm italic">"{s}"</p>)}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Music Theory */}
          {view === "theory" && (
            <div className="animate-slide-up space-y-6">
              <h2 className="text-2xl font-bold text-white">Music Theory</h2>
              <div className="glass-card p-6 flex gap-4">
                <input value={theoryConcept} onChange={e => setTheoryConcept(e.target.value)} placeholder="e.g. circle of fifths, modes, pentatonic scale..."
                  className="flex-1 bg-black/40 border border-violet-900/30 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-violet-500/50" />
                <button onClick={explainTheory} disabled={loading}
                  className="px-6 py-3 bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-semibold rounded-xl transition-all">
                  {loading ? "Explaining..." : " Explain"}
                </button>
              </div>
              {result && (
                <div className="space-y-4 animate-slide-up">
                  <div className="glass-card p-6">
                    <h3 className="text-xl font-bold text-white mb-2">{result.concept}</h3>
                    <p className="text-violet-300 text-sm mb-4">{result.simple_explanation}</p>
                    <p className="text-gray-300 text-sm">{result.detailed_explanation}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="glass-card p-5">
                      <h4 className="text-violet-400 font-semibold mb-2">Examples</h4>
                      {(result.examples || []).map((e: string, i: number) => <p key={i} className="text-gray-300 text-sm mb-1">{e}</p>)}
                    </div>
                    <div className="glass-card p-5">
                      <h4 className="text-fuchsia-400 font-semibold mb-2">In Popular Music</h4>
                      {(result.in_popular_music || []).map((s: string, i: number) => <p key={i} className="text-gray-300 text-sm mb-1">{s}</p>)}
                    </div>
                  </div>
                  {result.practice_tips && (
                    <div className="glass-card p-5">
                      <h4 className="text-indigo-400 font-semibold mb-2">Practice Tips</h4>
                      {result.practice_tips.map((t: string, i: number) => <p key={i} className="text-gray-300 text-sm">{t}</p>)}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {error && <div className="mt-4 glass-card p-4 border-red-500/30 bg-red-500/10"><p className="text-red-400">{error}</p></div>}
        </main>
      </div>
    </div>
  );
}

function LyricsCard({ data }: { data: any }) {
  return (
    <div className="space-y-4 animate-slide-up">
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-bold text-white">{data.title}</h3>
          <div className="flex gap-2">
            <span className="px-3 py-1 rounded-full bg-violet-500/20 text-violet-300 text-xs">{data.genre}</span>
            <span className="px-3 py-1 rounded-full bg-fuchsia-500/20 text-fuchsia-300 text-xs">{data.mood}</span>
          </div>
        </div>
        <div className="flex gap-4 text-sm text-gray-400">
          {data.bpm_suggested && <span> {data.bpm_suggested} BPM</span>}
          {data.key_suggested && <span> {data.key_suggested}</span>}
        </div>
      </div>

      <div className="glass-card p-6">
        {data.lyrics && typeof data.lyrics === "object" && Object.entries(data.lyrics).map(([section, text]: [string, any]) => (
          <div key={section} className="lyrics-section">
            <h4>{section.replace(/_/g, " ")}</h4>
            <p>{text}</p>
          </div>
        ))}
        {data.full_lyrics && !data.lyrics && (
          <div className="lyrics-section"><p>{data.full_lyrics}</p></div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {data.themes && (
          <div className="glass-card p-5">
            <h4 className="text-violet-400 font-semibold mb-2">Themes</h4>
            <div className="flex flex-wrap gap-2">
              {data.themes.map((t: string, i: number) => (
                <span key={i} className="px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-300 text-xs">{t}</span>
              ))}
            </div>
          </div>
        )}
        {data.imagery && (
          <div className="glass-card p-5">
            <h4 className="text-fuchsia-400 font-semibold mb-2">Imagery & Metaphors</h4>
            <div className="flex flex-wrap gap-2">
              {data.imagery.map((img: string, i: number) => (
                <span key={i} className="px-2 py-0.5 rounded-full bg-fuchsia-500/10 text-fuchsia-300 text-xs">{img}</span>
              ))}
            </div>
          </div>
        )}
      </div>

      {data.songwriter_notes && (
        <div className="glass-card p-5">
          <h4 className="text-violet-400 font-semibold mb-2">Songwriter Notes</h4>
          <p className="text-gray-300 text-sm">{data.songwriter_notes}</p>
        </div>
      )}
    </div>
  );
}

function ChordCard({ data }: { data: any }) {
  return (
    <div className="space-y-4 animate-slide-up">
      <div className="glass-card p-6">
        <h3 className="text-xl font-bold text-white mb-2">Key of {data.key}</h3>
        {data.scale && <p className="text-violet-300 text-sm">Scale: {Array.isArray(data.scale) ? data.scale.join(" - ") : data.scale}</p>}
      </div>

      {(data.progressions || []).map((p: any, i: number) => (
        <div key={i} className="glass-card p-5">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-white font-bold">{p.name}</h4>
            <span className="text-violet-400 text-sm">{p.numerals}</span>
          </div>
          <div className="flex gap-2 flex-wrap mb-3">
            {p.chords.map((c: string, j: number) => (
              <span key={j} className="px-4 py-2 rounded-xl bg-violet-500/20 text-violet-300 font-mono font-bold text-sm">{c}</span>
            ))}
          </div>
          <p className="text-gray-400 text-sm mb-2">{p.description}</p>
          {p.famous_songs && (
            <div className="flex flex-wrap gap-2">
              {p.famous_songs.map((s: string, j: number) => (
                <span key={j} className="px-2 py-0.5 rounded-full bg-black/30 text-gray-500 text-xs">{s}</span>
              ))}
            </div>
          )}
        </div>
      ))}

      {data.tips && (
        <div className="glass-card p-5">
          <h4 className="text-fuchsia-400 font-semibold mb-2">Composition Tips</h4>
          {data.tips.map((t: string, i: number) => <p key={i} className="text-gray-300 text-sm">{t}</p>)}
        </div>
      )}
    </div>
  );
}

function PlaylistCard({ data }: { data: any }) {
  return (
    <div className="space-y-4 animate-slide-up">
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-bold text-white">{data.playlist_name}</h3>
          <span className="text-violet-400 text-sm">{data.total_duration}</span>
        </div>
        <p className="text-gray-400 text-sm">{data.description}</p>
      </div>

      <div className="glass-card p-5">
        <div className="space-y-2">
          {data.tracks.map((t: any, i: number) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-black/30 hover:bg-black/50 transition-all">
              <div className="flex items-center gap-4">
                <span className="text-violet-500 font-mono text-sm w-6">{String(t.position).padStart(2, "0")}</span>
                <div>
                  <p className="text-white font-medium text-sm">{t.title}</p>
                  <p className="text-gray-500 text-xs">{t.artist}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-gray-500 text-xs">{t.genre}</span>
                <div className="w-16 energy-bar"><div className="energy-fill" style={{ width: `${(t.energy || 5) * 10}%` }} /></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AnalysisCard({ data }: { data: any }) {
  return (
    <div className="space-y-4 animate-slide-up">
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-white">{data.title || "Song Analysis"}</h3>
          <div className="flex gap-2">
            <span className="px-3 py-1 rounded-full bg-violet-500/20 text-violet-300 text-xs">{data.mood}</span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-violet-400">{data.complexity_score}/100</p>
            <p className="text-gray-500 text-xs">Complexity</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-fuchsia-400">{data.originality_score}/100</p>
            <p className="text-gray-500 text-xs">Originality</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-indigo-400">{data.singability_score}/100</p>
            <p className="text-gray-500 text-xs">Singability</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="glass-card p-5">
          <h4 className="text-violet-400 font-semibold mb-2">Themes</h4>
          <div className="flex flex-wrap gap-2">
            {(data.themes || []).map((t: string, i: number) => (
              <span key={i} className="px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-300 text-xs">{t}</span>
            ))}
          </div>
        </div>
        <div className="glass-card p-5">
          <h4 className="text-fuchsia-400 font-semibold mb-2">Literary Devices</h4>
          {(data.literary_devices || []).map((d: any, i: number) => (
            <p key={i} className="text-gray-300 text-sm"><span className="text-fuchsia-300 font-medium">{d.device}:</span> {d.example}</p>
          ))}
        </div>
      </div>

      {data.interpretation && (
        <div className="glass-card p-5">
          <h4 className="text-violet-400 font-semibold mb-2">Interpretation</h4>
          <p className="text-gray-300 text-sm">{data.interpretation}</p>
        </div>
      )}

      {data.improvement_suggestions && (
        <div className="glass-card p-5">
          <h4 className="text-indigo-400 font-semibold mb-2">Suggestions</h4>
          {data.improvement_suggestions.map((s: string, i: number) => <p key={i} className="text-gray-300 text-sm">{s}</p>)}
        </div>
      )}
    </div>
  );
}
