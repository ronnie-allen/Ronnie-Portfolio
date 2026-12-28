import content from "../data/content.json";

export const Blog = () => {
  const { blogs } = content;

  return (
    <section className="w-full bg-obsidian">
      <div className="px-6 sm:px-10 lg:px-14 py-8 border-b hairline flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className="text-xs font-label text-mist">[Writing]</span>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-ice">
            Articles &amp; Notes
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-mist">
          Engineering notes and experiments published on Medium.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x hairline">
        {blogs.map((post) => (
          <a
            key={post.title}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 sm:p-8 flex flex-col justify-between hover:bg-white/[0.025] transition-colors"
          >
            <div>
              <div className="aspect-[16/10] w-full overflow-hidden rounded-lg bg-panel border hairline mb-5">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="text-base font-medium text-ice group-hover:text-mint transition-colors leading-snug mb-4">
                {post.title}
              </h3>
            </div>
            <span className="text-xs text-mist group-hover:text-ice transition-colors">
              Read on Medium →
            </span>
          </a>
        ))}
      </div>
    </section>
  );
};
