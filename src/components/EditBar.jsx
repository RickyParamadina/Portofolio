import { Check, Pencil, SlidersHorizontal } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function EditBar() {
  const { editMode, setEditMode, setManageTab } = useStore();
  return (
    <div className="fixed bottom-4 right-4 z-[60]">
      {editMode ? (
        <div className="flex items-center gap-2 rounded-full border border-accent/40 bg-surface/95 p-1.5 pl-4 shadow-2xl backdrop-blur">
          <span className="hidden text-xs text-muted sm:inline">Edit mode on</span>
          <button type="button" className="btn-primary btn-sm" onClick={() => setManageTab('profile')}><SlidersHorizontal size={14} /> Manage Content</button>
          <button type="button" className="btn-ghost btn-sm" onClick={() => setEditMode(false)}><Check size={14} /> Done</button>
        </div>
      ) : (
        <button type="button" className="btn-primary shadow-2xl" onClick={() => setEditMode(true)}><Pencil size={16} /> Edit Portfolio</button>
      )}
    </div>
  );
}
