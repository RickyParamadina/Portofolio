import { useState } from 'react';
import { Briefcase, GraduationCap, Pencil, Trash2 } from 'lucide-react';
import Section, { Reveal } from '../components/Section';
import Modal from '../components/Modal';
import Field from '../components/Field';
import ConfirmDialog from '../components/ConfirmDialog';
import { AddButton, IconAction } from '../components/EditControls';
import { useStore } from '../context/StoreContext';
import { uid } from '../utils/id';

const COLS = [
  { type: 'education', title: 'Education', Icon: GraduationCap },
  { type: 'experience', title: 'Experience', Icon: Briefcase },
];

function EntryForm({ entry, onClose }) {
  const { upsert } = useStore();
  const [f, setF] = useState({ type: entry.type || 'education', title: entry.title || '', org: entry.org || '', period: entry.period || '', description: entry.description || '' });
  const [error, setError] = useState('');
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    if (!f.title.trim()) return setError('Judul wajib diisi.');
    upsert('experience', { id: entry.id || uid(), ...f, title: f.title.trim(), org: f.org.trim(), period: f.period.trim(), description: f.description.trim() });
    onClose();
  };
  return (
    <form onSubmit={submit} className="space-y-4">
      <Field label="Jenis"><select className="input" value={f.type} onChange={set('type')}><option value="education">Pendidikan</option><option value="experience">Pengalaman</option></select></Field>
      <Field label="Judul / posisi / jurusan" error={error}><input className="input" value={f.title} onChange={set('title')} autoFocus maxLength={100} /></Field>
      <Field label="Institusi / perusahaan"><input className="input" value={f.org} onChange={set('org')} maxLength={100} /></Field>
      <Field label="Periode" hint="Contoh: 2018, 2022 - Sekarang"><input className="input" value={f.period} onChange={set('period')} maxLength={40} /></Field>
      <Field label="Deskripsi"><textarea className="input min-h-[90px]" value={f.description} onChange={set('description')} maxLength={600} /></Field>
      <div className="flex justify-end gap-2 pt-2">
        <button type="button" className="btn-ghost btn-sm" onClick={onClose}>Batal</button>
        <button type="submit" className="btn-primary btn-sm">Simpan</button>
      </div>
    </form>
  );
}

export default function Experience() {
  const { data, editMode, remove } = useStore();
  const [form, setForm] = useState(null);
  const [del, setDel] = useState(null);

  return (
    <Section id="experience" title="Education & experience" description="The path so far, from vocational school to Informatics Engineering.">
      <div className="grid gap-12 lg:grid-cols-2">
        {COLS.map(({ type, title, Icon }, ci) => {
          const items = data.experience.filter((e) => e.type === type);
          return (
            <Reveal key={type} delay={ci * 0.08}>
              <div className="mb-6 flex items-center justify-between gap-3">
                <h3 className="flex items-center gap-3 font-display text-xl font-semibold">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent"><Icon size={19} /></span>{title}
                </h3>
                <AddButton onClick={() => setForm({ type })}>Add</AddButton>
              </div>
              {items.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-line/15 p-6 text-sm text-muted">Nothing here yet.</p>
              ) : (
                <ol className="ml-3 border-l border-line/15">
                  {items.map((e) => (
                    <li key={e.id} className="relative pb-9 pl-8 last:pb-0">
                      <span className="absolute -left-[6px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-bg" aria-hidden="true" />
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h4 className="font-display text-base font-semibold sm:text-lg">{e.title}</h4>
                          {e.org && <p className="text-sm text-accent">{e.org}</p>}
                        </div>
                        {e.period && <span className="chip">{e.period}</span>}
                      </div>
                      {e.description && <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted">{e.description}</p>}
                      {editMode && (
                        <div className="mt-3 flex gap-1.5">
                          <IconAction label={`Edit ${e.title}`} onClick={() => setForm(e)}><Pencil size={13} /></IconAction>
                          <IconAction label={`Delete ${e.title}`} danger onClick={() => setDel(e)}><Trash2 size={13} /></IconAction>
                        </div>
                      )}
                    </li>
                  ))}
                </ol>
              )}
            </Reveal>
          );
        })}
      </div>
      <Modal open={!!form} onClose={() => setForm(null)} title={form?.id ? 'Edit entri' : 'Tambah entri'} size="max-w-lg">
        <EntryForm entry={form || {}} onClose={() => setForm(null)} />
      </Modal>
      <ConfirmDialog open={!!del} title="Hapus entri" message={`Hapus "${del?.title ?? ''}" dari timeline?`}
        onCancel={() => setDel(null)} onConfirm={() => { remove('experience', del.id); setDel(null); }} />
    </Section>
  );
}
