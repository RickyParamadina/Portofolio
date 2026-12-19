import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, ExternalLink, Eye, FolderGit2, Github, Pencil, Trash2 } from 'lucide-react';
import Section from '../components/Section';
import Modal from '../components/Modal';
import Field from '../components/Field';
import ConfirmDialog from '../components/ConfirmDialog';
import ImagePicker from '../components/ImagePicker';
import Img from '../components/Img';
import { AddButton, IconAction } from '../components/EditControls';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, STATUSES } from '../data/initialData';
import { commitImage } from '../utils/image';
import { formatMonth } from '../utils/format';
import { isValidUrl, normalizeUrl } from '../utils/links';
import { uid } from '../utils/id';

const GRADS = [
  'from-blue-600/40 to-violet-600/40', 'from-violet-600/40 to-fuchsia-500/30', 'from-cyan-500/30 to-blue-600/40',
  'from-emerald-500/30 to-cyan-600/30', 'from-amber-500/30 to-rose-500/30',
];
const gradFor = (cat) => GRADS[Math.max(0, CATEGORIES.indexOf(cat)) % GRADS.length];
const STATUS_STYLE = {
  Completed: 'border-emerald-400/30 text-emerald-400',
  'In Progress': 'border-accent/40 text-accent',
  Planning: 'border-line/20 text-muted',
};

function Cover({ project, className = '' }) {
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${gradFor(project.category)} ${className}`}>
      <Img id={project.coverId} alt={`${project.title} cover`} className="absolute inset-0 h-full w-full object-cover"
        fallback={<div className="absolute inset-0 grid place-items-center text-ink/50"><FolderGit2 size={38} strokeWidth={1.2} /></div>} />
    </div>
  );
}

function LinkButton({ href, Icon, children, label }) {
  if (href) {
    return <a href={href} target="_blank" rel="noopener noreferrer" className="btn-ghost btn-sm"><Icon size={14} /> {children}</a>;
  }
  return <button type="button" disabled title={`${label} has not been added yet`} className="btn-ghost btn-sm"><Icon size={14} /> {children}</button>;
}

function Badges({ project }) {
  return (
    <>
      {project.sample && <span className="rounded-full bg-amber-400/90 px-2 py-0.5 text-[11px] font-semibold text-black">SAMPLE</span>}
      <span className={`rounded-full border bg-bg/70 px-2 py-0.5 text-[11px] backdrop-blur ${STATUS_STYLE[project.status] || STATUS_STYLE.Planning}`}>{project.status}</span>
    </>
  );
}

function ProjectForm({ project, onClose }) {
  const { upsert, toast } = useStore();
  const isNew = !project.id;
  const [f, setF] = useState({
    title: project.title || '', category: project.category || CATEGORIES[0], description: project.description || '',
    tech: (project.tech || []).join(', '), date: project.date || '', status: project.status || 'In Progress',
    demoUrl: project.demoUrl || '', githubUrl: project.githubUrl || '', sample: !!project.sample,
  });
  const [cover, setCover] = useState({ id: project.coverId || null, file: null, removed: false });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const errs = {};
    const demo = normalizeUrl(f.demoUrl);
    const gh = normalizeUrl(f.githubUrl);
    if (!f.title.trim()) errs.title = 'Nama project wajib diisi.';
    if (demo && !isValidUrl(demo)) errs.demoUrl = 'URL tidak valid.';
    if (gh && !isValidUrl(gh)) errs.githubUrl = 'URL tidak valid.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSaving(true);
    try {
      const coverId = await commitImage(cover);
      upsert('projects', {
        id: project.id || uid(), title: f.title.trim(), category: f.category, description: f.description.trim(),
        tech: f.tech.split(',').map((t) => t.trim()).filter(Boolean), date: f.date, status: f.status,
        demoUrl: demo, githubUrl: gh, coverId, sample: f.sample,
      });
      toast(isNew ? 'Project ditambahkan.' : 'Project diperbarui.', 'success');
      onClose();
    } catch (err) {
      toast(`Gagal menyimpan gambar: ${err?.message || 'penyimpanan browser penuh'}`, 'error');
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <Field label="Nama project" error={errors.title}><input className="input" value={f.title} onChange={set('title')} maxLength={80} autoFocus /></Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Kategori"><select className="input" value={f.category} onChange={set('category')}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></Field>
        <Field label="Status"><select className="input" value={f.status} onChange={set('status')}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select></Field>
      </div>
      <Field label="Deskripsi"><textarea className="input min-h-[110px]" value={f.description} onChange={set('description')} maxLength={1200} /></Field>
      <Field label="Teknologi yang digunakan" hint="Pisahkan dengan koma, mis. React, Tailwind CSS"><input className="input" value={f.tech} onChange={set('tech')} /></Field>
      <Field label="Tanggal pengerjaan"><input type="month" className="input" value={f.date} onChange={set('date')} /></Field>
      <Field label="URL Live Demo" error={errors.demoUrl}><input className="input" value={f.demoUrl} onChange={set('demoUrl')} placeholder="https://..." inputMode="url" /></Field>
      <Field label="URL GitHub / Source Code" error={errors.githubUrl}><input className="input" value={f.githubUrl} onChange={set('githubUrl')} placeholder="https://github.com/..." inputMode="url" /></Field>
      <ImagePicker label="Cover image" value={cover} onChange={setCover} />
      <label className="flex items-center gap-2 text-sm text-muted">
        <input type="checkbox" checked={f.sample} onChange={set('sample')} className="h-4 w-4 accent-[rgb(var(--accent))]" />
        Tandai sebagai DEMO / SAMPLE (bukan project asli)
      </label>
      <div className="flex justify-end gap-2 pt-2">
        <button type="button" className="btn-ghost btn-sm" onClick={onClose}>Batal</button>
        <button type="submit" className="btn-primary btn-sm" disabled={saving}>{saving ? 'Menyimpan...' : 'Simpan project'}</button>
      </div>
    </form>
  );
}

function ProjectDetail({ project }) {
  return (
    <div>
      <Cover project={project} className="aspect-video rounded-2xl" />
      <div className="mt-5 flex flex-wrap items-center gap-2"><Badges project={project} /><span className="chip">{project.category}</span></div>
      {project.date && <p className="mt-3 flex items-center gap-1.5 text-sm text-muted"><Calendar size={14} /> {formatMonth(project.date)}</p>}
      <p className="mt-4 whitespace-pre-line leading-relaxed text-ink/85">{project.description || 'No description yet.'}</p>
      {project.tech.length > 0 && <ul className="mt-5 flex flex-wrap gap-2">{project.tech.map((t) => <li key={t} className="chip">{t}</li>)}</ul>}
      <div className="mt-6 flex flex-wrap gap-2">
        <LinkButton href={project.demoUrl} Icon={ExternalLink} label="Live demo">Live Demo</LinkButton>
        <LinkButton href={project.githubUrl} Icon={Github} label="Source code">Source Code</LinkButton>
      </div>
    </div>
  );
}

export default function Projects() {
  const { data, editMode, remove } = useStore();
  const [filter, setFilter] = useState('All');
  const [form, setForm] = useState(null);
  const [detail, setDetail] = useState(null);
  const [del, setDel] = useState(null);

  const list = data.projects;
  const shown = filter === 'All' ? list : list.filter((p) => p.category === filter);
  const count = (c) => (c === 'All' ? list.length : list.filter((p) => p.category === c).length);
  const liveDetail = detail ? list.find((p) => p.id === detail) : null;

  return (
    <Section id="projects" title="Projects" description="Things I've built and am building. Entries marked SAMPLE are placeholders, not finished work."
      action={<AddButton onClick={() => setForm({})}>Add project</AddButton>}>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
        {['All', ...CATEGORIES].map((c) => (
          <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)}
            className={`min-h-[40px] rounded-full border px-4 text-sm transition ${filter === c ? 'border-accent bg-accent/15 text-ink' : 'border-line/15 text-muted hover:border-line/30 hover:text-ink'}`}>
            {c} <span className="ml-1 text-xs opacity-60">{count(c)}</span>
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <div className="card grid place-items-center px-6 py-16 text-center">
          <FolderGit2 size={32} className="text-muted" strokeWidth={1.3} />
          <p className="mt-4 font-display text-lg font-semibold">No projects in this category yet</p>
          <p className="mt-1 max-w-sm text-sm text-muted">{editMode ? 'Use "Add project" to create one.' : 'Check back soon, or browse another category.'}</p>
        </div>
      ) : (
        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((p) => (
              <motion.article key={p.id} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}
                whileHover={{ y: -4 }} transition={{ duration: 0.25 }} className="card group flex flex-col overflow-hidden transition-colors hover:border-accent/40">
                <div className="relative">
                  <Cover project={p} className="aspect-[16/10]" />
                  <div className="absolute left-3 top-3 flex gap-1.5"><Badges project={p} /></div>
                  {editMode && (
                    <div className="absolute right-3 top-3 flex gap-1.5">
                      <IconAction label={`Edit ${p.title}`} onClick={() => setForm(p)}><Pencil size={14} /></IconAction>
                      <IconAction label={`Delete ${p.title}`} danger onClick={() => setDel(p)}><Trash2 size={14} /></IconAction>
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs text-muted">{p.category}{p.date ? ` · ${formatMonth(p.date)}` : ''}</p>
                  <h3 className="mt-1 font-display text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{p.description}</p>
                  {p.tech.length > 0 && <ul className="mt-4 flex flex-wrap gap-1.5">{p.tech.map((t) => <li key={t} className="chip">{t}</li>)}</ul>}
                  <div className="mt-auto flex flex-wrap gap-2 pt-5">
                    <LinkButton href={p.demoUrl} Icon={ExternalLink} label="Live demo">Live Demo</LinkButton>
                    <LinkButton href={p.githubUrl} Icon={Github} label="Source code">Code</LinkButton>
                    <button type="button" className="btn-primary btn-sm" onClick={() => setDetail(p.id)}><Eye size={14} /> Details</button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      <Modal open={!!form} onClose={() => setForm(null)} title={form?.id ? 'Edit project' : 'Tambah project'} size="max-w-2xl">
        <ProjectForm project={form || {}} onClose={() => setForm(null)} />
      </Modal>
      <Modal open={!!liveDetail} onClose={() => setDetail(null)} title={liveDetail?.title || ''} size="max-w-2xl">
        {liveDetail && <ProjectDetail project={liveDetail} />}
      </Modal>
      <ConfirmDialog open={!!del} title="Hapus project" message={`Hapus project "${del?.title ?? ''}"? Cover image-nya ikut terhapus.`}
        onCancel={() => setDel(null)} onConfirm={() => { remove('projects', del.id, 'coverId'); setDel(null); }} />
    </Section>
  );
}
