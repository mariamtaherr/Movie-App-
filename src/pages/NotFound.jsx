import { Link } from "react-router";
const NotFound = () => (
  <section className="flex min-h-[55vh] flex-col items-center justify-center text-center">
    <p className="text-7xl font-extrabold text-indigo-600">404</p>
    <h1 className="mt-4 text-3xl font-bold text-gray-900 dark:text-white">Page not found</h1>
    <p className="mt-3 text-gray-600 dark:text-gray-400">Sorry, the page you are looking for does not exist.</p>
    <Link to="/" className="mt-7 rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700">Go Home</Link>
  </section>
);
export default NotFound;
