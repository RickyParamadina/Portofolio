import { useState } from 'react';
import { Award, Pencil, Trash2 } from 'lucide-react';
import Section, { Reveal } from '../components/Section';
import Modal from '../components/Modal';
import Field from '../components/Field';
import ConfirmDialog from '../components/ConfirmDialog';
import ImagePicker from '../components/ImagePicker';
import Img from '../components/Img';
import Lightbox from '../components/Lightbox';
import { AddButton, IconAction } from '../components/EditControls';
import { useStore } from '../context/StoreContext';
import { CERT_TYPES } from '../data/initialData';
import { commitImage } from '../utils/image';
import { formatMonth } from '../utils/format';
import { uid } from '../utils/id';

function CertForm({ cert, onClose }) {
  const { upsert, toast } = useStore();
  const [f, setF] = useState({ title: cert.title || '', type: cert.type || CERT_TYPES[0], issuer: cert.issuer || '', date: cert.date || '' });
  const [img, setImg] = useState({ id: cert.imageId || null, file: null, removed: false });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const submit = async (e) => {
    e.preventDefault();
    if (!f.title.trim()) return setError('Judul wajib diisi.');
    setSaving(true);
    try {
      const imageId = await commitImage(img);
      upsert('certs', { id: cert.id || uid(), ...f, title: f.title.trim(), issuer: f.issuer.trim(), imageId });
      toast('Tersimpan.', 'success');
      onClose();
    } catch (err) {
      toast(`Gagal menyimpan gambar: ${err?.message || 'penyimpanan browser penuh'}`, 'error');
      setSaving(false);
    }
  };
  return (
    <form onSubmit={submit} className="space-y-4">
      <Field label="Judul" error={error}><input className="input" value={f.title} onChange={set('title')} autoFocus maxLength={100} /></Field>
      <Field label="Jenis"><select className="input" value={f.type} onChange={set('type')}>{CERT_TYPES.map((t) => <option key={t}>{t}</option>)}</select></Field>
      <Field label="Penyelenggara"><input className="input" value={f.issuer} onChange={set('issuer')} maxLength={100} /></Field>
      <Field label="Tanggal"><input type="month" className="input" value={f.date} onChange={set('date')} /></Field>
      <ImagePicker label="Gambar sertifikat" value={img} onChange={setImg} aspect="aspect-[4/3]" />
      <div className="flex justify-end gap-2 pt-2">
        <button type="button" className="btn-ghost btn-sm" onClick={onClose}>Batal</button>
        <button type="submit" className="btn-primary btn-sm" disabled={saving}>{saving ? 'Menyimpan...' : 'Simpan'}</button>
      </div>
    </form>
  );
}

export default function Certifications() {
  const { data, editMode, remove } = useStore();
  const [form, setForm] = useState(null);
  const [del, setDel] = useState(null);
  const [view, setView] = useState(null);

  return (
    <Section id="certifications" title="Certifications & achievements"
      description="Training, competency certificates, seminars, workshops, and achievements."
      action={<AddButton onClick={() => setForm({})}>Add item</AddButton>}>
      {data.certs.length === 0 ? (
        <Reveal>
          <div className="card grid place-items-center px-6 py-16 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-accent/10 text-accent"><Award size={26} strokeWidth={1.4} /></span>
            <p className="mt-4 font-display text-lg font-semibold">Nothing to show yet</p>
            <p className="mt-1 max-w-md text-sm text-muted">Certificates and achievements will appear here as I earn them.{editMode ? ' Use "Add item" to add your first one.' : ''}</p>
          </div>
        </Reveal>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.certs.map((c, i) => (
            <Reveal key={c.id} delay={(i % 3) * 0.05}>
              <article className="card overflow-hidden">
                <div className="relative aspect-[4/3] bg-raised">
                  <Img id={c.imageId} alt={`${c.title} certificate`} className="h-full w-full cursor-zoom-in object-cover"
                    onClick={() => setView({ imageId: c.imageId, caption: c.title })}
                    fallback={<div className="grid h-full w-full place-items-center text-muted"><Award size={30} strokeWidth={1.3} /></div>} />
                  {editMode && (
                    <div className="absolute right-3 top-3 flex gap-1.5">
                      <IconAction label={`Edit ${c.title}`} onClick={() => setForm(c)}><Pencil size={14} /></IconAction>
                      <IconAction label={`Delete ${c.title}`} danger onClick={() => setDel(c)}><Trash2 size={14} /></IconAction>
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <span className="chip">{c.type}</span>
                  <h3 className="mt-3 font-display text-base font-semibold">{c.title}</h3>
                  <p className="mt-1 text-sm text-muted">{[c.issuer, formatMonth(c.date)].filter(Boolean).join(' · ')}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      )}
      <Modal open={!!form} onClose={() => setForm(null)} title={form?.id ? 'Edit item' : 'Tambah sertifikat / prestasi'} size="max-w-lg">
        <CertForm cert={form || {}} onClose={() => setForm(null)} />
      </Modal>
      <ConfirmDialog open={!!del} title="Hapus item" message={`Hapus "${del?.title ?? ''}"? Gambarnya ikut terhapus.`}
        onCancel={() => setDel(null)} onConfirm={() => { remove('certs', del.id, 'imageId'); setDel(null); }} />
      <Lightbox items={view && view.imageId ? [view] : []} index={view && view.imageId ? 0 : null} onClose={() => setView(null)} onChange={() => {}} />
    </Section>
  );
}
