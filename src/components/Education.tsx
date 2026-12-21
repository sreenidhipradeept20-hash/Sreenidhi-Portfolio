import { ArrowUpRight, BookOpen, GraduationCap, Microscope } from 'lucide-react';
import SectionHeading from './SectionHeading';

const focusAreas = ['Statistics & probability', 'Machine learning', 'Deep learning', 'Database systems', 'Research methods'];

export default function Education() {
  return (
    <section id="education" className="relative overflow-hidden bg-[#f6f9ff] section-pad">
      <div className="pointer-events-none absolute right-[-5%] top-1/3 h-96 w-96 rounded-full bg-lavender/70 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
        <div>
          <SectionHeading
            eyebrow="The foundation"
            title="Learning with a research lens."
            description="My degree is where technical discipline meets a growing interest in the questions that sit underneath the models."
          />
          <div className="flex items-center gap-3 text-sm font-bold text-sky-700">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Currently pursuing
          </div>
        </div>

        <div className="surface-card relative overflow-hidden p-7 sm:p-10">
          <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-sky-100 blur-3xl" />
          <div className="relative flex flex-col gap-8 sm:flex-row">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-ink text-white shadow-lg shadow-slate-200">
              <GraduationCap className="h-8 w-8" />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-sky-700">Integrated MSc · 4th Year</p>
                  <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Data Science</h3>
                </div>
                <span className="rounded-full bg-lavender px-3 py-1.5 text-xs font-bold text-ink">2022 — present</span>
              </div>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-slateink">A five-year integrated programme covering mathematics, statistics, programming, data engineering, machine learning, and advanced AI. Alongside coursework, I am building a project portfolio that connects theory with grounded, real-world use cases.</p>
              <div className="mt-7 flex flex-wrap gap-2">
                {focusAreas.map((area) => <span key={area} className="rounded-full border border-line bg-slate-50 px-3 py-1.5 text-xs font-bold text-ink">{area}</span>)}
              </div>
            </div>
          </div>
          <div className="relative mt-8 grid gap-3 border-t border-line pt-7 sm:grid-cols-3">
            <div className="flex items-center gap-2 text-xs font-bold text-slateink"><BookOpen className="h-4 w-4 text-sky-600" /> Build fundamentals</div>
            <div className="flex items-center gap-2 text-xs font-bold text-slateink"><Microscope className="h-4 w-4 text-sky-600" /> Ask better questions</div>
            <a href="#projects" className="group flex items-center gap-2 text-xs font-bold text-sky-700 sm:justify-end">See applied work <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
