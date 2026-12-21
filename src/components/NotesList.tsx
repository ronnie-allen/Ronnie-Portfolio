import type { NoteEntry } from '../content/notes';
import { SITE } from '../content/site';
import { SectionHeader } from './SectionHeader';

type NotesListProps = {
  entries: readonly NoteEntry[];
};

export function NotesList({ entries }: NotesListProps) {
  return (
    <section id="notes" className="index-section" aria-labelledby="notes-heading">
      <div className="container section-grid">
        <SectionHeader
          number={SITE.sections.notes.number}
          title={SITE.sections.notes.title}
          headingId="notes-heading"
        />
        <div className="section-body">
          <div className="section-intro-block">
            <p className="section-intro">{SITE.sections.notes.intro}</p>
          </div>

          {entries.length === 0 ? (
            <p className="empty-state">{SITE.sections.notes.emptyFallback}</p>
          ) : (
            <ul className="notes-list">
              {entries.map((note) => (
                <li key={note.href} className="note-row">
                  <p className="note-row__date">{note.date}</p>
                  <div className="note-row__main">
                    <h3 className="note-row__title">
                      <a className="note-row__link" href={note.href}>
                        {note.title}
                      </a>
                    </h3>
                    {note.description ? (
                      <p className="note-row__desc">{note.description}</p>
                    ) : null}
                  </div>
                  <p className="note-row__dest">{note.destination}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
