import { BarChart3, Braces, Database, Globe2, LineChart, Network, Sparkles } from 'lucide-react';
import SectionHeading from './SectionHeading';

const skills = [
  { name: 'Python', type: 'Primary language', icon: Braces, level: 92, tone: 'bg-sky-500' },
  { name: 'Machine Learning', type: 'Modelling & prediction', icon: Sparkles, level: 88, tone: 'bg-blue-500' },
  { name: 'Deep Learning', type: 'Neural architectures', icon: Network, level: 84, tone: 'bg-indigo-400' },
  { name: 'SQL', type: 'Data querying', icon: Database, level: 90, tone: 'bg-cyan-500' },
  { name: 'Data Visualization', type: 'Insight design', icon: BarChart3, level: 89, tone: 'bg-teal-500' },
  { name: 'HTML / CSS / JS', type: 'Web foundations', icon: Globe2, level: 84, tone: 'bg-orange-400' },
];

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden bg-[#f6f9ff] section-pad">
      <div className="pointer-events-none absolute bottom-0 left-[-8%] h-96 w-96 rounded-full bg-sky-100 blur-3xl" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="My toolkit"
          title="Tools for turning questions into direction."
          description="A balanced toolkit across programming, modelling, analysis, and the visual layer that helps insights land with clarity."
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {skills.map(({ name, type, icon: Icon, level, tone }) => (
            <div key={name} className="surface-card group p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-skywash text-sky-700 transition-colors group-hover:bg-lavender">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-extrabold text-ink">{name}</h3>
                    <p className="mt-1 text-xs text-slateink">{type}</p>
                  </div>
                </div>
                <span className="text-sm font-extrabold text-sky-700">{level}%</span>
              </div>
              <div className="mt-6 h-2 overflow-hidden rounded-full bg-slate-100">
                <div className={`h-full rounded-full ${tone} transition-all duration-700 group-hover:brightness-110`} style={{ width: `${level}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-3 rounded-3xl border border-white/80 bg-white/70 p-5 shadow-sm">
          <LineChart className="h-5 w-5 text-sky-600" />
          <p className="text-sm font-semibold text-slateink">Also exploring:</p>
          {['NLP', 'Computer Vision', 'Research Methods', 'Storytelling with Data'].map((item) => (
            <span key={item} className="rounded-full bg-lavender px-3 py-1.5 text-xs font-bold text-ink">{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
