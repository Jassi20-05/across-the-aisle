## Across The Aisel — India-focused News Search 

A modern React app to search a news topic and view liberal and conservative perspectives side by side. Results are fetched in real time via a Supabase Edge Function that queries NewsAPI and applies custom relevance scoring and Indian-bias classification.

### Key features
- Side-by-side perspectives: liberal and conservative columns
- Relevance scoring with title weighting, recency, and source bonuses
- India-focused source classification and query hints
- Built with Vite + React + TypeScript + Tailwind + shadcn/ui
- Supabase client for Edge Functions

## Getting started

### Prerequisites
- Node.js 18+
- A Supabase project
- A NewsAPI key (`https://newsapi.org`)

### Install
```bash
cd view-both-sides-main
npm install
```

### Environment
The Supabase web client defaults are embedded and can be overridden with Vite env vars.

Create `.env` (or `.env.local`) in `view-both-sides-main` if you want to override:
```bash
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

The Edge Function requires `NEWS_API_KEY` as a secret.

## Running locally

### Start the web app
```bash
npm run dev
```
Vite runs on `http://localhost:5173` by default.

### Supabase Edge Function (fetch-news)
Location: `supabase/functions/fetch-news`

It fetches from NewsAPI, then:
- Scores relevance (exact phrase > title terms > description terms; recency and Indian-source bonus)
- Classifies bias using source lists and keywords
- Returns two arrays: `liberal` and `conservative`

Deploy to Supabase and set secrets:
```bash
supabase login
supabase link # project id is in supabase/config.toml
supabase secrets set NEWS_API_KEY=your_newsapi_key
supabase functions deploy fetch-news
```

## Project scripts
```json
{
  "dev": "vite",
  "build": "vite build",
  "build:dev": "vite build --mode development",
  "lint": "eslint .",
  "preview": "vite preview"
}
```

## Tech stack
- React 18 + TypeScript
- Vite 5
- Tailwind CSS + shadcn/ui
- Supabase JS client and Edge Functions
- NewsAPI

## Structure
- `src/pages/Search.tsx`: search flow and rendering
- `src/components/SearchBar.tsx`: search input and suggestions
- `src/components/ArticleCard.tsx`: article rendering
- `src/integrations/supabase/client.ts`: Supabase client
- `supabase/functions/fetch-news/index.ts`: Edge Function

## Configuration notes
- Supabase project id: `supabase/config.toml`
- Edge Function `verify_jwt = false` by default; enable if you want to restrict access
- Client uses `persistSession: true`

## Tuning relevance
Edit `supabase/functions/fetch-news/index.ts` to adjust:
- Term weighting in `calculateRelevanceScore`
- Minimum threshold after sorting
- Source lists for Indian outlets
- Date filters or `qInTitle` behavior

## Build and preview
```bash
npm run build
npm run preview
```
Serve the `dist/` folder on your host of choice. Ensure the Edge Function is deployed and `NEWS_API_KEY` is set.

## License
MIT


