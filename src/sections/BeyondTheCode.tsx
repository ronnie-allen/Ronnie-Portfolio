import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaXmark, FaExpand } from "react-icons/fa6";

interface Story {
  id: string;
  category: string;
  title: string;
  description: string;
  photos: string[];
}

const stories: Story[] = [
  {
    id: "ai-club",
    category: "AI Club",
    title: "Leading the AI Community",
    description:
      "Organizing hands-on workshops on LLMs and agentic AI—from Python fundamentals to multi-agent prototypes.",
    photos: ["/club-1.jpg", "/club-2.jpg", "/club-3.jpg"],
  },
  {
    id: "hackathons",
    category: "Hackathons",
    title: "Innovation Under Pressure",
    description:
      "Organized and evaluated AI hackathons, mentoring teams from ideation to working prototypes in 48 hours.",
    photos: ["/hackathon-1.jpg", "/hackathon-2.jpg"],
  },
  {
    id: "music",
    category: "Music",
    title: "Choir & Harmonies",
    description:
      "Leading choir training sessions—teaching vocal arrangement, building harmonies, and live performance.",
    photos: ["/music-1.jpg", "/music-2.jpg", "/music-3.jpg", "/music-4.jpg"],
  },
  {
    id: "recognition",
    category: "Recognition",
    title: "Milestones & Awards",
    description:
      "Recognized across university and national events for AI engineering, leadership, and the performing arts.",
    photos: ["/award-1.jpg"],
  },
];

export const BeyondTheCode = () => {
  const [photoIndices, setPhotoIndices] = useState<Record<string, number>>({});
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  useEffect(() => {
    if (!lightboxSrc) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxSrc(null);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [lightboxSrc]);

  return (
    <section className="w-full bg-panel">
      {/* Header Bar */}
      <div className="px-6 sm:px-10 lg:px-14 py-8 border-b hairline flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className="text-xs font-label text-mist">[Community &amp; Arts]</span>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-ice">
            Beyond the Code
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-mist">
          AI Club leadership, hackathons, choir direction, and awards.
        </p>
      </div>

      {/* 4-Column Hairline-Divided Visual Mosaic */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x hairline">
        {stories.map((story) => {
          const currentIdx = photoIndices[story.id] ?? 0;
          const currentPhoto = story.photos[currentIdx] ?? story.photos[0];

          return (
            <article
              key={story.id}
              className="p-6 flex flex-col justify-between gap-5 border-b lg:border-b-0 hairline hover:bg-white/[0.02] transition-colors"
            >
              <div className="space-y-4">
                <div
                  onClick={() => setLightboxSrc(currentPhoto)}
                  className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-obsidian border hairline cursor-pointer group"
                >
                  <img
                    src={currentPhoto}
                    alt={`${story.category} — ${story.title}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-2.5 right-2.5 p-1.5 rounded-full bg-obsidian/75 border hairline text-[10px] text-ice opacity-80 group-hover:opacity-100 transition-opacity">
                    <FaExpand />
                  </span>
                </div>

                <div>
                  <span className="text-xs font-label text-mint">[{story.category}]</span>
                  <h3 className="text-base font-semibold text-ice mt-1 mb-1.5">
                    {story.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-mist leading-relaxed">
                    {story.description}
                  </p>
                </div>
              </div>

              {story.photos.length > 1 && (
                <div className="flex items-center gap-1.5 pt-2 border-t hairline">
                  {story.photos.map((src, idx) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() =>
                        setPhotoIndices((prev) => ({ ...prev, [story.id]: idx }))
                      }
                      aria-label={`View ${story.category} photo ${idx + 1}`}
                      className={`h-1 rounded-full transition-all ${
                        idx === currentIdx
                          ? "w-6 bg-cobalt"
                          : "w-2.5 bg-white/15 hover:bg-white/35"
                      }`}
                    />
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxSrc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/90 backdrop-blur-md"
            onClick={() => setLightboxSrc(null)}
          >
            <motion.img
              key={lightboxSrc}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.18 }}
              src={lightboxSrc}
              alt="Enlarged activity photo"
              className="max-w-full max-h-[88vh] object-contain rounded-xl border hairline shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              type="button"
              onClick={() => setLightboxSrc(null)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-panel border hairline flex items-center justify-center text-ice hover:text-mint transition-colors"
            >
              <FaXmark />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
