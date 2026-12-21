import { useEffect, useState } from 'react';
import { NOW_ENTRY, resolveNowDisplay, type NowEntry } from '../content/now';
import { SITE } from '../content/site';
import { SectionHeader } from './SectionHeader';

type NowSectionProps = {
  entry?: NowEntry;
};

export function NowSection({ entry = NOW_ENTRY }: NowSectionProps) {
  const [display, setDisplay] = useState(() =>
    resolveNowDisplay(entry, SITE.sections.now.emptyFallback),
  );

  // Re-check Asia/Kolkata month in the browser so prerendered output never stays stale.
  useEffect(() => {
    setDisplay(resolveNowDisplay(entry, SITE.sections.now.emptyFallback));
  }, [entry]);

  return (
    <section id="now" className="index-section index-section--now" aria-labelledby="now-heading">
      <div className="container section-grid">
        <SectionHeader
          number={SITE.sections.now.number}
          title={SITE.sections.now.title}
          headingId="now-heading"
        />
        <div className="now-content">
          {display.monthLabel ? (
            <p className="now-content__month">{display.monthLabel}</p>
          ) : null}
          <p className="now-content__text">{display.text}</p>
        </div>
      </div>
    </section>
  );
}
