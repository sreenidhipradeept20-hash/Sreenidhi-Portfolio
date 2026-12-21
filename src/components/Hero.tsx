import { ArrowDown, ArrowUpRight, BrainCircuit, Database, Sparkles } from 'lucide-react';

const PROFILE_PHOTO_URL = '/WhatsApp_Image_2026-12-21_at_7.08.17_PM.jpeg';

const stats = [
  { icon: BrainCircuit, value: 'AI / ML', label: 'Research direction' },
  { icon: Database, value: '4th year', label: 'Integrated MSc' },
  { icon: Sparkles, value: '10+', label: 'Projects explored' },
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-br from-white via-[#f4f8ff] to-lavender/70 pt-32 sm:pt-36 lg:pt-44">
      <div className="pointer-events-none absolute -left-32 top-24 h-72 w-72 rounded-full bg-sky-200/55 blur-3xl" />
      <div className="pointer-events-none absolute right-[-10%] top-[-8%] h-[34rem] w-[34rem] rounded-full bg-lavender/80 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-40 w-1/2 -translate-x-1/2 rounded-full bg-sky-100/70 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 pb-24 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-20 lg:pb-28">
        <div className="animate-fade-up">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/70 px-4 py-2 text-xs font-bold text-sky-700 shadow-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Exploring ideas at the intersection of data & intelligence
          </div>
          <h1 className="display-title max-w-3xl text-5xl leading-[1.03] sm:text-6xl lg:text-[5.4rem]">
            Building a clearer future with <span className="gradient-ink">data.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-slateink sm:text-xl">
            I&apos;m <span className="font-bold text-ink">Sreenidhi Pradeep</span>, a 4th-year Integrated MSc Data Science student and aspiring AI researcher who turns complex questions into thoughtful, measurable solutions.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="button-primary">
              Explore my work <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href="#contact" className="button-secondary">
              Start a conversation
            </a>
          </div>
          <div className="mt-11 flex items-center gap-3 text-sm font-semibold text-slateink">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-sky-600 shadow-sm ring-1 ring-sky-100">
              <ArrowDown className="h-4 w-4" />
            </span>
            Scroll to discover
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md animate-fade-up [animation-delay:150ms] lg:ml-auto">
          <div className="absolute -inset-5 rounded-[44px] bg-gradient-to-br from-sky-200/70 via-white/20 to-lilac/70 blur-2xl" />
          <div className="relative overflow-hidden rounded-[34px] border-[10px] border-white bg-white shadow-soft">
            <img src={PROFILE_PHOTO_URL} alt="Sreenidhi Pradeep" className="aspect-[0.82] w-full object-cover object-top" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent px-6 pb-6 pt-24">
              <p className="font-display text-xl font-extrabold text-white">Sreenidhi Pradeep</p>
              <p className="mt-1 text-sm font-medium text-sky-100">Data Science · AI Research</p>
            </div>
          </div>
          <div className="absolute -left-5 top-10 animate-float rounded-2xl border border-white bg-white/90 px-4 py-3 shadow-card backdrop-blur sm:-left-12">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slateink">Focus</p>
            <p className="mt-1 text-sm font-extrabold text-ink">Applied AI</p>
          </div>
          <div className="absolute -bottom-6 -right-4 animate-float-reverse rounded-2xl border border-white bg-white/90 px-4 py-3 shadow-card backdrop-blur sm:-right-10">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slateink">Currently</p>
            <p className="mt-1 text-sm font-extrabold text-ink">Learning deeply</p>
          </div>
        </div>
      </div>

      <div className="relative border-y border-white/80 bg-white/55 backdrop-blur-sm">
        <div className="mx-auto grid max-w-7xl divide-y divide-line px-6 sm:px-10 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:px-20">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center gap-4 py-5 sm:justify-center sm:py-6">
              <Icon className="h-5 w-5 text-sky-600" />
              <div>
                <p className="font-display text-sm font-extrabold text-ink">{value}</p>
                <p className="mt-0.5 text-xs text-slateink">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
