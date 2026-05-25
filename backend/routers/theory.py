from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from services.mimo_client import call_mimo, extract_json

router = APIRouter()

class ChordRequest(BaseModel):
    key: str = "C"
    style: str = "pop"
    complexity: str = "simple"
    mood: str = "happy"

class ProgressionRequest(BaseModel):
    progression: str
    key: str = "C"

@router.post("/chords")
async def generate_chords(req: ChordRequest):
    prompt = f"""You are MiMo Lyric, a music theory expert. Generate chord progressions.

Key: {req.key}
Style: {req.style}
Complexity: {req.complexity}
Mood: {req.mood}

Return a JSON object with:
- "key": the key
- "scale": notes in the scale
- "progressions": array of 3 progressions, each with:
  - "name": progression name (e.g. "I-V-vi-IV")
  - "chords": array of chord names
  - "numerals": Roman numeral analysis
  - "description": when/why to use this
  - "famous_songs": array of 2-3 songs using this progression
- "scales_to_try": array of 2-3 alternative scales/modes
- "tips": array of 2-3 composition tips for this key/mood

Return ONLY the JSON."""

    try:
        result = await call_mimo(prompt)
        data = extract_json(result)
        return {"status": "success", "theory": data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/analyze-progression")
async def analyze_progression(req: ProgressionRequest):
    prompt = f"""You are MiMo Lyric. Analyze this chord progression: {req.progression}
Key context: {req.key}

Return a JSON object with:
- "progression": the input
- "key_detected": detected key
- "roman_numerals": Roman numeral analysis
- "mood": mood/emotion conveyed
- "genre_fit": array of genres this fits
- "variations": array of 3 variations (add 7ths, sus, inversions)
- "melody_suggestions": array of 3 melody tips over this progression
- "bass_line": suggested bass line pattern
- "famous_examples": array of 2-3 songs using similar progression

Return ONLY the JSON."""

    try:
        result = await call_mimo(prompt)
        data = extract_json(result)
        return {"status": "success", "analysis": data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/explain")
async def explain_concept(concept: str):
    prompt = f"""You are MiMo Lyric. Explain this music theory concept: {concept}

Return a JSON object with:
- "concept": the concept
- "simple_explanation": ELI5 version
- "detailed_explanation": thorough explanation
- "examples": array of 3 practical examples
- "related_concepts": array of related topics
- "practice_tips": array of 2-3 ways to practice this
- "in_popular_music": array of 2-3 songs that demonstrate this concept

Return ONLY the JSON."""

    try:
        result = await call_mimo(prompt)
        data = extract_json(result)
        return {"status": "success", "explanation": data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
