import Modal from './Modal';

export default function ConfirmDialog({ open, title, message, confirmLabel = 'Hapus', onConfirm, onCancel }) {
  return (
    <Modal open={open} onClose={onCancel} title={title} size="max-w-md" z="z-[80]">
      <p className="text-sm leading-relaxed text-muted">{message}</p>
      <div className="mt-6 flex justify-end gap-2">
        <button type="button" className="btn-ghost btn-sm" onClick={onCancel}>Batal</button>
        <button type="button" className="btn btn-sm bg-red-500 text-white hover:bg-red-600" onClick={onConfirm}>{confirmLabel}</button>
      </div>
    </Modal>
  );
}
