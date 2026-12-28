import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

export const NotFound = () => {
  return (
    <div className="min-h-screen bg-obsidian deck-grid-bg text-ice flex flex-col items-center justify-center px-4">
      <Helmet>
        <title>404 - Page Not Found | Ronnie A Jeffrey</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="text-center flex flex-col items-center">
        <h1 className="text-7xl sm:text-8xl font-bold tracking-tight text-ice mb-2">404</h1>
        <p className="text-base text-mist mb-6">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          to="/"
          className="bg-cobalt hover:bg-electric text-ice px-6 py-2.5 rounded-full text-sm font-medium transition"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
};
