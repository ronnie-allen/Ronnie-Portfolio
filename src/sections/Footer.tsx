import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { FaArrowUp } from "react-icons/fa";

export const Footer = () => {
  const [cursor, setCursor] = useState({ x: 50, y: 40, active: false });
  const stageRef = useRef<HTMLDivElement>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCursor({ x, y, active: true });
  };

  return (
    <footer className="bg-obsidian text-mist pt-8 px-6 sm:px-10 lg:px-14 relative overflow-hidden">
      {/* Top Utility Row */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm pb-4">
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

      {/* Resend-Style Embossed Interactive Wordmark */}
      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setCursor((prev) => ({ ...prev, active: false }))}
        className="relative w-full select-none pt-2 pb-0 overflow-hidden"
      >
        <motion.div
          initial={{ y: 36, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <svg
            viewBox="0 0 1200 165"
            className="w-full h-auto block"
            aria-hidden="true"
          >
            <defs>
              {/* Base metallic dark fill */}
              <linearGradient id="footer-letter-fill" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#141926" />
                <stop offset="50%" stopColor="#090C12" />
                <stop offset="100%" stopColor="#05070B" />
              </linearGradient>

              {/* Static ambient rim stroke */}
              <linearGradient id="footer-rim-ambient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
                <stop offset="50%" stopColor="rgba(122,234,214,0.14)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.06)" />
              </linearGradient>

              {/* Continuous ambient light sweep when idle */}
              <linearGradient id="footer-rim-sweep" x1="-40%" y1="0%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="rgba(67,107,255,0)" />
                <stop offset="50%" stopColor="rgba(122,234,214,0.72)" />
                <stop offset="100%" stopColor="rgba(67,107,255,0)" />
                <animate
                  attributeName="x1"
                  values="-40%;120%"
                  dur="5.5s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="x2"
                  values="0%;160%"
                  dur="5.5s"
                  repeatCount="indefinite"
                />
              </linearGradient>

              {/* Interactive cursor spotlight stroke */}
              <radialGradient
                id="footer-rim-spotlight"
                cx={`${cursor.x}%`}
                cy={`${cursor.y}%`}
                r="24%"
              >
                <stop offset="0%" stopColor="rgba(122, 234, 214, 0.95)" />
                <stop offset="45%" stopColor="rgba(67, 107, 255, 0.6)" />
                <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
              </radialGradient>
            </defs>

            {/* Base Embossed Wordmark */}
            <text
              x="50%"
              y="138"
              textAnchor="middle"
              fill="url(#footer-letter-fill)"
              stroke="url(#footer-rim-ambient)"
              strokeWidth="1.8"
              style={{
                fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
                fontWeight: 700,
                fontSize: "130px",
                letterSpacing: "-0.03em",
              }}
            >
              Ronnie A Jeffrey
            </text>

            {/* Ambient Specular Sweep (when not hovering) */}
            <text
              x="50%"
              y="138"
              textAnchor="middle"
              fill="none"
              stroke="url(#footer-rim-sweep)"
              strokeWidth="2"
              style={{
                fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
                fontWeight: 700,
                fontSize: "130px",
                letterSpacing: "-0.03em",
                opacity: cursor.active ? 0 : 0.85,
                transition: "opacity 0.3s ease",
              }}
            >
              Ronnie A Jeffrey
            </text>

            {/* Cursor-Lit Specular Edge Overlay */}
            <text
              x="50%"
              y="138"
              textAnchor="middle"
              fill="none"
              stroke="url(#footer-rim-spotlight)"
              strokeWidth="2.2"
              style={{
                fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
                fontWeight: 700,
                fontSize: "130px",
                letterSpacing: "-0.03em",
                opacity: cursor.active ? 1 : 0,
                transition: "opacity 0.25s ease",
              }}
            >
              Ronnie A Jeffrey
            </text>
          </svg>
        </motion.div>

        {/* Bottom Horizon Cutout Bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-5 sm:h-7 bg-gradient-to-t from-obsidian via-obsidian/95 to-obsidian/80 border-t border-white/[0.12] shadow-[0_-10px_28px_rgba(0,0,0,0.85)]"
        />
      </div>
    </footer>
  );
};
