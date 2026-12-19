import { useState } from 'react';
import { Code2, Layout, Sparkles, Trash2, Wrench } from 'lucide-react';
import Section, { Reveal } from '../components/Section';
import Modal from '../components/Modal';
import Field from '../components/Field';
import ConfirmDialog from '../components/ConfirmDialog';
import { AddButton, IconAction } from '../components/EditControls';
import { useStore } from '../context/StoreContext';
import { LEVELS, SKILL_GROUPS } from '../data/initialData';
import { uid } from '../utils/id';

const ICONS = { programming: Code2, frontend: Layout, tools: Wrench, interests: Sparkles };

function Level({ level }) {
  return (
    <span role="img" aria-label={`Level: ${LEVELS[level - 1]}`} className="flex gap-1">
      {[1, 2, 3, 4, 5].map((n) => <span key={n} className={`h-1.5 w-4 rounded-full ${n <= level ? 'bg-accent' : 'bg-line/15'}`} />)}
    </span>
  );
}

function SkillForm({ skill, onClose }) {
  const { upsert } = useStore();
  const [f, setF] = useState({ name: skill.name || '', group: skill.group, level: skill.level || 1 });
  const [error, setError] = useState('');
  const submit = (e) => {
    e.preventDefault();
    if (!f.name.trim()) return setError('Nama skill wajib diisi.');
    upsert('skills', { id: skill.id || uid(), name: f.name.trim(), group: f.group, level: f.group === 'interests' ? 0 : Number(f.level) });
    onClose();
  };
  return (
    <form onSubmit={submit} className="space-y-4">
      <Field label="Nama skill" error={error}>
        <input className="input" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoFocus maxLength={40} />
      </Field>
      <Field label="Kelompok">
        <select className="input" value={f.group} onChange={(e) => setF({ ...f, group: e.target.value })}>
          {SKILL_GROUPS.map((g) => <option key={g.id} value={g.id}>{g.label}</option>)}
        </select>
      </Field>
      {f.group !== 'interests' && (
        <Field label={`Level penguasaan: ${LEVELS[f.level - 1]}`}>
          <input type="range" min="1" max="5" step="1" value={f.level} onChange={(e) => setF({ ...f, level: Number(e.target.value) })} className="w-full accent-[rgb(var(--accent))]" />
        </Field>
      )}
      <div className="flex justify-end gap-2 pt-2">
        <button type="button" className="btn-ghost btn-sm" onClick={onClose}>Batal</button>
        <button type="submit" className="btn-primary btn-sm">Simpan</button>
      </div>
    </form>
  );
}

export default function Skills() {
  const { data, editMode, remove } = useStore();
  const [editing, setEditing] = useState(null);
  const [del, setDel] = useState(null);

  return (
    <Section id="skills" title="Skills & technologies"
      description="What I'm learning and working with. Levels show where I am in the learning process, and I update them as I grow.">
      <div className="grid gap-5 md:grid-cols-2">
        {SKILL_GROUPS.map((g, gi) => {
          const items = data.skills.filter((s) => s.group === g.id);
          const Icon = ICONS[g.id];
          return (
            <Reveal key={g.id} delay={gi * 0.05}>
              <div className="card h-full p-6">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent"><Icon size={19} /></span>
                    <h3 className="font-display text-lg font-semibold">{g.label}</h3>
                  </div>
                  <AddButton onClick={() => setEditing({ group: g.id })}>Add</AddButton>
                </div>
                {items.length === 0 ? (
                  <p className="mt-5 text-sm text-muted">Nothing here yet.</p>
                ) : g.id === 'interests' ? (
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {items.map((s) => (
                      <li key={s.id} className="chip gap-1.5 text-sm">
                        {editMode ? <button type="button" onClick={() => setEditing(s)} className="hover:text-ink">{s.name}</button> : s.name}
                        {editMode && <button type="button" aria-label={`Delete ${s.name}`} onClick={() => setDel(s)} className="text-red-400"><Trash2 size={12} /></button>}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ul className="mt-5 space-y-3">
                    {items.map((s) => (
                      <li key={s.id} className="flex items-center justify-between gap-3 text-sm">
                        <span className="font-medium">{s.name}</span>
                        <span className="flex items-center gap-3">
                          <span className="hidden text-xs text-muted sm:inline">{LEVELS[s.level - 1]}</span>
                          <Level level={s.level} />
                          {editMode && (
                            <span className="flex gap-1">
                              <button type="button" className="text-xs text-accent" onClick={() => setEditing(s)}>Edit</button>
                              <IconAction label={`Delete ${s.name}`} danger onClick={() => setDel(s)}><Trash2 size={13} /></IconAction>
                            </span>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Reveal>
          );
        })}
      </div>

      <Modal open={!!editing} onClose={() => setEditing(null)} title={editing?.id ? 'Edit skill' : 'Tambah skill'} size="max-w-md">
        <SkillForm skill={editing || {}} onClose={() => setEditing(null)} />
      </Modal>
      <ConfirmDialog open={!!del} title="Hapus skill" message={`Hapus "${del?.name ?? ''}" dari daftar skill?`}
        onCancel={() => setDel(null)} onConfirm={() => { remove('skills', del.id); setDel(null); }} />
    </Section>
  );
}
