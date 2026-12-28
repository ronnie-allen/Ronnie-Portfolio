import { motion } from "framer-motion";
import { FaFilePdf, FaGithub, FaLinkedin } from "react-icons/fa";
import CV from "../assets/Ronnie_A_Jeffrey_Jul_26.pdf";

const MILESTONES = [
  {
    year: "2026",
    label: "AI Intern · SISA InfoSec",
    detail: "Building ML threat detection & security analytics in Bangalore.",
  },
  {
    year: "2022–26",
    label: "B.Tech AI & Data Science",
    detail: "Karunya Institute of Technology and Sciences, Coimbatore.",
  },
];

export const About = () => {
  return (
    <section className="w-full grid grid-cols-1 lg:grid-cols-12">
      {/* Column 1: Editorial Bio (5 cols) */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="lg:col-span-5 bg-panel p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-8 border-b lg:border-b-0 lg:border-r hairline"
      >
        <div className="space-y-4">
          <span className="text-xs font-label text-mist">[About]</span>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-ice">
            Engineering with clarity and craft.
          </h2>
          <p className="text-sm sm:text-base text-ice/85 leading-relaxed">
            I&apos;m Ronnie A Jeffrey—focused on building multi-agent AI pipelines, production
            full-stack web apps, and cross-platform mobile software that solve real operational
            problems.
          </p>
          <p className="text-sm text-mist leading-relaxed">
            Outside software, I direct choir harmonies, produce electronic music, and mentor peers
            through the university AI Club.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-4 border-t hairline">
          <a
            href={CV}
            download
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cobalt hover:bg-electric text-xs font-medium text-ice transition-colors"
          >
            <FaFilePdf />
            <span>Resume (PDF)</span>
          </a>
          <a
            href="https://github.com/ronnie-allen"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-obsidian border hairline text-mist hover:text-ice transition-colors"
            aria-label="GitHub"
          >
            <FaGithub size={15} />
          </a>
          <a
            href="https://www.linkedin.com/in/ronnie-a-jeffrey/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-obsidian border hairline text-mist hover:text-ice transition-colors"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={15} />
          </a>
        </div>
      </motion.div>

      {/* Column 2: Milestone Ledger (4 cols) */}
      <div className="lg:col-span-4 bg-obsidian divide-y hairline border-b lg:border-b-0 lg:border-r hairline flex flex-col justify-between">
        {MILESTONES.map((item) => (
          <div key={item.year} className="p-6 sm:p-8 flex-1 flex flex-col justify-center">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-xs font-label text-mint">[{item.year}]</span>
            </div>
            <h3 className="text-base font-semibold text-ice">{item.label}</h3>
            <p className="text-xs sm:text-sm text-mist leading-relaxed mt-1">
              {item.detail}
            </p>
          </div>
        ))}
      </div>

      {/* Column 3: Aurora Stat & Statement Pillar (3 cols) */}
      <div className="lg:col-span-3 aurora-sidebar p-6 sm:p-10 flex flex-col justify-between gap-8">
        <div className="space-y-2">
          <span className="text-xs font-label text-ice/80">[Snapshot]</span>
          <p className="text-5xl sm:text-6xl font-semibold tracking-tight text-ice">
            8+
          </p>
          <p className="text-xs sm:text-sm text-ice/80">
            Shipped AI, web &amp; mobile builds across 5 industry roles.
          </p>
        </div>

        <div className="glass-tile rounded-xl p-4">
          <p className="text-xs sm:text-sm text-ice/90 leading-relaxed">
            &ldquo;Creating secure, intelligent, and future-ready software ecosystems.&rdquo;
          </p>
        </div>
      </div>
    </section>
  );
};
