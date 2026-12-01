const API_URL = (import.meta.env.VITE_API_URL || "https://api.themoviedb.org/3").replace(/\/$/, "");
const ACCESS_TOKEN = import.meta.env.VITE_TMDB_TOKEN?.trim();
const API_KEY = import.meta.env.VITE_API_KEY?.trim();

export async function fetchTMDB(endpoint) {
  if (!ACCESS_TOKEN && !API_KEY) {
    throw new Error(
      "TMDB credentials are missing. Add VITE_TMDB_TOKEN (recommended) or VITE_API_KEY to your environment variables."
    );
  }

  const url = new URL(`${API_URL}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`);

  const headers = { accept: "application/json" };
  if (ACCESS_TOKEN) {
    headers.Authorization = `Bearer ${ACCESS_TOKEN}`;
  } else {
    url.searchParams.set("api_key", API_KEY);
  }

  const response = await fetch(url, { headers });
  if (!response.ok) {
    if (response.status === 401) {
      throw new Error("TMDB rejected the credentials. Check your token or API key in the environment variables.");
    }
    throw new Error(`TMDB request failed (${response.status}). Please try again later.`);
  }

  return response.json();
}
