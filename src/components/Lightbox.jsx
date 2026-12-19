import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useImageUrl } from '../hooks/useImageUrl';

export default function Lightbox({ items, index, onClose, onChange }) {
  const item = index !== null && items[index] ? items[index] : null;
  const url = useImageUrl(item?.imageId);
  const count = items.length;

  useEffect(() => {
    if (!item) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && count > 1) onChange((index + 1) % count);
      if (e.key === 'ArrowLeft' && count > 1) onChange((index - 1 + count) % count);
    };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [item, index, count, onClose, onChange]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer"
          className="fixed inset-0 z-[90] flex flex-col bg-black/90 backdrop-blur-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        >
          <div className="flex items-center justify-between px-4 py-3 text-white/80">
            <span className="text-sm">{count > 1 ? `${index + 1} / ${count}` : ''}</span>
            <button type="button" aria-label="Close viewer" onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full hover:bg-white/10">
              <X size={20} />
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4" onClick={onClose}>
            {url && <img src={url} alt={item.caption || 'Enlarged image'} className="max-h-full max-w-full rounded-lg object-contain" onClick={(e) => e.stopPropagation()} />}
            {count > 1 && (
              <>
                <button type="button" aria-label="Previous image" onClick={(e) => { e.stopPropagation(); onChange((index - 1 + count) % count); }}
                  className="absolute left-2 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"><ChevronLeft /></button>
                <button type="button" aria-label="Next image" onClick={(e) => { e.stopPropagation(); onChange((index + 1) % count); }}
                  className="absolute right-2 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"><ChevronRight /></button>
              </>
            )}
          </div>
          <p className="min-h-[3.5rem] px-6 py-4 text-center text-sm text-white/80">{item.caption}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
