import { useEffect, useId, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

const stack = [];

export default function Modal({ open, onClose, title, children, size = 'max-w-xl', z = 'z-[70]' }) {
  const ref = useRef(null);
  const id = useId();
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    const prevFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    stack.push(id);
    const t = setTimeout(() => ref.current?.focus(), 30);
    const onKey = (e) => {
      if (e.key === 'Escape' && stack[stack.length - 1] === id) closeRef.current();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
      const i = stack.indexOf(id);
      if (i >= 0) stack.splice(i, 1);
      document.body.style.overflow = stack.length ? 'hidden' : prevOverflow;
      if (prevFocus && prevFocus.focus) prevFocus.focus();
    };
  }, [open, id]);

  return (
    <AnimatePresence>
      {open && (
        <div key="modal" className={`fixed inset-0 ${z} flex items-end justify-center sm:items-center sm:p-4`}>
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => closeRef.current()}
          />
          <motion.div
            ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby={`${id}-title`}
            className={`relative flex max-h-[92vh] w-full ${size} flex-col overflow-hidden rounded-t-3xl border border-line/10 bg-surface shadow-2xl outline-none sm:rounded-3xl`}
            initial={{ opacity: 0, y: 40, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.22 }}
          >
            <div className="flex items-center justify-between border-b border-line/10 px-6 py-4">
              <h3 id={`${id}-title`} className="font-display text-lg font-semibold">{title}</h3>
              <button type="button" aria-label="Close dialog" onClick={() => closeRef.current()}
                className="grid h-9 w-9 place-items-center rounded-full text-muted transition hover:bg-line/10 hover:text-ink">
                <X size={18} />
              </button>
            </div>
            <div className="overflow-y-auto px-6 py-5">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
