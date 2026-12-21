import { ArrowUpRight, Bot, Database, Github, Leaf, Network, Quote } from 'lucide-react';
import SectionHeading from './SectionHeading';

const projects = [
  {
    number: '01',
    icon: Leaf,
    category: 'Climate intelligence · Agriculture',
    title: 'AgriVision',
    description: 'A climate-aware agricultural monitoring platform that brings crop health, environmental signals, and actionable insight into one focused view.',
    tags: ['Computer Vision', 'Climate Data', 'ML Pipeline'],
    className: 'bg-gradient-to-br from-[#ecfbf4] to-white',
  },
  {
    number: '02',
    icon: Bot,
    category: 'RAG application · Public finance',
    title: 'Union Budget AI Assistant',
    description: 'An AI-powered assistant that makes India’s Union Budget easier to explore through document retrieval, grounded answers, and plain-language summaries.',
    tags: ['RAG', 'NLP', 'Document Intelligence'],
    className: 'bg-gradient-to-br from-skywash to-white',
  },
  {
    number: '03',
    icon: Network,
    category: 'Research direction · Deep learning',
    title: 'Deep Learning Research Projects',
    description: 'A growing collection of experiments across neural networks, representation learning, and model evaluation — with an emphasis on understanding why models work.',
    tags: ['Neural Networks', 'Experiments', 'Model Evaluation'],
    className: 'bg-gradient-to-br from-lavender to-white',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden bg-white section-pad">
      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Selected work"
            title="Ideas I’ve taken from sketch to system."
            description="A few projects that show how I think: start with a real problem, build carefully, then make the output understandable."
          />
          <a href="#contact" className="group mb-12 inline-flex shrink-0 items-center gap-2 text-sm font-bold text-sky-700 lg:mb-16">
            Ask me about a project <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {projects.map(({ number, icon: Icon, category, title, description, tags, className }, index) => (
            <article key={title} className={`surface-card group flex min-h-[320px] flex-col justify-between p-7 sm:p-9 ${index === 2 ? 'lg:col-span-2 lg:min-h-[270px]' : ''} ${className}`}>
              <div className="flex items-start justify-between">
                <span className="font-display text-sm font-extrabold text-slateink/60">/{number}</span>
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/80 text-ink shadow-sm transition-transform group-hover:rotate-6">
                  <Icon className="h-5 w-5" />
                </span>
              </div>
              <div className={index === 2 ? 'lg:max-w-3xl' : ''}>
                <p className="eyebrow mb-3 text-slateink">{category}</p>
                <h3 className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{title}</h3>
                <p className="mt-4 max-w-2xl text-sm leading-6 text-slateink">{description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {tags.map((tag) => <span key={tag} className="rounded-full border border-white/80 bg-white/75 px-3 py-1.5 text-xs font-bold text-ink">{tag}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-5 rounded-3xl border border-line bg-[#fbfcff] p-6 sm:flex-row sm:items-center sm:p-7">
          <div className="flex items-center gap-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-white"><Quote className="h-5 w-5" /></span>
            <p className="max-w-xl text-sm font-semibold leading-6 text-ink">The best project is one that leaves you with a better question than the one you started with.</p>
          </div>
          <a href="https://github.com/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-sky-700">View GitHub <Github className="h-4 w-4" /></a>
        </div>
      </div>
    </section>
  );
}
