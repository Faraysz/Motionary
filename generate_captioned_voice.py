import asyncio
import json
import os
import edge_tts

VOICE = "id-ID-GadisNeural"
RATE = "+5%"
TEXT = "Hai teman-teman! Tonton video ini sampai habis. Ini adalah contoh caption otomatis gaya TikTok!"

async def main():
    out_audio = os.path.join("public", "sample-video-voice.mp3")
    for attempt in range(5):
        try:
            print(f"Generating attempt {attempt + 1}...")
            communicate = edge_tts.Communicate(TEXT, VOICE, rate=RATE)
            await communicate.save(out_audio)
            print(f"Generated {out_audio}")
            return
        except Exception as e:
            print(f"Attempt {attempt + 1} failed: {e}")
            await asyncio.sleep(2)

if __name__ == "__main__":
    asyncio.run(main())
