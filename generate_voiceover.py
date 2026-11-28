import asyncio
import os
import edge_tts

VOICE = "id-ID-GadisNeural"
RATE = "+10%"

SCENES = [
    {
        "filename": "voice-scene1.mp3",
        "text": "Stop scrolling! Tiga trik bikin video viral di tahun 2025!"
    },
    {
        "filename": "voice-scene2.mp3",
        "text": "Satu. Hook tiga detik pertama. Jangan pernah basa-basi!"
    },
    {
        "filename": "voice-scene3.mp3",
        "text": "Dua. Gunakan teks kinetik dinamis. Delapan puluh persen orang nonton tanpa suara!"
    },
    {
        "filename": "voice-scene4.mp3",
        "text": "Tiga. Seamless looping. Bikin penonton nonton berulang kali!"
    },
    {
        "filename": "voice-scene5.mp3",
        "text": "Simpan video ini, dan follow untuk tips konten kreator lainnya!"
    }
]

async def generate_scene(scene):
    out_path = os.path.join("public", scene["filename"])
    if os.path.exists(out_path) and os.path.getsize(out_path) > 1000:
        print(f"Already exists: {out_path}")
        return

    for attempt in range(5):
        try:
            print(f"Generating {out_path} (attempt {attempt + 1})...")
            communicate = edge_tts.Communicate(scene["text"], VOICE, rate=RATE)
            await communicate.save(out_path)
            print(f"Success: {out_path}")
            await asyncio.sleep(1.5)
            return
        except Exception as e:
            print(f"Attempt {attempt + 1} failed: {e}")
            await asyncio.sleep(2 * (attempt + 1))
    
    raise RuntimeError(f"Failed to generate {out_path}")

async def main():
    os.makedirs("public", exist_ok=True)
    for scene in SCENES:
        await generate_scene(scene)

if __name__ == "__main__":
    asyncio.run(main())
