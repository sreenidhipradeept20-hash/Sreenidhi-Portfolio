import { useEffect, useState } from 'react';
import { ArrowUpRight, LayoutPanelTop, Menu, Sparkles, X } from 'lucide-react';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

interface Props {
  editing: boolean;
  onToggleLayout: () => void;
}

export default function Navbar({ editing, onToggleLayout }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const sectionIds = ['home', ...links.map((link) => link.href.slice(1))];
      let current = '#home';
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= 150) current = `#${id}`;
      }
      setActive(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 px-4 pt-4 transition-all duration-300 sm:px-6 lg:px-10 ${scrolled ? 'pt-3' : ''}`}>
      <nav className={`mx-auto flex h-16 max-w-7xl items-center justify-between rounded-2xl border px-4 transition-all duration-300 sm:px-6 ${scrolled ? 'border-white/90 bg-white/90 shadow-card backdrop-blur-xl' : 'border-white/70 bg-white/70 shadow-soft backdrop-blur-md'}`}>
        <a href="#home" className="group flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-lavender shadow-lg shadow-sky-100 transition-transform group-hover:rotate-6">
            <Sparkles className="h-4 w-4 text-ink" />
          </span>
          <span className="font-display text-base font-extrabold tracking-tight text-ink sm:text-lg">
            sreenidhi<span className="text-sky-600">.</span>
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative text-sm font-semibold transition-colors after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:rounded-full after:bg-sky-500 after:transition-all ${active === link.href ? 'text-sky-700 after:w-full' : 'text-slateink after:w-0 hover:text-ink hover:after:w-full'}`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <button
            onClick={onToggleLayout}
            className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-bold transition ${editing ? 'bg-lavender text-ink' : 'text-slateink hover:bg-skywash hover:text-ink'}`}
          >
            <LayoutPanelTop className="h-3.5 w-3.5" />
            {editing ? 'Done editing' : 'Arrange'}
          </button>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-xs font-bold text-white transition hover:bg-sky-600">
            Let&apos;s talk <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <button onClick={() => setOpen(!open)} aria-label="Toggle menu" className="rounded-xl p-2 text-ink transition hover:bg-skywash lg:hidden">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="mx-auto mt-2 max-w-7xl rounded-2xl border border-white/90 bg-white/95 p-3 shadow-card backdrop-blur-xl lg:hidden">
          <div className="space-y-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`block rounded-xl px-4 py-3 text-sm font-semibold transition ${active === link.href ? 'bg-skywash text-sky-700' : 'text-slateink hover:bg-slate-50 hover:text-ink'}`}
              >
                {link.label}
              </a>
            ))}
          </div>
          <button onClick={onToggleLayout} className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-lavender px-4 py-3 text-sm font-bold text-ink">
            <LayoutPanelTop className="h-4 w-4" /> {editing ? 'Done editing' : 'Arrange sections'}
          </button>
        </div>
      )}
    </header>
  );
}
