import { useEffect, useState } from "react";
import MovieCard from "../components/sections/MovieCard";
const API_URL = import.meta.env.VITE_API_URL || "https://api.themoviedb.org/3";
const TOKEN = import.meta.env.VITE_TMDB_TOKEN;

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        setError("");
        if (!TOKEN) throw new Error("TMDB token is missing. Add VITE_TMDB_TOKEN to your .env file.");
        const response = await fetch(`${API_URL}/movie/popular`, { headers: { Authorization: `Bearer ${TOKEN}`, accept: "application/json" } });
        if (!response.ok) throw new Error("Could not load movies. Please check your TMDB API settings.");
        const data = await response.json();
        setMovies(data.results || []);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  return (
    <section>
      <div className="mb-8">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">Discover</p>
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl">Popular Movies</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">Explore what people are watching right now.</p>
      </div>
      {loading && <p className="py-16 text-center text-gray-500">Loading movies...</p>}
      {!loading && error && <p className="rounded-lg bg-red-100 p-4 text-center text-red-700 dark:bg-red-950 dark:text-red-300">{error}</p>}
      {!loading && !error && movies.length === 0 && <p className="py-16 text-center text-gray-500">No movies found.</p>}
      {!loading && !error && movies.length > 0 && <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">{movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}</div>}
    </section>
  );
};
export default Home;
