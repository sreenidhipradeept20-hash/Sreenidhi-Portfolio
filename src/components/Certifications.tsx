import { Award, BadgeCheck, ExternalLink } from 'lucide-react';
import SectionHeading from './SectionHeading';

const certifications = [
  { title: 'Machine Learning Specialization', provider: 'DeepLearning.AI · Coursera', year: '2025', accent: 'from-sky-100 to-white' },
  { title: 'Deep Learning Specialization', provider: 'DeepLearning.AI · Coursera', year: '2025', accent: 'from-lavender to-white' },
  { title: 'SQL for Data Science', provider: 'UC Davis · Coursera', year: '2024', accent: 'from-emerald-50 to-white' },
  { title: 'Data Analysis with Python', provider: 'IBM · Coursera', year: '2024', accent: 'from-orange-50 to-white' },
];

export default function Certifications() {
  return (
    <section id="certifications" className="relative overflow-hidden bg-white section-pad">
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Credentials"
          title="Learning that compounds."
          description="A selection of focused courses that have strengthened the way I work with data, models, and technical problems."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map(({ title, provider, year, accent }) => (
            <article key={title} className={`surface-card group bg-gradient-to-br p-6 ${accent}`}>
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-amber-500 shadow-sm transition-transform group-hover:rotate-6"><Award className="h-5 w-5" /></span>
                <span className="text-xs font-bold text-slateink">{year}</span>
              </div>
              <h3 className="mt-7 min-h-14 font-display text-base font-extrabold leading-6 text-ink">{title}</h3>
              <p className="mt-3 flex items-start gap-1.5 text-xs font-semibold leading-5 text-slateink"><BadgeCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-600" />{provider}</p>
              <button className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 opacity-70 transition group-hover:opacity-100">View credential <ExternalLink className="h-3.5 w-3.5" /></button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
