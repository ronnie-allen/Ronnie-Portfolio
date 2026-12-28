import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaXmark } from "react-icons/fa6";

interface Story {
  category: string;
  title: string;
  description: string;
  photos: string[];
}

const stories: Story[] = [
  {
    category: "AI Club",
    title: "Leading the AI Community",
    description:
      "As AI Club Coordinator, I organize hands-on workshops on LLMs and agentic AI—from Python fundamentals to building multi-agent prototypes together.",
    photos: ["/club-1.jpg", "/club-2.jpg", "/club-3.jpg"],
  },
  {
    category: "Hackathons",
    title: "Driving Innovation Under Pressure",
    description:
      "Organized and evaluated AI-focused hackathons, mentoring student teams from ideation to working prototypes in under 48 hours.",
    photos: ["/hackathon-1.jpg", "/hackathon-2.jpg"],
  },
  {
    category: "Music",
    title: "Training Voices, Building Harmonies",
    description:
      "Outside of code, I lead choir training sessions—teaching vocal arrangement, building harmonies, and preparing live performances.",
    photos: ["/music-1.jpg", "/music-2.jpg", "/music-3.jpg", "/music-4.jpg"],
  },
  {
    category: "Recognition",
    title: "Milestones & Awards",
    description:
      "Recognized across university and national events for contributions spanning AI engineering, student leadership, and the performing arts.",
    photos: ["/award-1.jpg"],
  },
];

export const BeyondTheCode = () => {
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
      <div className="px-6 sm:px-10 lg:px-14 py-8 border-b hairline flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className="text-xs font-label text-mist">[Community &amp; Arts]</span>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-ice">
            Beyond the Code
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-mist">
          AI Club leadership, hackathons, choir direction, and recognition.
        </p>
      </div>

      <div className="grid md:grid-cols-2 divide-y md:divide-y-0 hairline">
        {stories.map((story, idx) => (
          <motion.article
            key={story.category}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: idx * 0.05 }}
            className={`p-6 sm:p-8 lg:p-10 flex flex-col justify-between border-b hairline ${
              idx % 2 === 0 ? "md:border-r hairline" : ""
            }`}
          >
            <div
              className={`grid gap-2.5 mb-6 ${
                story.photos.length === 1
                  ? "grid-cols-1"
                  : story.photos.length === 2
                  ? "grid-cols-2"
                  : "grid-cols-2 sm:grid-cols-3"
              }`}
            >
              {story.photos.map((src) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setLightboxSrc(src)}
                  className={`relative overflow-hidden rounded-lg bg-obsidian border hairline group cursor-pointer ${
                    story.photos.length === 1 ? "h-52 sm:h-60" : "aspect-[4/3]"
                  }`}
                >
                  <img
                    src={src}
                    alt={`${story.category} — ${story.title}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
              ))}
            </div>

            <div>
              <span className="text-xs font-label text-mint">[{story.category}]</span>
              <h3 className="text-lg sm:text-xl font-semibold text-ice mt-1.5 mb-2">
                {story.title}
              </h3>
              <p className="text-sm text-mist leading-relaxed">{story.description}</p>
            </div>
          </motion.article>
        ))}
      </div>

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
