import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProfileTab from './manage/ProfileTab';
import AboutTab from './manage/AboutTab';
import ContactTab from './manage/ContactTab';
import DataTab from './manage/DataTab';

const TABS = [['profile', 'Profil'], ['about', 'About'], ['contact', 'Kontak'], ['data', 'Data']];

export default function ManagePanel() {
  const { manageTab, setManageTab } = useStore();
  const [tab, setTab] = useState('profile');
  const open = !!manageTab;
  useEffect(() => { if (manageTab) setTab(manageTab); }, [manageTab]);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setManageTab(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, setManageTab]);

  return (
    <AnimatePresence>
      {open && (
        <div key="panel" className="fixed inset-0 z-[65]">
          <motion.div className="absolute inset-0 bg-black/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setManageTab(null)} />
          <motion.aside role="dialog" aria-modal="true" aria-label="Manage content"
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-line/10 bg-surface shadow-2xl"
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'tween', duration: 0.25 }}>
            <div className="flex items-center justify-between border-b border-line/10 px-5 py-4">
              <div>
                <h2 className="font-display text-lg font-semibold">Manage Content</h2>
                <p className="text-xs text-muted">Disimpan di browser ini saja</p>
              </div>
              <button type="button" aria-label="Close panel" onClick={() => setManageTab(null)} className="grid h-9 w-9 place-items-center rounded-full text-muted hover:bg-line/10 hover:text-ink"><X size={18} /></button>
            </div>
            <div role="tablist" className="flex gap-1 border-b border-line/10 px-3 pt-2">
              {TABS.map(([id, label]) => (
                <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)}
                  className={`min-h-[44px] border-b-2 px-3 text-sm transition ${tab === id ? 'border-accent text-ink' : 'border-transparent text-muted hover:text-ink'}`}>{label}</button>
              ))}
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              <div hidden={tab !== 'profile'}><ProfileTab /></div>
              <div hidden={tab !== 'about'}><AboutTab /></div>
              <div hidden={tab !== 'contact'}><ContactTab /></div>
              <div hidden={tab !== 'data'}><DataTab /></div>
              <p className="mt-6 text-xs text-muted">Skill, project, pengalaman, sertifikat, dan galeri diedit langsung di tiap section saat Edit mode aktif.</p>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
