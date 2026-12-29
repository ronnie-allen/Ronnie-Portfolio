import content from "../data/content.json";

interface Skill {
  name: string;
  logo: string;
  category: string;
}

const DOMAIN_GROUPS = [
  {
    title: "Frontend",
    categories: ["Frontend"],
  },
  {
    title: "Backend & Data",
    categories: ["Backend"],
  },
  {
    title: "AI, ML & Agents",
    categories: ["AI/ML", "AI Frameworks"],
  },
  {
    title: "Mobile & Tooling",
    categories: ["Mobile", "Tools"],
  },
];

export const TechCarousel = () => {
  const skills = content.skills as Skill[];

  return (
    <section className="w-full bg-obsidian">
      {/* Subtle Top Header Bar */}
      <div className="px-6 sm:px-10 lg:px-14 py-8 border-b hairline flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className="text-xs font-label text-mist">[Capabilities]</span>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-ice">
            Technical Stack
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-mist">
          Core languages, frameworks, and tools across recent builds.
        </p>
      </div>

      {/* Quiet 4-Column Hairline Specification Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x hairline">
        {DOMAIN_GROUPS.map((group) => {
          const items = skills.filter((s) => group.categories.includes(s.category));
          return (
            <div key={group.title} className="p-6 sm:p-8 lg:p-10 space-y-4">
              <h3 className="text-xs font-label text-mist tracking-wide uppercase">
                {group.title}
              </h3>

              <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-4 gap-y-2.5">
                {items.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-center gap-2.5 text-sm text-ice/85 hover:text-ice transition-colors"
                  >
                    <img
                      src={skill.logo}
                      alt=""
                      loading="lazy"
                      className="w-4 h-4 object-contain opacity-80 shrink-0"
                    />
                    <span>{skill.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
};
