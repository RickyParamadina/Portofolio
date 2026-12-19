import { Plus } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function AddButton({ onClick, children }) {
  const { editMode } = useStore();
  if (!editMode) return null;
  return (
    <button type="button" onClick={onClick} className="btn-ghost btn-sm border-dashed">
      <Plus size={14} /> {children}
    </button>
  );
}

export function IconAction({ label, onClick, danger = false, children }) {
  return (
    <button
      type="button" aria-label={label} title={label} onClick={onClick}
      className={`grid h-8 w-8 place-items-center rounded-full border bg-bg/85 backdrop-blur transition hover:scale-105 ${
        danger ? 'border-line/15 text-red-400 hover:border-red-400/60' : 'border-line/15 text-ink hover:border-accent'
      }`}
    >
      {children}
    </button>
  );
}
