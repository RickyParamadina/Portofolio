import { useEffect, useMemo, useRef, useState } from 'react';
import { ImagePlus, Trash2 } from 'lucide-react';
import { useImageUrl } from '../hooks/useImageUrl';
import { ACCEPTED_TYPES, MAX_MB, validateImage } from '../utils/image';

// value: { id, file, removed }. Gambar baru hanya disimpan saat form disimpan (lihat commitImage).
export default function ImagePicker({ label, value, onChange, aspect = 'aspect-video' }) {
  const inputRef = useRef(null);
  const [error, setError] = useState('');
  const preview = useMemo(() => (value.file ? URL.createObjectURL(value.file) : null), [value.file]);
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);
  const stored = useImageUrl(value.removed ? null : value.id);
  const src = preview || stored;

  const pick = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const err = validateImage(file);
    if (err) return setError(err);
    setError('');
    onChange({ ...value, file, removed: false });
  };
  const clear = () => {
    setError('');
    onChange(value.file ? { ...value, file: null } : { ...value, removed: true });
  };

  return (
    <div>
      <span className="label">{label}</span>
      <div className={`relative ${aspect} w-full max-w-sm overflow-hidden rounded-xl border border-dashed border-line/20 bg-raised`}>
        {src ? (
          <img src={src} alt={`Preview ${label}`} className="h-full w-full object-cover" />
        ) : (
          <div className="grid h-full w-full place-items-center text-muted"><ImagePlus size={28} strokeWidth={1.4} /></div>
        )}
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <button type="button" className="btn-ghost btn-sm" onClick={() => inputRef.current?.click()}>
          <ImagePlus size={14} /> {src ? 'Ganti gambar' : 'Pilih gambar'}
        </button>
        {src && (
          <button type="button" className="btn-ghost btn-sm text-red-400" onClick={clear}><Trash2 size={14} /> Hapus</button>
        )}
        {value.file && <span className="text-xs text-accent">Belum disimpan</span>}
      </div>
      <input ref={inputRef} type="file" accept={ACCEPTED_TYPES.join(',')} className="sr-only" onChange={pick} tabIndex={-1} />
      <p className="mt-1 text-xs text-muted">JPG, JPEG, PNG, atau WEBP. Maksimal {MAX_MB} MB.</p>
      {error && <p role="alert" className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
}
