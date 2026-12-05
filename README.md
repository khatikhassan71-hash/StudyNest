# StudyNest — AI-Powered Smart Study Assistant

StudyNest turns lecture links, documents and pasted notes into structured Markdown notes, flashcards, MCQ quizzes and a material-grounded AI tutor.

## Features

- Input through pasted text, YouTube URLs, PDF, DOCX and PPTX (4 MB limit).
- Server-side extraction for PDF/DOCX/PPTX; YouTube transcript-first workflow with Gemini video fallback.
- Gemini structured JSON generation with validation and one retry.
- Notes, flip flashcards, progress tracking, quiz feedback/results and streaming tutor chat.
- Local browser library with open/delete, Markdown download and copy.
- Responsive pastel interface based on the supplied StudyNest Stitch references.

## Requirements

- Node.js 20+
- A Gemini API key from Google AI Studio

## Local setup

```bash
npm install
cp .env.example .env.local
```

Put your **newly generated** key in `.env.local`:

```env
GEMINI_API_KEY=your_key_here
GEMINI_MODEL=gemini-2.5-flash
```

Then run:

```bash
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

1. Push this project to a private or public Git repository (never commit `.env.local`).
2. Import the repository in Vercel.
3. Add `GEMINI_API_KEY` and `GEMINI_MODEL` in Project Settings → Environment Variables.
4. Deploy. The API routes run server-side; the Gemini key is never sent to the browser.

## Security

A Gemini key pasted into a chat, source file, screenshot or repository should be considered compromised. Revoke it in Google AI Studio and create a replacement. Store the replacement only in `.env.local` locally and Vercel environment variables in production. `.env.local` is ignored by Git.

## Screenshots

Add screenshots of the landing page, upload flow, notes, flashcards, quiz and chat here after running the application.

## Notes / limitations

- Study sets are stored in the current browser's localStorage; clearing browser data removes them and they do not sync across devices.
- Gemini video URL ingestion depends on model/API support and video availability. Transcript retrieval is attempted first.
- Large source text is safely capped before generation to keep requests within practical context limits.
