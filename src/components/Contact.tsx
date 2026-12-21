import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import SectionHeading from './SectionHeading';

const EMAIL = 'sreenidhi.pradeep@example.com';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-[#f6f9ff] section-pad">
      <div className="pointer-events-none absolute bottom-[-20%] left-1/2 h-96 w-[45rem] -translate-x-1/2 rounded-full bg-lavender blur-3xl" />
      <div className="relative mx-auto max-w-5xl">
        <div className="rounded-[34px] bg-ink px-6 py-12 text-white shadow-soft sm:px-10 lg:px-16 lg:py-16">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="eyebrow text-sky-300">Open to possibilities</p>
              <h2 className="mt-4 max-w-2xl font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.045em] sm:text-5xl">Have a question, an idea, or a problem worth exploring?</h2>
              <p className="mt-6 max-w-xl text-base leading-7 text-slate-300">I&apos;m open to internships, research opportunities, collaborations, and thoughtful conversations about AI and data science.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-ink transition hover:-translate-y-0.5 hover:bg-sky-100">Say hello <Send className="h-4 w-4" /></a>
                <button onClick={copyEmail} className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:border-white/50">{copied ? <Check className="h-4 w-4 text-emerald-300" /> : <Copy className="h-4 w-4" />} {copied ? 'Copied' : 'Copy email'}</button>
              </div>
            </div>
            <div className="space-y-3">
              <a href={`mailto:${EMAIL}`} className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10"><span className="flex items-center gap-3"><Mail className="h-4 w-4 text-sky-300" /><span className="text-sm font-semibold">{EMAIL}</span></span><ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:-translate-y-1 group-hover:translate-x-1" /></a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10"><span className="flex items-center gap-3"><Linkedin className="h-4 w-4 text-sky-300" /><span className="text-sm font-semibold">Connect on LinkedIn</span></span><ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:-translate-y-1 group-hover:translate-x-1" /></a>
              <a href="https://github.com/" target="_blank" rel="noreferrer" className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10"><span className="flex items-center gap-3"><Github className="h-4 w-4 text-sky-300" /><span className="text-sm font-semibold">Explore my GitHub</span></span><ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:-translate-y-1 group-hover:translate-x-1" /></a>
              <div className="flex items-center gap-2 px-1 pt-2 text-xs font-semibold text-slate-400"><MapPin className="h-3.5 w-3.5 text-emerald-300" /> Based in India · open to remote opportunities</div>
            </div>
          </div>
        </div>
        <SectionHeading eyebrow="Stay curious" title="The next good question is always worth asking." align="center" />
      </div>
    </section>
  );
}
