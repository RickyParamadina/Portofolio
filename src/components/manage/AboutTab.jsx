import { useState } from 'react';
import Field from '../Field';
import ImagePicker from '../ImagePicker';
import { useStore } from '../../context/StoreContext';
import { commitImage } from '../../utils/image';

export default function AboutTab() {
  const { data, patch, toast } = useStore();
  const [text, setText] = useState(data.about.text);
  const [photo, setPhoto] = useState({ id: data.about.photoId, file: null, removed: false });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const photoId = await commitImage(photo);
      patch('about', { text, photoId });
      setPhoto({ id: photoId, file: null, removed: false });
      setError('');
      toast('About disimpan.', 'success');
    } catch (err) {
      setError(`Gagal menyimpan: ${err?.message || 'penyimpanan browser tidak tersedia'}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={save} className="space-y-4">
      <Field label="Cerita tentang saya" hint="Pisahkan paragraf dengan satu baris kosong."><textarea className="input min-h-[260px]" value={text} onChange={(e) => setText(e.target.value)} maxLength={3000} /></Field>
      <ImagePicker label="Foto tambahan (section About)" value={photo} onChange={setPhoto} aspect="aspect-[4/5]" />
      {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
      <button type="submit" className="btn-primary w-full" disabled={saving}>{saving ? 'Menyimpan...' : 'Simpan About'}</button>
    </form>
  );
}
