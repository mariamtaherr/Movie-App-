import { Link } from "react-router";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

const MovieCard = ({ movie }) => {
  const poster = movie.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : null;
  return (
    <article className="group overflow-hidden rounded-xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-gray-900">
      <Link to={`/movies/${movie.id}`} className="block">
        <div className="aspect-[2/3] overflow-hidden bg-gray-200 dark:bg-gray-800">
          {poster ? <img src={poster} alt={movie.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /> : <div className="flex h-full items-center justify-center text-sm text-gray-500">No poster available</div>}
        </div>
        <div className="p-4">
          <h2 className="line-clamp-1 text-base font-bold text-gray-900 group-hover:text-indigo-600 dark:text-white">{movie.title}</h2>
          <div className="mt-2 flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
            <span>{movie.release_date?.slice(0, 4) || "Release date N/A"}</span>
            <span className="font-semibold text-amber-500">★ {Number(movie.vote_average || 0).toFixed(1)}</span>
          </div>
        </div>
      </Link>
    </article>
  );
};
export default MovieCard;
