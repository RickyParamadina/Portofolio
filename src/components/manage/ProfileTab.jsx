import { useRef, useState } from 'react';
import { FileText } from 'lucide-react';
import Field from '../Field';
import ImagePicker from '../ImagePicker';
import { useStore } from '../../context/StoreContext';
import { commitImage } from '../../utils/image';
import { initialsOf } from '../../utils/format';
import { deleteBlob, putBlob } from '../../storage/idb';

export default function ProfileTab() {
  const { data, patch, toast } = useStore();
  const p = data.profile;
  const cvInput = useRef(null);
  const [f, setF] = useState({ name: p.name, initials: p.initials, headline: p.headline, tagline: p.tagline, intro: p.intro });
  const [photo, setPhoto] = useState({ id: p.photoId, file: null, removed: false });
  const [cv, setCv] = useState({ file: null, remove: false });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  const pickCv = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (file.type !== 'application/pdf') return setError('CV harus berupa file PDF.');
    if (file.size > 5 * 1024 * 1024) return setError('Ukuran CV maksimal 5 MB.');
    setError('');
    setCv({ file, remove: false });
  };

  const save = async (e) => {
    e.preventDefault();
    if (!f.name.trim()) return setError('Nama tidak boleh kosong.');
    setSaving(true);
    try {
      const photoId = await commitImage(photo);
      let cvName = p.cvName;
      if (cv.file) { await putBlob('cv', cv.file); cvName = cv.file.name; }
      else if (cv.remove) { await deleteBlob('cv'); cvName = ''; }
      patch('profile', { ...f, name: f.name.trim(), initials: (f.initials.trim() || initialsOf(f.name)).toUpperCase().slice(0, 3), photoId, cvName });
      setPhoto({ id: photoId, file: null, removed: false });
      setCv({ file: null, remove: false });
      setError('');
      toast('Profil disimpan.', 'success');
    } catch (err) {
      setError(`Gagal menyimpan: ${err?.message || 'penyimpanan browser tidak tersedia'}`);
    } finally {
      setSaving(false);
    }
  };

  const cvLabel = cv.file ? `${cv.file.name} (belum disimpan)` : cv.remove ? 'CV akan dihapus saat disimpan' : p.cvName || 'Belum ada CV';

  return (
    <form onSubmit={save} className="space-y-4">
      <Field label="Nama lengkap"><input className="input" value={f.name} onChange={set('name')} maxLength={60} /></Field>
      <Field label="Inisial (logo navigasi)" hint="Maksimal 3 huruf. Kosongkan untuk otomatis."><input className="input" value={f.initials} onChange={set('initials')} maxLength={3} /></Field>
      <Field label="Headline"><input className="input" value={f.headline} onChange={set('headline')} maxLength={100} /></Field>
      <Field label="Personal branding"><input className="input" value={f.tagline} onChange={set('tagline')} maxLength={100} /></Field>
      <Field label="Deskripsi singkat (Hero)"><textarea className="input min-h-[100px]" value={f.intro} onChange={set('intro')} maxLength={400} /></Field>
      <ImagePicker label="Foto profil" value={photo} onChange={setPhoto} aspect="aspect-[4/5]" />
      <div>
        <span className="label">CV (PDF, maks 5 MB)</span>
        <p className="flex items-center gap-2 text-sm text-muted"><FileText size={16} /> {cvLabel}</p>
        <div className="mt-2 flex gap-2">
          <button type="button" className="btn-ghost btn-sm" onClick={() => cvInput.current?.click()}>{p.cvName || cv.file ? 'Ganti CV' : 'Unggah CV'}</button>
          {(p.cvName || cv.file) && !cv.remove && <button type="button" className="btn-ghost btn-sm text-red-400" onClick={() => setCv(cv.file ? { file: null, remove: false } : { file: null, remove: true })}>Hapus</button>}
        </div>
        <input ref={cvInput} type="file" accept="application/pdf" className="sr-only" tabIndex={-1} onChange={pickCv} />
      </div>
      {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
      <button type="submit" className="btn-primary w-full" disabled={saving}>{saving ? 'Menyimpan...' : 'Simpan profil'}</button>
    </form>
  );
}
