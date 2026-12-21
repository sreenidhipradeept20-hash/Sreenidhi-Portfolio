import { ArrowUp, Github, Heart, Linkedin, Mail, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white px-6 py-8 sm:px-10 lg:px-20">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
        <a href="#home" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-lavender"><Sparkles className="h-4 w-4 text-sky-700" /></span>
          <span className="font-display text-sm font-extrabold text-ink">sreenidhi<span className="text-sky-600">.</span></span>
        </a>
        <p className="flex items-center gap-1.5 text-xs font-medium text-slateink">Built with curiosity and <Heart className="h-3.5 w-3.5 fill-coral text-coral" /> by Sreenidhi</p>
        <div className="flex items-center gap-2">
          {[{ icon: Linkedin, href: 'https://www.linkedin.com/', label: 'LinkedIn' }, { icon: Github, href: 'https://github.com/', label: 'GitHub' }, { icon: Mail, href: 'mailto:sreenidhi.pradeep@example.com', label: 'Email' }].map(({ icon: Icon, href, label }) => (
            <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" aria-label={label} className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-slateink transition hover:border-sky-300 hover:bg-skywash hover:text-sky-700"><Icon className="h-3.5 w-3.5" /></a>
          ))}
          <a href="#home" aria-label="Back to top" className="ml-2 flex h-8 w-8 items-center justify-center rounded-full bg-ink text-white transition hover:bg-sky-600"><ArrowUp className="h-3.5 w-3.5" /></a>
        </div>
      </div>
    </footer>
  );
}
