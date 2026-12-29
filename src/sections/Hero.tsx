import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa6";
import RonPic from "../assets/ra1.png";

export const Hero = () => {
  return (
    <>
      <Helmet>
        <title>Ronnie A Jeffrey - Full-Stack Developer & AI Enthusiast</title>
        <meta
          name="description"
          content="AI & Data Science student building intelligent apps, winning hackathons, and mentoring the next generation of builders. Explore projects in ML, agentic AI, and full-stack development."
        />
      </Helmet>

      <section className="w-full grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100vh-4rem)]">
        {/* Left Main Aurora Panel */}
        <div className="lg:col-span-8 aurora-panel p-6 sm:p-10 lg:p-14 flex flex-col justify-between relative overflow-hidden">
          <div className="space-y-6 max-w-2xl">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45 }}
              className="inline-block text-xs font-label text-mist tracking-wide"
            >
              [AI &amp; Full-Stack Engineering]
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] text-ice leading-[1.06]"
            >
              Ronnie A Jeffrey — Building Intelligent Systems &amp; Web Products
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="text-sm sm:text-base text-ice/80 leading-relaxed max-w-xl"
            >
              B.Tech AI &amp; Data Science student in Coimbatore crafting multi-agent AI workflows,
              production TypeScript backends, and cross-platform mobile apps.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-cobalt hover:bg-electric text-ice text-sm font-medium transition-colors"
              >
                <span>Explore Projects</span>
                <FaArrowRight className="text-xs" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center px-5 py-2.5 rounded-full border hairline bg-obsidian/40 hover:bg-obsidian/70 text-ice text-sm font-medium transition-colors"
              >
                Get in Touch
              </a>
            </motion.div>
          </div>

          {/* Bottom Architectural Proof Row */}
          <div className="pt-10 mt-10 border-t hairline flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-1">
              <span className="inline-block px-3 py-1 rounded-full bg-cobalt/80 text-ice text-xs font-medium">
                2026
              </span>
              <p className="text-xs text-ice/75 max-w-xs pt-1">
                Currently AI Intern at SISA Information Security, Bangalore.
              </p>
            </div>

            <div className="glass-tile rounded-xl px-5 py-4 flex items-center gap-5 self-start sm:self-auto">
              <div>
                <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-ice">
                  1st Place
                </p>
                <p className="text-xs text-mist">Intel OneAPI Hackathon</p>
              </div>
              <div className="h-8 w-px bg-white/15" />
              <div>
                <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-ice">
                  5 Roles
                </p>
                <p className="text-xs text-mist">AI &amp; Full-Stack Internships</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Portrait Column */}
        <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l hairline bg-panel flex flex-col justify-between p-6 sm:p-8">
          <div className="flex items-center justify-between text-xs text-mist mb-4">
            <span>[Portrait]</span>
            <span className="inline-flex items-center gap-1.5 text-mint">
              <span className="w-1.5 h-1.5 rounded-full bg-mint" />
              Available
            </span>
          </div>

          <div className="relative flex-grow min-h-[240px] sm:min-h-[360px] rounded-xl overflow-hidden bg-obsidian border hairline">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(36,71,255,0.28),transparent_68%)]"
            />
            <img
              src={RonPic}
              alt="Ronnie A Jeffrey"
              fetchPriority="high"
              className="relative z-10 w-full h-full object-cover object-top saturate-[0.88] contrast-[1.04]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-obsidian via-obsidian/70 to-transparent z-20"
            />
          </div>

          <div className="pt-4 mt-4 border-t hairline flex items-center justify-between text-xs text-mist">
            <span>Coimbatore, IN</span>
            <span>B.Tech AI &amp; Data Science</span>
          </div>
        </div>
      </section>
    </>
  );
};
