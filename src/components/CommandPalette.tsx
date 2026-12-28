import { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FaArrowRight, FaSearch } from "react-icons/fa";

interface CommandItem {
  id: string;
  label: string;
  group: "Sections" | "Pages & Links";
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export const CommandPalette = ({ open, onClose }: CommandPaletteProps) => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const items: CommandItem[] = useMemo(
    () => [
      {
        id: "projects",
        label: "Projects & Achievements",
        group: "Sections",
        action: () => {
          document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "experience",
        label: "Experience",
        group: "Sections",
        action: () => {
          document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "about",
        label: "About",
        group: "Sections",
        action: () => {
          document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "skills",
        label: "Technical Stack",
        group: "Sections",
        action: () => {
          document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "beyond",
        label: "Beyond the Code",
        group: "Sections",
        action: () => {
          document.getElementById("beyond-code")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "writing",
        label: "Writing",
        group: "Sections",
        action: () => {
          document.getElementById("writing")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "contact",
        label: "Contact",
        group: "Sections",
        action: () => {
          document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "me",
        label: "Digital Contact Card (/me)",
        group: "Pages & Links",
        action: () => {
          navigate("/me");
          onClose();
        },
      },
      {
        id: "github",
        label: "GitHub — ronnie-allen",
        group: "Pages & Links",
        action: () => {
          window.open("https://github.com/ronnie-allen", "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "linkedin",
        label: "LinkedIn — Ronnie A Jeffrey",
        group: "Pages & Links",
        action: () => {
          window.open(
            "https://www.linkedin.com/in/ronnie-a-jeffrey/",
            "_blank",
            "noopener,noreferrer"
          );
          onClose();
        },
      },
    ],
    [navigate, onClose]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) || item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 bg-obsidian/80 backdrop-blur-md flex items-start justify-center pt-[14vh] px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-xl bg-panel border hairline shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b hairline">
              <FaSearch className="text-mist text-sm shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section or link..."
                className="w-full bg-transparent text-ice placeholder-mist/60 text-sm focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="text-xs text-mist hover:text-ice px-2 py-0.5 rounded border hairline"
              >
                Esc
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="text-sm text-mist text-center py-6">No matching destinations.</p>
              ) : (
                filtered.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.action}
                    className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-left text-sm text-ice hover:bg-cobalt/25 transition-colors group"
                  >
                    <span>{item.label}</span>
                    <span className="flex items-center gap-2 text-xs text-mist group-hover:text-mint">
                      <span>{item.group}</span>
                      <FaArrowRight className="text-[10px]" />
                    </span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
