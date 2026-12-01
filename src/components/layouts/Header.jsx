import { Link, NavLink } from "react-router";
import { useTheme } from "../../hooks/useTheme";

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <header className="sticky top-0 z-20 border-b border-gray-200 bg-white/90 shadow-sm backdrop-blur dark:border-gray-800 dark:bg-gray-900/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="text-2xl font-extrabold tracking-tight text-indigo-600">Movie<span className="text-gray-900 dark:text-white">App</span></Link>
        <nav className="flex items-center gap-4">
          <NavLink to="/" end className={({isActive}) => `text-sm font-semibold transition hover:text-indigo-600 ${isActive ? "text-indigo-600" : "text-gray-600 dark:text-gray-300"}`}>Home</NavLink>
          <button type="button" onClick={toggleTheme} aria-label="Toggle theme" className="rounded-full border border-gray-300 px-3 py-2 text-sm transition hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800">{theme === "dark" ? "☀️" : "🌙"}</button>
        </nav>
      </div>
    </header>
  );
};
export default Header;
