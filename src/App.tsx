import { ContactSection } from './components/ContactSection';
import { Hero } from './components/Hero';
import { NotesList } from './components/NotesList';
import { NowSection } from './components/NowSection';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { WorkList } from './components/WorkList';
import { NOTE_ENTRIES } from './content/notes';
import { WORK_ENTRIES } from './content/work';

export function App() {
  return (
    <div className="work-index-shell">
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Hero entries={WORK_ENTRIES} />
        <NowSection />
        <WorkList entries={WORK_ENTRIES} />
        <NotesList entries={NOTE_ENTRIES} />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}

export default App;
