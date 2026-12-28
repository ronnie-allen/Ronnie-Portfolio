import { FaArrowUp } from "react-icons/fa";

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-obsidian text-mist py-6 px-6 sm:px-10 lg:px-14">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
        <span>&copy; {new Date().getFullYear()} Ronnie A Jeffrey</span>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-2 text-mist hover:text-ice transition-colors"
          aria-label="Back to top"
        >
          <span>Back to top</span>
          <FaArrowUp className="text-[11px]" />
        </button>
      </div>
    </footer>
  );
};
