import { SITE } from '../content/site';
import { getSortedWorkEntries, type WorkEntry } from '../content/work';
import { SectionHeader } from './SectionHeader';
import { StatusBadge } from './StatusBadge';

type WorkListProps = {
  entries: readonly WorkEntry[];
};

export function WorkList({ entries }: WorkListProps) {
  const sorted = getSortedWorkEntries(entries);

  return (
    <section id="work" className="index-section" aria-labelledby="work-heading">
      <div className="container section-grid">
        <SectionHeader
          number={SITE.sections.work.number}
          title={SITE.sections.work.title}
          headingId="work-heading"
        />
        <div className="section-body">
          <div className="section-intro-block">
            <p className="section-intro">{SITE.sections.work.intro}</p>
            <p className="work-legend">{SITE.sections.work.legend}</p>
          </div>

          {sorted.length === 0 ? (
            <p className="empty-state">{SITE.sections.work.emptyFallback}</p>
          ) : (
            <ol className="work-list">
              {sorted.map((entry) => (
                <li
                  key={entry.number}
                  id={`work-${entry.number}`}
                  className="work-row"
                >
                  <span className="work-row__num">{entry.number}</span>

                  <div className="work-row__main">
                    <h3 className="work-row__title">{entry.title}</h3>
                    <p className="work-row__summary">{entry.summary}</p>
                    {entry.context || (entry.stack && entry.stack.length > 0) ? (
                      <div className="work-row__meta">
                        {entry.context ? (
                          <p className="work-row__context">{entry.context}</p>
                        ) : null}
                        {entry.stack && entry.stack.length > 0 ? (
                          <p className="work-row__stack">{entry.stack.join(' · ')}</p>
                        ) : null}
                      </div>
                    ) : null}
                  </div>

                  <div className="work-row__status">
                    <StatusBadge status={entry.status} />
                  </div>

                  <div className="work-row__link-cell">
                    {entry.link ? (
                      <a className="work-row__link" href={entry.link.href}>
                        {entry.link.label}
                      </a>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </section>
  );
}
