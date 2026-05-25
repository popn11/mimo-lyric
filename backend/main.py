from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database.db import init_db
from routers import lyrics, theory, playlist, analysis

app = FastAPI(title="MiMo Lyric", description="AI Music Studio powered by MiMo V2.5")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(lyrics.router, prefix="/api/lyrics", tags=["Lyrics"])
app.include_router(theory.router, prefix="/api/theory", tags=["Music Theory"])
app.include_router(playlist.router, prefix="/api/playlist", tags=["Playlist"])
app.include_router(analysis.router, prefix="/api/analysis", tags=["Analysis"])

@app.on_event("startup")
async def startup():
    init_db()

@app.get("/api/health")
async def health():
    return {"status": "ok", "model": "mimo-v2.5-pro", "engine": "MiMo Lyric"}
