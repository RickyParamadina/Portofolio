import { motion } from 'framer-motion';

export function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function Section({ id, title, description, action, children, className = '' }) {
  return (
    <section id={id} className={`relative py-20 sm:py-28 ${className}`} aria-labelledby={`${id}-title`}>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 id={`${id}-title`} className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
            {description && <p className="mt-3 leading-relaxed text-muted">{description}</p>}
          </div>
          {action}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
