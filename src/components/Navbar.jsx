import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import useActiveSection from '../hooks/useActiveSection';
import useTheme from '../hooks/useTheme';

export const NAV_LINKS = [
  ['home', 'Home'], ['about', 'About'], ['skills', 'Skills'],
  ['projects', 'Projects'], ['experience', 'Experience'], ['contact', 'Contact'],
];

export default function Navbar() {
  const { data, downloadCv } = useStore();
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(NAV_LINKS.map((l) => l[0]));

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const ThemeBtn = (
    <button type="button" onClick={toggle} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      className="grid h-11 w-11 place-items-center rounded-full border border-line/15 text-ink transition hover:bg-line/5">
      {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled || open ? 'border-b border-line/10 bg-bg/80 backdrop-blur-xl' : 'border-b border-transparent'}`}>
      <nav aria-label="Main navigation" className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#home" className="flex items-center gap-2 font-display text-lg font-bold tracking-tight" aria-label={`${data.profile.name} — home`}>
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent text-sm text-white">{data.profile.initials}</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={active === id ? 'true' : undefined}
                className={`relative rounded-full px-3.5 py-2 text-sm transition-colors ${active === id ? 'text-ink' : 'text-muted hover:text-ink'}`}>
                {label}
                {active === id && (
                  <motion.span layoutId="nav-indicator" className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-accent" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          {ThemeBtn}
          <button type="button" onClick={downloadCv} className="btn-primary btn-sm"><Download size={15} /> Download CV</button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          {ThemeBtn}
          <button type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)} className="grid h-11 w-11 place-items-center rounded-full border border-line/15">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden lg:hidden">
            <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-5 pb-5 sm:px-8">
              {NAV_LINKS.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} onClick={() => setOpen(false)}
                    className={`flex min-h-[44px] items-center rounded-xl px-3 text-base ${active === id ? 'bg-line/5 text-ink' : 'text-muted'}`}>{label}</a>
                </li>
              ))}
              <li className="pt-2">
                <button type="button" onClick={() => { setOpen(false); downloadCv(); }} className="btn-primary w-full"><Download size={16} /> Download CV</button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
