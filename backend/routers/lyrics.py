from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from services.mimo_client import call_mimo, extract_json
from database.db import get_db

router = APIRouter()

class LyricsRequest(BaseModel):
    theme: str
    genre: str = "pop"
    mood: str = "upbeat"
    language: str = "english"
    structure: str = "verse-chorus-verse-chorus-bridge-chorus"
    rhyme_scheme: str = "ABAB"
    explicit: bool = False

class RewriteRequest(BaseModel):
    lyrics: str
    style: str = "poetic"
    keep_meaning: bool = True

@router.post("/generate")
async def generate_lyrics(req: LyricsRequest):
    prompt = f"""You are MiMo Lyric, an expert songwriter and lyricist. Write song lyrics.

Theme: {req.theme}
Genre: {req.genre}
Mood: {req.mood}
Language: {req.language}
Song structure: {req.structure}
Rhyme scheme: {req.rhyme_scheme}
Explicit content: {"allowed" if req.explicit else "keep it clean"}

Return a JSON object with:
- "title": creative song title
- "genre": the genre
- "mood": the mood
- "bpm_suggested": suggested BPM range
- "key_suggested": suggested musical key (e.g. "C Major", "A Minor")
- "lyrics": object with sections as keys (e.g. "verse_1", "chorus", "bridge"), each containing the lyrics text
- "full_lyrics": complete lyrics as one string with section labels
- "themes": array of themes explored
- "imagery": array of key imagery/metaphors used
- "songwriter_notes": 2-3 tips for performing/producing this song

Return ONLY the JSON."""

    try:
        result = await call_mimo(prompt)
        data = extract_json(result)

        db = get_db()
        db.execute("INSERT INTO songs (title, genre, mood, lyrics) VALUES (?, ?, ?, ?)",
                   (data.get("title", ""), data.get("genre", ""), data.get("mood", ""),
                    data.get("full_lyrics", "")))
        db.commit()
        db.close()

        return {"status": "success", "song": data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/rewrite")
async def rewrite_lyrics(req: RewriteRequest):
    prompt = f"""You are MiMo Lyric. Rewrite these lyrics in a {req.style} style.
{"Keep the original meaning intact." if req.keep_meaning else "You may change the meaning creatively."}

Original lyrics:
{req.lyrics}

Return a JSON object with:
- "original_preview": first 2 lines of original
- "rewritten": the rewritten lyrics
- "changes": array of strings describing what changed
- "style_applied": the style used
- "mood_shift": how the mood changed (if any)

Return ONLY the JSON."""

    try:
        result = await call_mimo(prompt)
        data = extract_json(result)
        return {"status": "success", "rewrite": data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/rhyme")
async def find_rhymes(word: str, count: int = 10):
    prompt = f"""You are MiMo Lyric. Find rhymes for: "{word}"
Provide {count} rhymes.

Return a JSON object with:
- "word": the input word
- "perfect_rhymes": array of perfect rhymes
- "near_rhymes": array of near/slant rhymes
- "multisyllabic": array of multi-syllable rhymes
- "used_in_songs": array of 2-3 famous song lines that rhyme with this word

Return ONLY the JSON."""

    try:
        result = await call_mimo(prompt)
        data = extract_json(result)
        return {"status": "success", "rhymes": data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/saved")
async def get_saved_songs():
    db = get_db()
    rows = db.execute("SELECT * FROM songs ORDER BY created_at DESC LIMIT 50").fetchall()
    db.close()
    return {"songs": [dict(r) for r in rows]}
