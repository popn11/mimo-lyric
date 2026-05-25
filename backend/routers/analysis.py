from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from services.mimo_client import call_mimo, extract_json
from database.db import get_db

router = APIRouter()

class SongAnalysisRequest(BaseModel):
    lyrics: str
    title: str = ""

class GenreClassificationRequest(BaseModel):
    description: str

@router.post("/song")
async def analyze_song(req: SongAnalysisRequest):
    prompt = f"""You are MiMo Lyric, a music analyst. Analyze this song.

Title: {req.title or "Unknown"}
Lyrics:
{req.lyrics}

Return a JSON object with:
- "title": detected or provided title
- "themes": array of themes
- "mood": overall mood
- "emotion_progression": how emotions change through the song
- "literary_devices": array of objects with "device" and "example" from lyrics
- "rhyme_scheme": detected rhyme scheme
- "syllable_pattern": description of rhythmic pattern
- "complexity_score": 0-100 (lyrical complexity)
- "originality_score": 0-100
- "singability_score": 0-100
- "interpretation": possible interpretations
- "target_audience": who this resonates with
- "improvement_suggestions": array of 3 constructive suggestions

Return ONLY the JSON."""

    try:
        result = await call_mimo(prompt)
        data = extract_json(result)

        db = get_db()
        db.execute("INSERT INTO analysis_history (type, input_data, result) VALUES (?, ?, ?)",
                   ("song_analysis", req.title, result))
        db.commit()
        db.close()

        return {"status": "success", "analysis": data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/genre")
async def classify_genre(req: GenreClassificationRequest):
    prompt = f"""You are MiMo Lyric. Classify the genre based on this description: "{req.description}"

Return a JSON object with:
- "primary_genre": main genre
- "sub_genres": array of sub-genres
- "characteristics": array of musical characteristics
- "tempo_range": typical BPM range
- "instruments": typical instruments used
- "similar_artists": array of 5 artists in this genre
- "history": brief 2-3 sentence genre history
- "modern_examples": array of 3 modern songs in this genre

Return ONLY the JSON."""

    try:
        result = await call_mimo(prompt)
        data = extract_json(result)
        return {"status": "success", "genre": data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/compare")
async def compare_songs(songs: str):
    song_list = [s.strip() for s in songs.split(",")]
    prompt = f"""You are MiMo Lyric. Compare these songs: {', '.join(song_list)}

Return a JSON object with:
- "comparison": array of objects with "song", "mood", "themes", "complexity", "uniqueness_score" 0-100
- "common_themes": shared themes across songs
- "differences": key differences
- "connection": how these songs relate to each other
- "playlist_curation": why these songs work together

Return ONLY the JSON."""

    try:
        result = await call_mimo(prompt)
        data = extract_json(result)
        return {"status": "success", "comparison": data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/history")
async def get_history(limit: int = 20):
    db = get_db()
    rows = db.execute("SELECT * FROM analysis_history ORDER BY created_at DESC LIMIT ?", (limit,)).fetchall()
    db.close()
    return {"history": [dict(r) for r in rows]}
