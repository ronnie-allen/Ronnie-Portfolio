import { SITE } from '../content/site';
import { SectionHeader } from './SectionHeader';

export function ContactSection() {
  return (
    <section id="contact" className="index-section" aria-labelledby="contact-heading">
      <div className="container section-grid">
        <SectionHeader
          number={SITE.sections.contact.number}
          title={SITE.sections.contact.title}
          headingId="contact-heading"
        />
        <div className="contact-content">
          <p className="contact-content__copy">{SITE.sections.contact.copy}</p>
          <a
            className="contact-content__link"
            href={`mailto:${SITE.sections.contact.email}`}
          >
            {SITE.sections.contact.linkLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
