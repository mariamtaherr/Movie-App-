import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
const API_URL = import.meta.env.VITE_API_URL || "https://api.themoviedb.org/3";
const TOKEN = import.meta.env.VITE_TMDB_TOKEN;
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        setLoading(true);
        setError("");
        if (!TOKEN) throw new Error("TMDB token is missing. Add VITE_TMDB_TOKEN to your .env file.");
        const response = await fetch(`${API_URL}/movie/${id}`, { headers: { Authorization: `Bearer ${TOKEN}`, accept: "application/json" } });
        if (!response.ok) throw new Error("Could not load this movie.");
        setMovie(await response.json());
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };
    fetchMovie();
  }, [id]);

  if (loading) return <p className="py-16 text-center text-gray-500">Loading movie details...</p>;
  if (error) return <section className="py-12 text-center"><p className="mb-6 text-red-600 dark:text-red-400">{error}</p><Link to="/" className="font-semibold text-indigo-600 hover:underline">Back to Home</Link></section>;
  if (!movie) return null;

  return (
    <section>
      <Link to="/" className="mb-6 inline-flex font-semibold text-indigo-600 hover:underline">← Back to movies</Link>
      <article className="mt-4 grid gap-8 rounded-2xl bg-white p-5 shadow-lg dark:bg-gray-900 md:grid-cols-[280px_1fr] md:p-8">
        <div className="overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800">
          {movie.poster_path ? <img src={`${IMAGE_BASE_URL}${movie.poster_path}`} alt={movie.title} className="w-full object-cover" /> : <div className="flex aspect-[2/3] items-center justify-center text-gray-500">No poster available</div>}
        </div>
        <div className="flex flex-col justify-center">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">{movie.title}</h1>
          {movie.tagline && <p className="mt-2 italic text-gray-500 dark:text-gray-400">{movie.tagline}</p>}
          <div className="mt-4 flex flex-wrap gap-3 text-sm text-gray-500 dark:text-gray-400"><span>{movie.release_date || "Release date N/A"}</span><span>★ {Number(movie.vote_average || 0).toFixed(1)} / 10</span>{movie.runtime > 0 && <span>{movie.runtime} min</span>}</div>
          <h2 className="mt-8 text-lg font-bold text-gray-900 dark:text-white">Overview</h2>
          <p className="mt-2 leading-7 text-gray-600 dark:text-gray-300">{movie.overview || "No overview available."}</p>
          {movie.genres?.length > 0 && <div className="mt-6 flex flex-wrap gap-2">{movie.genres.map((genre) => <span key={genre.id} className="rounded-full bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">{genre.name}</span>)}</div>}
        </div>
      </article>
    </section>
  );
};
export default MovieDetails;
