import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ExperienceItem {
  id: number;
  type: string;
  title: string;
  company: string;
  shortName: string;
  location: string;
  duration: string;
  description: string;
}

const experiences: ExperienceItem[] = [
  {
    id: 6,
    type: "Internship",
    title: "AI Intern",
    company: "SISA Information Security",
    shortName: "SISA InfoSec",
    location: "Bangalore",
    duration: "Aug 2026 — Present",
    description:
      "Working on AI-driven cybersecurity solutions, developing intelligent threat detection systems, and contributing to security analytics platforms. Collaborating with cross-functional teams to build and deploy ML models for real-time security analysis.",
  },
  {
    id: 5,
    type: "Internship",
    title: "Software Developer Intern",
    company: "FlickAI",
    shortName: "FlickAI",
    location: "Bangalore",
    duration: "Feb 2026 — Jun 2026",
    description:
      "Built a Financial AI SaaS product from the ground up, architecting core features and preparing the platform for production deployment. Developed scalable backend services, implemented AI-driven financial analysis, and collaborated on end-to-end product delivery.",
  },
  {
    id: 4,
    type: "Internship",
    title: "AI & DevOps Intern",
    company: "CoreInsightsAI",
    shortName: "CoreInsightsAI",
    location: "Bangalore",
    duration: "June 2025 — Jan 2026",
    description:
      "Contributed to AI-powered software solutions with a focus on scalable applications, AI algorithms, and healthcare technology projects. Built real-time applications and collaborated with cross-functional teams and clients.",
  },
  {
    id: 3,
    type: "Trainee",
    title: "Full Stack & Mobile App Trainee",
    company: "Karunya Innovation & Design Studio (KIDS)",
    shortName: "KIDS Studio",
    location: "Coimbatore",
    duration: "Aug 2024 — Mar 2025",
    description:
      "Trained in full-stack web and mobile application development using the MERN stack, Flutter, and backend services to build production-ready campus and client applications.",
  },
  {
    id: 2,
    type: "Internship",
    title: "Mobile App Developer",
    company: "Nandha Infotech",
    shortName: "Nandha Infotech",
    location: "Coimbatore",
    duration: "June 2024 — July 2024",
    description:
      "Developed cross-platform mobile applications using Flutter, focusing on responsive UI/UX implementation and seamless backend service integration.",
  },
];

export const Experience = () => {
  const [activeId, setActiveId] = useState<number>(experiences[0].id);
  const activeExp = experiences.find((e) => e.id === activeId) ?? experiences[0];

  return (
    <section className="w-full grid grid-cols-1 lg:grid-cols-12">
      {/* Left: Company Selector */}
      <div className="lg:col-span-4 bg-panel border-b lg:border-b-0 lg:border-r hairline p-6 sm:p-10 lg:p-12">
        <div className="mb-6">
          <span className="text-xs font-label text-mist">[Experience]</span>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ice mt-1">
            Work History
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Experience roles"
          className="flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 scrollbar-hide"
        >
          {experiences.map((exp) => {
            const isActive = exp.id === activeId;
            return (
              <button
                key={exp.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(exp.id)}
                className={`text-left px-4 py-3 rounded-lg transition-colors shrink-0 lg:shrink border ${
                  isActive
                    ? "bg-cobalt/20 border-cobalt/60 text-ice"
                    : "bg-transparent border-transparent text-mist hover:text-ice hover:bg-white/[0.03]"
                }`}
              >
                <p className="font-medium text-sm whitespace-nowrap lg:whitespace-normal">
                  {exp.shortName}
                </p>
                <p className="text-xs text-mist/75 mt-0.5 whitespace-nowrap lg:whitespace-normal">
                  {exp.duration}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Active Role Details */}
      <div className="lg:col-span-8 aurora-panel p-6 sm:p-10 lg:p-14 flex items-center min-h-[260px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeExp.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="space-y-4 max-w-2xl"
          >
            <div className="flex flex-wrap items-center gap-3 text-xs text-mint">
              <span>[{activeExp.type}]</span>
              <span className="text-mist">{activeExp.location}</span>
              <span className="text-mist">·</span>
              <span className="text-mist">{activeExp.duration}</span>
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ice">
                {activeExp.title}
              </h3>
              <p className="text-base text-ice/80 mt-1">{activeExp.company}</p>
            </div>

            <p className="text-sm sm:text-base text-ice/80 leading-relaxed pt-1">
              {activeExp.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
