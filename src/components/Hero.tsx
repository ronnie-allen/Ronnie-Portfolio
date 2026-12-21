import { SITE } from '../content/site';
import { getHeroProofEntry, type WorkEntry } from '../content/work';

type HeroProps = {
  entries: readonly WorkEntry[];
};

export function Hero({ entries }: HeroProps) {
  const proof = getHeroProofEntry(entries);

  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">{SITE.hero.eyebrow}</p>
          <h1 id="hero-heading" className="hero__title">
            <span className="hero__title-line">{SITE.hero.firstName}</span>{' '}
            <span className="hero__title-line">{SITE.hero.lastName}</span>
          </h1>
          <p className="hero__intro">{SITE.hero.intro}</p>
        </div>

        <div className="hero__proof-col">
          {proof ? (
            <aside className="proof-strip" aria-label="Featured work evidence">
              <p className="proof-strip__id">
                {proof.number} / {proof.title.toUpperCase()}
              </p>
              {proof.context ? (
                <p className="proof-strip__context">{proof.context}</p>
              ) : null}
              <a className="proof-strip__link" href={`#work-${proof.number}`}>
                See entry {proof.number} ↓
              </a>
            </aside>
          ) : (
            <a className="proof-strip__link" href="#work">
              {SITE.hero.fallbackCta}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
