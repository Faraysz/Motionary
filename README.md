# Motionary

<p align="center">
  <strong>Creative Motion. Digital Stories.</strong>
</p>

<p align="center">
  A creative video production workspace powered by <strong>Remotion</strong>, <strong>React</strong>, and AI-assisted workflows.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Remotion-4.0.547-blue?style=flat-square" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square" />
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square" />
  <img src="https://img.shields.io/badge/Status-In%20Development-orange?style=flat-square" />
</p>

---

## About

**Motionary** is a creative video production workspace designed to explore the intersection of motion design, programming, and artificial intelligence.

Built with Remotion and React, it enables video creation through code, bringing together dynamic animations, visual storytelling, synchronized audio, and automated captioning.

The project focuses on creating engaging digital experiences through modern video production techniques and AI-assisted development workflows.

## Vision

To transform creative ideas into compelling visual stories through code, motion, and technology.

## Features

- **Programmatic Video Creation** — Build videos using React components and Remotion.
- **Motion Graphics** — Create dynamic animations, transitions, and visual effects.
- **Automated Captioning** — Generate video captions using Whisper.cpp.
- **AI-Assisted Workflow** — Explore AI agents to accelerate creative development.
- **Reusable Components** — Organize animations and scenes into reusable components.
- **Video Rendering** — Render compositions into video files.

## Tech Stack

| Technology | Purpose |
|---|---|
| [Remotion](https://www.remotion.dev/) | Programmatic video production |
| [React](https://react.dev/) | Component-based development |
| [TypeScript](https://www.typescriptlang.org/) | Type-safe development |
| [Whisper.cpp](https://github.com/ggml-org/whisper.cpp) | Automatic speech recognition |
| [Node.js](https://nodejs.org/) | Runtime environment |
| [AI Agents](https://antigravity.google/) | AI-assisted development |

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.13+
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/Faraysz/Motionary.git
```

Navigate into the project:

```bash
cd Motionary
```

Install dependencies:

```bash
npm install
```

### Development

Start Remotion Studio:

```bash
npm run dev
```

This opens the Remotion preview environment where you can explore and develop video compositions.

### Rendering

Render your video:

```bash
npx remotion render
```

### Create Subtitles

Generate captions for videos inside the `public` directory:

```bash
npm run create-subtitles
```

Generate captions for a specific video:

```bash
node sub.mjs public/sample-video.mp4
```

For subtitle configuration, see `whisper-config.mjs`.

## Project Structure

```text
Motionary/
├── public/
│   └── assets/
├── src/
│   ├── CaptionedVideo/
│   ├── Root.tsx
│   ├── index.ts
│   ├── index.css
│   └── load-font.ts
├── remotion.config.ts
├── whisper-config.mjs
├── sub.mjs
├── package.json
└── README.md
```

## Creative Workflow

Motionary explores a production workflow that combines:

1. **Concept Development** — Transform ideas into visual concepts.
2. **Creative Direction** — Define storytelling, composition, and visual identity.
3. **Motion Development** — Build animations and transitions with Remotion.
4. **Audio & Captions** — Integrate sound, narration, and subtitles.
5. **Rendering** — Export the final video composition.

## Project Status

Motionary is currently under development.

New experiments, creative techniques, and AI-assisted production workflows will be explored as the project evolves.

## License

This project is currently marked as unlicensed. All rights reserved unless otherwise specified.

---

<p align="center">
  <strong>MOTIONARY</strong>
  <br />
  <em>Turn Ideas Into Motion.</em>
</p>
