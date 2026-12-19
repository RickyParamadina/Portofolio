import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';

export default function Toasts() {
  const { toasts } = useStore();
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-20 z-[100] flex flex-col items-center gap-2 px-4" role="status" aria-live="polite">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
            className={`pointer-events-auto max-w-md rounded-xl border px-4 py-3 text-sm shadow-xl backdrop-blur ${
              t.type === 'error' ? 'border-red-400/40 bg-surface text-red-300' : t.type === 'success' ? 'border-emerald-400/40 bg-surface text-emerald-300' : 'border-line/15 bg-surface text-ink'
            }`}
          >
            {t.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
