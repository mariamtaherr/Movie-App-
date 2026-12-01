import { useEffect, useState } from "react";
import MovieCard from "../components/sections/MovieCard";
import { fetchTMDB } from "../lib/tmdb";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const loadMovies = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await fetchTMDB("/movie/popular");
        if (isMounted) setMovies(data.results || []);
      } catch (err) {
        if (isMounted) setError(err.message || "Something went wrong.");
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadMovies();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section>
      <div className="mb-8">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">Discover</p>
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl">Popular Movies</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">Explore what people are watching right now.</p>
      </div>
      {loading && <p className="py-16 text-center text-gray-500">Loading movies...</p>}
      {!loading && error && <p role="alert" className="rounded-lg bg-red-100 p-4 text-center text-red-700 dark:bg-red-950 dark:text-red-300">{error}</p>}
      {!loading && !error && movies.length === 0 && <p className="py-16 text-center text-gray-500">No movies found.</p>}
      {!loading && !error && movies.length > 0 && <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">{movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}</div>}
    </section>
  );
};

export default Home;
