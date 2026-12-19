import { motion } from 'framer-motion';
import { ArrowDown, Braces, Code2, Cpu, GitBranch, Terminal } from 'lucide-react';
import Img from '../components/Img';
import { useStore } from '../context/StoreContext';
import { contactChannels } from '../utils/links';

const FLOATS = [
  { Icon: Code2, cls: 'left-0 top-10', d: 0 },
  { Icon: Terminal, cls: 'right-0 top-28', d: 1 },
  { Icon: GitBranch, cls: 'left-1 bottom-28', d: 2 },
  { Icon: Braces, cls: 'right-3 bottom-8', d: 1.5 },
  { Icon: Cpu, cls: 'left-1/2 -top-1', d: 0.7 },
];

export default function Hero() {
  const { data } = useStore();
  const { profile, contacts } = data;
  const socials = contactChannels(contacts).filter((c) => c.href);

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28" aria-label="Introduction">
      <div className="grid-bg absolute inset-0" aria-hidden="true" />
      <motion.div aria-hidden="true" className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-accent/20 blur-[120px]"
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }} transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.div aria-hidden="true" className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-accent2/20 blur-[120px]"
        animate={{ x: [0, -30, 0], y: [0, -30, 0] }} transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }} />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="font-display text-lg text-accent">Hello, I'm</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}
            className="mt-2 break-words font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            {profile.name}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }}
            className="mt-5 font-display text-xl font-medium text-ink/90 sm:text-2xl">{profile.headline}</motion.p>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{profile.intro}</motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.32 }} className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">Explore My Work <ArrowDown size={16} /></a>
            <a href="#contact" className="btn-ghost">Let's Connect</a>
          </motion.div>
          {socials.length > 0 && (
            <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }} className="mt-8 flex gap-2">
              {socials.map(({ key, label, Icon, href }) => (
                <li key={key}>
                  <a href={href} aria-label={label} {...(key === 'email' ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                    className="grid h-11 w-11 place-items-center rounded-full border border-line/15 text-muted transition hover:-translate-y-0.5 hover:border-accent hover:text-ink"><Icon size={18} /></a>
                </li>
              ))}
            </motion.ul>
          )}
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 0.6 }}
          className="relative mx-auto w-full max-w-sm px-6 pb-6 pt-6">
          {FLOATS.map(({ Icon, cls, d }) => (
            <motion.div key={cls} aria-hidden="true"
              className={`absolute ${cls} z-10 grid h-12 w-12 place-items-center rounded-2xl border border-line/10 bg-surface/80 text-accent shadow-lg backdrop-blur`}
              animate={{ y: [0, -10, 0] }} transition={{ duration: 5 + d, repeat: Infinity, ease: 'easeInOut', delay: d }}>
              <Icon size={20} />
            </motion.div>
          ))}
          <div className="rounded-[2rem] bg-gradient-to-br from-accent/60 via-line/10 to-accent2/60 p-px">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-[calc(2rem-1px)] bg-surface">
              <Img id={profile.photoId} alt={`Portrait of ${profile.name}`} className="h-full w-full object-cover"
                fallback={
                  <div className="grid h-full w-full place-items-center bg-gradient-to-br from-raised to-surface">
                    <span className="font-display text-7xl font-bold text-accent/80">{profile.initials}</span>
                  </div>
                } />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
