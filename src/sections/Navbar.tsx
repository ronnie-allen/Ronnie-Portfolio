import { useState } from "react";
import { Link } from "react-router-dom";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";

interface NavbarProps {
  onOpenCommand: () => void;
}

const NAV_ITEMS = [
  { label: "Home", href: "#" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const Navbar = ({ onOpenCommand }: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-obsidian/80 backdrop-blur-md border-b hairline">
      <nav className="w-full px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between">
        {/* Left: Minimal Geometric Mark + Flat Nav Links */}
        <div className="flex items-center gap-8 lg:gap-10">
          <a
            href="#"
            aria-label="Ronnie A Jeffrey Home"
            className="flex items-center gap-2 text-ice font-semibold text-sm tracking-tight"
          >
            <span className="inline-flex items-center gap-0.5">
              <span className="w-2.5 h-3.5 bg-ice inline-block" />
              <span className="w-1 h-3.5 bg-ice/60 inline-block" />
            </span>
            <span className="hidden sm:inline">Ronnie A Jeffrey</span>
          </a>

          <div className="hidden md:flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-mist hover:text-ice transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        {/* Right: Card + Menu Trigger */}
        <div className="hidden md:flex items-center gap-5">
          <Link
            to="/me"
            className="text-sm text-mist hover:text-ice transition-colors"
          >
            Card
          </Link>
          <button
            type="button"
            onClick={onOpenCommand}
            className="inline-flex items-center gap-2 text-sm text-ice hover:text-mint transition-colors"
            title="Quick Jump (Ctrl+K)"
          >
            <span>Menu</span>
            <span className="tracking-widest text-xs text-mist">•••</span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="md:hidden flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenCommand}
            className="text-xs text-mist hover:text-ice px-2.5 py-1 border hairline rounded-md"
          >
            Menu •••
          </button>
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="text-ice p-1"
          >
            {isMenuOpen ? <HiOutlineX size={22} /> : <HiOutlineMenuAlt3 size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="md:hidden bg-panel border-t hairline px-5 py-4 flex flex-col gap-3">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className="text-sm text-mist hover:text-ice py-1.5 border-b hairline"
            >
              {item.label}
            </a>
          ))}
          <Link
            to="/me"
            onClick={() => setIsMenuOpen(false)}
            className="text-sm text-ice font-medium pt-1"
          >
            Contact Card (/me)
          </Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;
