# ClipScript

Turn any video into text. ClipScript is an AI-powered workspace for transcribing, editing, and repurposing video and audio content — built for creators.

Upload a Reel, podcast clip, or audio file and get a timestamped transcript with AI-generated insights, ready to copy into captions, scripts, or subtitles.

## Features

- **Drag-and-drop upload** — MP4, MOV, MP3, M4A, WAV, and WEBM (up to 500MB)
- **Local transcription** — Files are sent to a local backend; nothing leaves your machine unless you configure otherwise
- **Workspace UI** — Video preview, waveform, timestamped transcript, and editable segments
- **AI insights** — Auto-generated summary, standout quote, and reading time from your transcript
- **Export actions** — Copy to clipboard, download as `.txt`, and quick actions for captions and subtitles
- **Recent transcripts** — History view for past uploads (UI scaffold)

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [TypeScript](https://www.typescriptlang.org/)
- Geist + Inter typography, Material Symbols icons

## Getting started

### Prerequisites

- Node.js 20+
- A running transcription backend at `http://localhost:8000` (see [Backend](#backend) below)

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Other scripts

```bash
npm run build   # Production build
npm run start   # Start production server
npm run lint    # Run ESLint
```

## Backend

The frontend posts files to:

```
POST http://localhost:8000/api/transcribe
```

Override the API URL with an environment variable:

```bash
NEXT_PUBLIC_API_URL=http://localhost:8000 npm run dev
```

Expected response shape:

```json
{
  "success": true,
  "fileName": "example.mp4",
  "transcript": "Your transcribed text…",
  "wordCount": 42
}
```

If the backend is not running, the app will show a friendly error asking you to start the transcription server locally.

## Project structure

```
src/
├── app/                  # Next.js app shell, layout, and global styles
├── components/
│   ├── layout/           # Navbar, Footer
│   ├── upload/           # Upload zone, URL input row
│   ├── workspace/        # File card, transcript panel, AI insights
│   └── ui/               # Button, Badge, Icon, ErrorBanner
└── lib/                  # API client, validation, formatting, insights
```

## Roadmap

- YouTube / Vimeo URL import
- Instagram link support
- Extract key points, subtitle export, and caption generation
- Persistent transcript history

## License

Private project.
