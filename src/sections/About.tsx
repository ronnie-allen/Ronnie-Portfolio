import { motion } from "framer-motion";
import { FaFilePdf, FaGithub, FaLinkedin } from "react-icons/fa";
import CV from "../assets/Ronnie_A_Jeffrey_Jul_26.pdf";

export const About = () => {
  return (
    <section className="w-full grid grid-cols-1 lg:grid-cols-12">
      {/* Left Aurora Sidebar */}
      <div className="lg:col-span-4 aurora-sidebar p-6 sm:p-10 lg:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r hairline">
        <div className="space-y-4">
          <span className="text-xs font-label text-ice/80">[Background]</span>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ice leading-snug">
            &ldquo;Engineering reliable AI systems with clean product craft.&rdquo;
          </h2>
        </div>

        <div className="pt-8 mt-8 border-t hairline space-y-3">
          <p className="text-xs text-ice/80">
            B.Tech in Artificial Intelligence &amp; Data Science · Karunya Institute of Technology and Sciences
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={CV}
              download
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-obsidian/70 hover:bg-obsidian border hairline text-xs font-medium text-ice transition-colors"
            >
              <FaFilePdf className="text-mint" />
              <span>Resume</span>
            </a>
            <a
              href="https://github.com/ronnie-allen"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-obsidian/50 border hairline text-ice/80 hover:text-ice transition-colors"
              aria-label="GitHub"
            >
              <FaGithub size={15} />
            </a>
            <a
              href="https://www.linkedin.com/in/ronnie-a-jeffrey/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-obsidian/50 border hairline text-ice/80 hover:text-ice transition-colors"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={15} />
            </a>
          </div>
        </div>
      </div>

      {/* Right Main Editorial Content */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="lg:col-span-8 bg-panel p-6 sm:p-10 lg:p-14 flex flex-col justify-between gap-8"
      >
        <div className="space-y-4 max-w-3xl">
          <h3 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-ice">
            About Me
          </h3>
          <p className="text-base text-ice/85 leading-relaxed">
            I build full-stack web platforms, multi-agent AI pipelines, and cross-platform mobile
            apps. From winning the Intel OneAPI Hackathon with an AI hospital patient monitoring
            system to shipping financial SaaS and cybersecurity ML tools during internships, I focus
            on software that solves real operational problems.
          </p>
          <p className="text-sm sm:text-base text-mist leading-relaxed">
            Outside engineering, I direct choir harmonies, produce electronic music, edit cinematic
            videos, and mentor peers through the university AI Club.
          </p>
        </div>

        {/* Clean Hairline Metrics Row */}
        <div className="grid grid-cols-3 border-t hairline pt-6 gap-4">
          <div>
            <p className="text-2xl sm:text-3xl font-semibold text-ice">8+</p>
            <p className="text-xs text-mist mt-1">Shipped Projects</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-semibold text-ice">3+ yrs</p>
            <p className="text-xs text-mist mt-1">Building Software</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-semibold text-ice">5</p>
            <p className="text-xs text-mist mt-1">Industry Internships</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
