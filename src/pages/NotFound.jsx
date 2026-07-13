import { Link } from "react-router-dom";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-32 text-center">
      <Compass size={32} className="text-brass" />
      <h1 className="mt-6 font-display text-5xl font-medium text-ink dark:text-porcelain">404</h1>
      <p className="mt-3 text-sm text-ink-soft/60 dark:text-porcelain/50">
        This address isn't in our index. It may have been moved, sold, or never existed.
      </p>
      <Link to="/" className="mt-6 rounded-full bg-brass px-5 py-2 text-sm font-medium text-ink hover:bg-brass-light">
        Back to Home
      </Link>
    </div>
  );
}
