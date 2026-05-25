from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from services.mimo_client import call_mimo, extract_json
from database.db import get_db

router = APIRouter()

class PlaylistRequest(BaseModel):
    mood: str
    genre: str = "mixed"
    era: str = "modern"
    count: int = 15
    energy_curve: str = "build"  # build, flat, wave, peak-start

class DiscoverRequest(BaseModel):
    artist: str
    count: int = 10

@router.post("/generate")
async def generate_playlist(req: PlaylistRequest):
    prompt = f"""You are MiMo Lyric, a music curator. Create a playlist.

Mood: {req.mood}
Genre preference: {req.genre}
Era: {req.era}
Number of tracks: {req.count}
Energy curve: {req.energy_curve}

Return a JSON object with:
- "playlist_name": creative playlist name
- "description": 2-3 sentence description
- "mood": the mood
- "total_duration": estimated total duration
- "tracks": array of {req.count} objects with:
  - "position": track number
  - "title": song title
  - "artist": artist name
  - "genre": genre
  - "mood": track mood
  - "energy": 1-10
  - "why": why this track fits
- "energy_curve": description of the energy flow
- "similar_playlists": array of 3 Spotify-style playlist names

Return ONLY the JSON."""

    try:
        result = await call_mimo(prompt)
        data = extract_json(result)

        db = get_db()
        db.execute("INSERT INTO playlists (name, description, tracks) VALUES (?, ?, ?)",
                   (data.get("playlist_name", ""), data.get("description", ""), str(data.get("tracks", []))))
        db.commit()
        db.close()

        return {"status": "success", "playlist": data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/discover")
async def discover_music(req: DiscoverRequest):
    prompt = f"""You are MiMo Lyric. The user likes {req.artist}. Suggest {req.count} similar artists/songs.

Return a JSON object with:
- "based_on": "{req.artist}"
- "recommendations": array of {req.count} objects with:
  - "song": song title
  - "artist": artist name
  - "why_similar": why the fan would like this
  - "genre": genre
  - "popularity": "mainstream" | "indie" | "underground"
- "related_genres": array of genres to explore
- "rabbit_hole": array of 3 deep-cut suggestions for the adventurous listener

Return ONLY the JSON."""

    try:
        result = await call_mimo(prompt)
        data = extract_json(result)
        return {"status": "success", "discover": data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/saved")
async def get_saved_playlists():
    db = get_db()
    rows = db.execute("SELECT * FROM playlists ORDER BY created_at DESC LIMIT 20").fetchall()
    db.close()
    return {"playlists": [dict(r) for r in rows]}
