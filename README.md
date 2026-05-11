# Canvas Video Player

A custom video player that composites a background image and video on a Three.js canvas, with a synced word-level transcript sidebar.

## Tech Stack
- **React 18 + TypeScript** — UI
- **Three.js** — canvas compositor (background plane + video plane)
- **Redux Toolkit** — centralized state (playback, sliders, skip/select)
- **MUI v5** — components and theming
- **Vite** — build tool

---

## Setup

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
```

---

## Adding Your Assets

| Asset | Where to place |
|---|---|
| Video | `public/assets/video.mp4` |
| Background image | `public/assets/background.jpg` |
| Transcript JSON | `src/data/transcript.json` |

### transcript.json format

```json
{
  "text": "Full transcript text here",
  "words": [
    { "text": "Hey,",  "start": 0.0, "end": 0.5, "type": "word" },
    { "text": "there", "start": 0.6, "end": 0.9, "type": "word" }
  ]
}
```

---

## Project Structure

```
src/
├── components/
│   ├── ThreePlayer.tsx        # Three.js compositor — background + video planes
│   ├── TranscriptSidebar.tsx  # Word sync, highlight, skip/unskip, auto-scroll
│   ├── VideoControls.tsx      # Padding & rounding sliders
│   └── PlaybackBar.tsx        # Seekable timeline + play/pause
├── store/
│   ├── index.ts               # Redux store
│   └── playerSlice.ts         # All state & actions (RTK)
├── hooks/
│   ├── useRedux.ts            # Typed dispatch/selector
│   └── usePlaybackEngine.ts   # RAF engine: time advance, skip-over, video sync
├── data/
│   ├── transcript.ts          # Mock API wrapper + JSON import
│   └── transcript.json        # ← Replace with your transcript
├── types/index.ts
├── App.tsx
└── main.tsx

public/
└── assets/
    ├── video.mp4              # ← Your video
    └── background.jpg         # ← Your background image
```

---

## Swapping in a Real API

In `src/data/transcript.ts`, replace the mock:

```ts
export async function fetchTranscript(): Promise<Transcript> {
  const res = await fetch('https://your-api.com/transcript/123');
  return res.json();
}
```

---

## MP4 Export — Architecture

1. **Capture** — `renderer.domElement.captureStream(30)` → `MediaStream` from Three.js canvas
2. **Audio** — `video.captureStream()` merged into the same stream via `AudioContext`
3. **Record** — `MediaRecorder` → chunks of `video/webm`
4. **Convert** — `ffmpeg.wasm` in a Web Worker remuxes WebM → MP4 (H.264 / AAC)
5. **Performance** — For long videos: render headlessly frame-by-frame (advance `currentTime` by `1/fps` per frame) instead of real-time capture — avoids dropped frames and exports faster than realtime
6. **Progress** — Track encoded chunk sizes vs estimated total for a progress bar

---

## Deploy to Vercel

```bash
npm run build
# Push to GitHub → connect repo in Vercel dashboard
# Vite preset auto-detected, no config needed
```
