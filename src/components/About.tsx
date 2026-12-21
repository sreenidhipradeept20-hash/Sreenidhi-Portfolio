import { ArrowUpRight, BookOpen, Compass, Lightbulb, Sparkles } from 'lucide-react';
import SectionHeading from './SectionHeading';

const notes = [
  { icon: BookOpen, title: 'Academic grounding', text: 'A five-year integrated programme blending statistics, programming, and modern data science.' },
  { icon: Compass, title: 'Research curiosity', text: 'Drawn to computer vision, natural language processing, and models that make complex systems easier to understand.' },
  { icon: Lightbulb, title: 'Practical mindset', text: 'I enjoy taking an open question, finding the signal in the noise, and making the result useful to someone.' },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-white section-pad">
      <div className="pointer-events-none absolute right-[-10%] top-10 h-80 w-80 rounded-full bg-lavender/50 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
        <div>
          <SectionHeading
            eyebrow="A little about me"
            title="Curious by nature. Precise by practice."
            description="I’m building the kind of foundation that lets me ask better questions, work with evidence, and create technology that has a meaningful point of view."
          />
          <a href="#contact" className="group inline-flex items-center gap-2 text-sm font-bold text-sky-700">
            Let&apos;s connect
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </div>

        <div className="relative grid gap-4 sm:grid-cols-2">
          <div className="surface-card bg-gradient-to-br from-skywash to-white p-7 sm:col-span-2">
            <div className="mb-5 flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-sky-600 shadow-sm">
                <Sparkles className="h-5 w-5" />
              </span>
              <span className="eyebrow text-sky-600">The short version</span>
            </div>
            <p className="max-w-2xl font-display text-xl font-bold leading-relaxed text-ink sm:text-2xl">
              I love the moment when a messy dataset becomes a clear story — and when a research idea becomes something people can actually use.
            </p>
          </div>
          {notes.map(({ icon: Icon, title, text }) => (
            <div key={title} className="surface-card p-6">
              <Icon className="mb-5 h-5 w-5 text-sky-600" />
              <h3 className="font-display text-base font-extrabold text-ink">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slateink">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
