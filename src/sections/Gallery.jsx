import { useEffect, useRef, useState } from 'react';
import { Camera, ImagePlus, Pencil, Trash2, X } from 'lucide-react';
import Section, { Reveal } from '../components/Section';
import Modal from '../components/Modal';
import Field from '../components/Field';
import ConfirmDialog from '../components/ConfirmDialog';
import Img from '../components/Img';
import Lightbox from '../components/Lightbox';
import { AddButton, IconAction } from '../components/EditControls';
import { useStore } from '../context/StoreContext';
import { GALLERY_TAGS } from '../data/initialData';
import { ACCEPTED_TYPES, MAX_MB, processImage, validateImage } from '../utils/image';
import { putBlob } from '../storage/idb';
import { uid } from '../utils/id';

function UploadBody({ onClose }) {
  const { upsert, toast } = useStore();
  const [items, setItems] = useState([]);
  const [errors, setErrors] = useState([]);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef(null);
  const itemsRef = useRef([]);
  itemsRef.current = items;
  useEffect(() => () => itemsRef.current.forEach((i) => URL.revokeObjectURL(i.preview)), []);

  const add = (e) => {
    const files = [...(e.target.files || [])];
    e.target.value = '';
    const errs = [];
    const ok = [];
    files.forEach((file) => {
      const err = validateImage(file);
      if (err) errs.push(err);
      else ok.push({ key: uid(), file, preview: URL.createObjectURL(file), caption: '', tag: 'Other' });
    });
    setErrors(errs);
    setItems((prev) => {
      const room = Math.max(0, 20 - prev.length);
      ok.slice(room).forEach((i) => URL.revokeObjectURL(i.preview));
      return [...prev, ...ok.slice(0, room)];
    });
  };
  const update = (key, patch) => setItems((p) => p.map((i) => (i.key === key ? { ...i, ...patch } : i)));
  const removeItem = (key) => setItems((p) => { const t = p.find((i) => i.key === key); if (t) URL.revokeObjectURL(t.preview); return p.filter((i) => i.key !== key); });

  const save = async () => {
    setBusy(true);
    let saved = 0;
    try {
      for (const it of items) {
        const blob = await processImage(it.file);
        const imageId = uid();
        await putBlob(imageId, blob);
        upsert('gallery', { id: uid(), imageId, caption: it.caption.trim(), tag: it.tag });
        saved += 1;
      }
      toast(`${saved} foto ditambahkan.`, 'success');
      onClose();
    } catch (err) {
      toast(`Gagal menyimpan (${saved} foto tersimpan): ${err?.message || 'penyimpanan browser penuh'}`, 'error');
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <button type="button" onClick={() => inputRef.current?.click()}
        className="grid w-full place-items-center rounded-2xl border border-dashed border-line/25 bg-raised/60 px-4 py-8 text-center transition hover:border-accent">
        <ImagePlus size={26} className="text-accent" strokeWidth={1.5} />
        <span className="mt-2 text-sm font-medium">Pilih satu atau beberapa foto</span>
        <span className="mt-1 text-xs text-muted">JPG, JPEG, PNG, WEBP. Maks {MAX_MB} MB per foto, 20 foto per unggahan.</span>
      </button>
      <input ref={inputRef} type="file" multiple accept={ACCEPTED_TYPES.join(',')} className="sr-only" tabIndex={-1} onChange={add} />
      {errors.length > 0 && <ul role="alert" className="space-y-1 text-xs text-red-400">{errors.map((e) => <li key={e}>{e}</li>)}</ul>}
      {items.length > 0 && (
        <ul className="space-y-3">
          {items.map((it) => (
            <li key={it.key} className="flex gap-3 rounded-xl border border-line/10 p-3">
              <img src={it.preview} alt="Preview" className="h-20 w-20 shrink-0 rounded-lg object-cover" />
              <div className="grid min-w-0 flex-1 gap-2 sm:grid-cols-[1fr_140px]">
                <input className="input" placeholder="Caption" aria-label="Caption" value={it.caption} maxLength={120} onChange={(e) => update(it.key, { caption: e.target.value })} />
                <select className="input" aria-label="Kategori foto" value={it.tag} onChange={(e) => update(it.key, { tag: e.target.value })}>{GALLERY_TAGS.map((t) => <option key={t}>{t}</option>)}</select>
              </div>
              <button type="button" aria-label="Remove photo from upload" onClick={() => removeItem(it.key)} className="self-start text-muted hover:text-red-400"><X size={18} /></button>
            </li>
          ))}
        </ul>
      )}
      <div className="flex justify-end gap-2 pt-2">
        <button type="button" className="btn-ghost btn-sm" onClick={onClose}>Batal</button>
        <button type="button" className="btn-primary btn-sm" disabled={!items.length || busy} onClick={save}>{busy ? 'Menyimpan...' : `Simpan ${items.length || ''} foto`}</button>
      </div>
    </div>
  );
}

function CaptionForm({ item, onClose }) {
  const { upsert } = useStore();
  const [caption, setCaption] = useState(item.caption || '');
  const [tag, setTag] = useState(item.tag || 'Other');
  return (
    <form onSubmit={(e) => { e.preventDefault(); upsert('gallery', { ...item, caption: caption.trim(), tag }); onClose(); }} className="space-y-4">
      <Field label="Caption"><input className="input" value={caption} onChange={(e) => setCaption(e.target.value)} maxLength={120} autoFocus /></Field>
      <Field label="Kategori"><select className="input" value={tag} onChange={(e) => setTag(e.target.value)}>{GALLERY_TAGS.map((t) => <option key={t}>{t}</option>)}</select></Field>
      <div className="flex justify-end gap-2 pt-2">
        <button type="button" className="btn-ghost btn-sm" onClick={onClose}>Batal</button>
        <button type="submit" className="btn-primary btn-sm">Simpan</button>
      </div>
    </form>
  );
}

export default function Gallery() {
  const { data, editMode, remove } = useStore();
  const [upload, setUpload] = useState(false);
  const [editing, setEditing] = useState(null);
  const [del, setDel] = useState(null);
  const [view, setView] = useState(null);
  const items = data.gallery;

  return (
    <Section id="gallery" title="Gallery" description="Moments from campus, projects, and work."
      action={<AddButton onClick={() => setUpload(true)}>Upload photos</AddButton>}>
      {items.length === 0 ? (
        <Reveal>
          <div className="card grid place-items-center px-6 py-16 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-accent/10 text-accent"><Camera size={26} strokeWidth={1.4} /></span>
            <p className="mt-4 font-display text-lg font-semibold">No photos yet</p>
            <p className="mt-1 max-w-md text-sm text-muted">Photos from classes, projects, and experiences will appear here.{editMode ? ' Use "Upload photos" to add some.' : ''}</p>
          </div>
        </Reveal>
      ) : (
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {items.map((g, i) => (
            <figure key={g.id} className="group relative mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-line/10 bg-raised">
              <button type="button" onClick={() => setView(i)} aria-label={`Open photo${g.caption ? `: ${g.caption}` : ''}`} className="block w-full">
                <Img id={g.imageId} alt={g.caption || 'Gallery photo'} className="h-auto w-full transition duration-500 group-hover:scale-[1.03]"
                  fallback={<div className="grid aspect-square w-full place-items-center text-muted"><Camera size={26} strokeWidth={1.3} /></div>} />
              </button>
              {(g.caption || g.tag) && (
                <figcaption className="flex items-center justify-between gap-2 px-4 py-3 text-sm">
                  <span className="min-w-0 truncate text-ink/85">{g.caption || ' '}</span>
                  <span className="chip shrink-0">{g.tag}</span>
                </figcaption>
              )}
              {editMode && (
                <div className="absolute right-3 top-3 flex gap-1.5">
                  <IconAction label="Edit caption" onClick={() => setEditing(g)}><Pencil size={14} /></IconAction>
                  <IconAction label="Delete photo" danger onClick={() => setDel(g)}><Trash2 size={14} /></IconAction>
                </div>
              )}
            </figure>
          ))}
        </div>
      )}
      <Modal open={upload} onClose={() => setUpload(false)} title="Upload foto" size="max-w-2xl"><UploadBody onClose={() => setUpload(false)} /></Modal>
      <Modal open={!!editing} onClose={() => setEditing(null)} title="Edit foto" size="max-w-md">{editing && <CaptionForm item={editing} onClose={() => setEditing(null)} />}</Modal>
      <ConfirmDialog open={!!del} title="Hapus foto" message="Foto ini akan dihapus dari galeri dan penyimpanan browser."
        onCancel={() => setDel(null)} onConfirm={() => { remove('gallery', del.id, 'imageId'); setDel(null); }} />
      <Lightbox items={items} index={view} onClose={() => setView(null)} onChange={setView} />
    </Section>
  );
}
