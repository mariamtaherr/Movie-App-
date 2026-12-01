# Movie App

A React movie discovery app built with Vite, React, React Router, Tailwind CSS, Zustand, and TMDB.

## Features
- Browse popular movies from TMDB.
- Open movie details through a dynamic route.
- Loading and error states for API requests.
- Responsive movie cards.
- Light/dark theme saved in local storage with Zustand persist.
- A fallback 404 page.

## Getting started
1. Install dependencies: `npm install`
2. Create a `.env` file in the project root (next to `package.json`):
   ```env
   VITE_API_URL=https://api.themoviedb.org/3
   VITE_TMDB_TOKEN=YOUR_TMDB_READ_ACCESS_TOKEN
   ```
   You can use `.env.example` as a template. Do not commit your real `.env` file.
3. Run: `npm run dev`
4. Build: `npm run build`

## API
Movie data is provided by The Movie Database (TMDB), using its popular movies and movie details endpoints.
