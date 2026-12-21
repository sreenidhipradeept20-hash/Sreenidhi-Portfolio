import { useState } from 'react';
import About from '@/components/About';
import Certifications from '@/components/Certifications';
import Contact from '@/components/Contact';
import Education from '@/components/Education';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import LayoutEditor, { type SectionKey } from '@/components/LayoutEditor';
import Navbar from '@/components/Navbar';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';

const initialOrder: SectionKey[] = ['about', 'skills', 'projects', 'education', 'certifications', 'contact'];

const sections: Record<SectionKey, () => JSX.Element> = {
  about: About,
  skills: Skills,
  projects: Projects,
  education: Education,
  certifications: Certifications,
  contact: Contact,
};

function App() {
  const [order, setOrder] = useState<SectionKey[]>(initialOrder);
  const [editing, setEditing] = useState(false);

  const reorder = (source: SectionKey, target: SectionKey) => {
    setOrder((current) => {
      const next = [...current];
      const sourceIndex = next.indexOf(source);
      let targetIndex = next.indexOf(target);
      next.splice(sourceIndex, 1);
      if (sourceIndex < targetIndex) targetIndex -= 1;
      next.splice(targetIndex, 0, source);
      return next;
    });
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f8faff] text-ink">
      <Navbar editing={editing} onToggleLayout={() => setEditing((current) => !current)} />
      <main>
        <Hero />
        <div className="relative">
          {order.map((sectionKey) => {
            const Section = sections[sectionKey];
            return (
              <div
                key={sectionKey}
                draggable={editing}
                onDragStart={(event) => event.dataTransfer.setData('text/section', sectionKey)}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault();
                  const source = event.dataTransfer.getData('text/section') as SectionKey;
                  if (source && source !== sectionKey) reorder(source, sectionKey);
                }}
                className={editing ? 'edit-shell mx-2 my-2 cursor-grab active:cursor-grabbing' : ''}
              >
                {editing && <div className="pointer-events-none absolute right-5 top-5 z-10 rounded-full bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-sky-700 shadow-card">Drag section</div>}
                <Section />
              </div>
            );
          })}
        </div>
      </main>
      <Footer />
      <LayoutEditor
        order={order}
        editing={editing}
        onToggle={() => setEditing((current) => !current)}
        onReset={() => setOrder(initialOrder)}
        onReorder={reorder}
      />
    </div>
  );
}

export default App;
