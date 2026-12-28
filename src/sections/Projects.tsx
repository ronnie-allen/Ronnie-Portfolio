import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaArrowUpRightFromSquare, FaXmark } from "react-icons/fa6";
import content from "../data/content.json";

interface Project {
  name: string;
  description: string;
  image?: string;
  githubUrl: string;
}

export const Projects = () => {
  const projects = content.projects as Project[];
  const [viewMode, setViewMode] = useState<"visual" | "list">("visual");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  return (
    <section className="w-full grid grid-cols-1 lg:grid-cols-12">
      {/* Left Aurora Sidebar */}
      <div className="lg:col-span-4 aurora-sidebar p-6 sm:p-10 lg:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r hairline">
        <div className="space-y-4">
          <span className="text-xs font-label text-ice/80">[Selected Work]</span>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-ice leading-tight">
            Explore Projects &amp; Builds
          </h2>
          <p className="text-sm text-ice/80 leading-relaxed">
            AI platforms, hackathon winners, and full-stack web applications. Select any item to
            inspect details.
          </p>
        </div>

        <div className="pt-8 mt-8 border-t hairline flex items-center justify-between gap-4">
          <span className="text-xs text-ice/75">View Mode</span>
          <div className="inline-flex rounded-full p-1 bg-obsidian/60 border hairline">
            <button
              type="button"
              onClick={() => setViewMode("visual")}
              className={`px-3.5 py-1 rounded-full text-xs font-medium transition-colors ${
                viewMode === "visual"
                  ? "bg-cobalt text-ice"
                  : "text-mist hover:text-ice"
              }`}
            >
              Visual
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`px-3.5 py-1 rounded-full text-xs font-medium transition-colors ${
                viewMode === "list"
                  ? "bg-cobalt text-ice"
                  : "text-mist hover:text-ice"
              }`}
            >
              By Name
            </button>
          </div>
        </div>
      </div>

      {/* Right Main Architectural Project Grid */}
      <div className="lg:col-span-8 bg-panel">
        {viewMode === "visual" ? (
          <div className="grid sm:grid-cols-2 divide-y sm:divide-y-0 hairline">
            {projects.map((project, index) => (
              <motion.article
                key={project.name}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2) }}
                onClick={() => setSelectedProject(project)}
                className={`group cursor-pointer p-6 sm:p-8 flex flex-col justify-between border-b hairline hover:bg-white/[0.025] transition-colors ${
                  index % 2 === 0 ? "sm:border-r hairline" : ""
                }`}
              >
                <div>
                  {project.image && (
                    <div className="aspect-[16/9] w-full overflow-hidden rounded-lg bg-obsidian border hairline mb-5">
                      <img
                        src={project.image}
                        alt={project.name}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  )}

                  <h3 className="text-lg font-semibold text-ice group-hover:text-mint transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-sm text-mist leading-relaxed mt-2 line-clamp-2">
                    {project.description}
                  </p>
                </div>

                <div className="pt-4 mt-5 border-t hairline flex items-center justify-between text-xs">
                  <span className="text-ice/80 group-hover:text-ice">Inspect →</span>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`View ${project.name} on GitHub`}
                    className="text-mist hover:text-ice transition-colors"
                  >
                    <FaGithub size={16} />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="divide-y hairline">
            {projects.map((project) => (
              <div
                key={project.name}
                onClick={() => setSelectedProject(project)}
                className="p-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-white/[0.025] cursor-pointer transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-medium text-ice">{project.name}</h3>
                  <p className="text-xs sm:text-sm text-mist line-clamp-1 mt-0.5">
                    {project.description}
                  </p>
                </div>
                <div className="flex items-center gap-4 shrink-0 text-xs">
                  <span className="text-mist hover:text-ice">Details</span>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 text-ice hover:text-mint"
                  >
                    <FaGithub />
                    <span>Repo</span>
                    <FaArrowUpRightFromSquare className="text-[10px]" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Case-Study Slide-Over Drawer */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-obsidian/80 backdrop-blur-sm flex justify-end"
            onClick={() => setSelectedProject(null)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl h-full bg-panel border-l hairline p-6 sm:p-8 overflow-y-auto flex flex-col justify-between shadow-2xl"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-label text-mist">[Project Details]</span>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project details"
                    className="p-2 rounded-full border hairline text-mist hover:text-ice transition-colors"
                  >
                    <FaXmark />
                  </button>
                </div>

                {selectedProject.image && (
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-obsidian border hairline">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div>
                  <h3 className="text-2xl font-semibold text-ice leading-tight">
                    {selectedProject.name}
                  </h3>
                  <p className="text-sm sm:text-base text-mist leading-relaxed mt-4">
                    {selectedProject.description}
                  </p>
                </div>
              </div>

              <div className="pt-6 mt-8 border-t hairline flex items-center justify-between gap-4">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cobalt hover:bg-electric text-ice text-sm font-medium transition-colors"
                >
                  <FaGithub />
                  <span>View Repository</span>
                  <FaArrowUpRightFromSquare className="text-xs" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="text-sm text-mist hover:text-ice"
                >
                  Close
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
