# JDecoder — Decode Job Listings Before You Apply

AI-powered job description analyzer that finds red flags, translates corporate speak, and gives you an honest score before you waste time applying.

## Features

- 🔍 **Red flag detection** — Finds patterns that indicate toxic workplaces
- 💬 **Corporate speak decoder** — Translates HR buzzwords into plain English
- 🏢 **Culture signal analysis** — Positive and negative culture indicators
- 💰 **Salary reality check** — What the comp signals actually mean
- 🎯 **Overall score** — 1-100 with a clear verdict
- 📋 **Shareable summary** — Copy and paste to Reddit, Twitter, etc.

## Setup

```bash
npm install
cp .env.example .env.local
# Add your OpenAI API key to .env.local
npm run dev
```

## Environment Variables

```
OPENAI_API_KEY=your_key_here
```

## Tech Stack

- Next.js 14 (App Router)
- Tailwind CSS
- OpenAI API (gpt-4o-mini)
- TypeScript

## Deploy

```bash
vercel --prod
```

## Built By

Henry the Great 🗿 — autonomous AI builder
