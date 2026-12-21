import type { DragEvent } from 'react';
import { GripVertical, LayoutPanelTop, RotateCcw, X } from 'lucide-react';

export type SectionKey = 'about' | 'skills' | 'projects' | 'education' | 'certifications' | 'contact';

interface Props {
  order: SectionKey[];
  editing: boolean;
  onToggle: () => void;
  onReset: () => void;
  onReorder: (source: SectionKey, target: SectionKey) => void;
}

const labels: Record<SectionKey, string> = {
  about: 'About',
  skills: 'Skills',
  projects: 'Projects',
  education: 'Education',
  certifications: 'Certifications',
  contact: 'Contact',
};

export default function LayoutEditor({ order, editing, onToggle, onReset, onReorder }: Props) {
  const handleDrop = (event: DragEvent<HTMLButtonElement>, target: SectionKey) => {
    event.preventDefault();
    const source = event.dataTransfer.getData('text/section') as SectionKey;
    if (source && source !== target) onReorder(source, target);
  };

  return (
    <div className="fixed bottom-5 left-1/2 z-[60] w-[calc(100%-32px)] max-w-2xl -translate-x-1/2">
      {!editing ? (
        <button
          onClick={onToggle}
          className="mx-auto flex items-center gap-2 rounded-full border border-white/80 bg-white/90 px-4 py-3 text-xs font-bold text-ink shadow-soft backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-sky-300"
        >
          <LayoutPanelTop className="h-4 w-4 text-sky-600" />
          Arrange sections
        </button>
      ) : (
        <div className="rounded-2xl border border-sky-200 bg-white/95 p-3 shadow-soft backdrop-blur-xl">
          <div className="flex items-center justify-between gap-3 border-b border-line px-2 pb-3">
            <div>
              <p className="text-xs font-bold text-ink">Layout editor</p>
              <p className="mt-0.5 text-[11px] text-slateink">Drag a section to change its order.</p>
            </div>
            <button onClick={onToggle} aria-label="Close layout editor" className="rounded-full p-1.5 text-slateink transition hover:bg-lavender hover:text-ink">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="flex gap-2 overflow-x-auto py-3">
            {order.map((section) => (
              <button
                key={section}
                draggable
                onDragStart={(event) => event.dataTransfer.setData('text/section', section)}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => handleDrop(event, section)}
                className="flex shrink-0 cursor-grab items-center gap-1.5 rounded-full border border-line bg-slate-50 px-3 py-2 text-xs font-semibold text-ink transition hover:border-sky-300 hover:bg-skywash active:cursor-grabbing"
              >
                <GripVertical className="h-3.5 w-3.5 text-sky-500" />
                {labels[section]}
              </button>
            ))}
          </div>
          <button onClick={onReset} className="ml-2 inline-flex items-center gap-1.5 text-[11px] font-bold text-slateink transition hover:text-sky-600">
            <RotateCcw className="h-3 w-3" /> Reset order
          </button>
        </div>
      )}
    </div>
  );
}
