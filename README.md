# Farewell Card Webapp

A purple-pink-white themed farewell webapp built with Next.js (App Router) for 12 seniors.

## Features

- Landing page with "Happy Farewell" hero section
- Seniors gallery with 12 names and cartoon placeholders
- Per-person password gate before card access
- Personalized card page with placeholder note + placeholder photo memories
- Fully responsive UI designed for mobile and desktop

## Senior List

- Arunima
- Atrayee
- Kaushiki
- Disha
- Parul
- Gaurisha
- Pooja
- Nikhat
- Neha
- Tejas
- Ravi
- Liwash

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build Checks

```bash
npm run lint
npm run build
```

## Where to Edit Content Later

Most placeholder content (cartoons, photo URLs, notes, and temporary passwords) is in:

- `src/lib/seniors.ts`

For these seniors, the **note** is read at build/request time from **`notes/<slug>/note.txt`** when that file exists (fallback text stays in `src/lib/seniors.ts` if the file is missing): **disha**, **gaurisha**, **kaushiki**, **liwas**, **neha**, **parul**, **ravi**, **tejas** (slug matches the folder name, e.g. `notes/disha/note.txt`).

**Photos for every senior** are picked up from (in order):

1. Repo-root **`images/<Name>/`** — served via `/api/content-images/...`
2. If that folder is empty or missing, **`public/images/<Name>/`** — served as `/images/<Name>/...`

Folder names are matched **case-insensitively** (e.g. `images/parul/` works the same as `images/Parul/`). You can nest albums inside each person’s folder (e.g. `images/Parul/WhatsApp …/photo.jpeg`); those files are picked up automatically. Supported extensions: `.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`. If neither location has image files, that card shows **note text only** (no stock photos).

Inside the unlocked card, paragraphs from the note and photos are **interleaved** (text and pictures mixed like a scrapbook), not shown as separate “letter” vs “gallery” sections.

## Current Temporary Password Pattern

For now, each senior uses this style:

- `<Name>@123`

Examples:

- `Arunima@123`
- `Ravi@123`

You can change each password in `src/lib/seniors.ts`.

## Deploy to Vercel

1. Push this project to GitHub.
2. Go to [Vercel](https://vercel.com/new) and import the repository.
3. Keep default Next.js build settings.
4. Deploy.

After deployment, verify:

- Landing page loads
- Seniors gallery lists all names
- Wrong password shows an error
- Correct password unlocks the personalized card
