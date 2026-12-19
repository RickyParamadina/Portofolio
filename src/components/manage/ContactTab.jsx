import { useState } from 'react';
import Field from '../Field';
import { useStore } from '../../context/StoreContext';
import { CHANNELS, normalizeUrl, normalizeWa } from '../../utils/links';

export default function ContactTab() {
  const { data, patch, toast } = useStore();
  const [f, setF] = useState({ ...data.contacts });
  const [errors, setErrors] = useState({});

  const save = (e) => {
    e.preventDefault();
    const errs = {};
    const next = {};
    CHANNELS.forEach((c) => {
      const v = (f[c.key] || '').trim();
      if (!v) { next[c.key] = ''; return; }
      if (!c.valid(v)) { errs[c.key] = c.error; return; }
      next[c.key] = c.key === 'whatsapp' ? normalizeWa(v) : c.key === 'email' ? v : normalizeUrl(v);
    });
    setErrors(errs);
    if (Object.keys(errs).length) return;
    patch('contacts', next);
    setF(next);
    toast('Kontak disimpan.', 'success');
  };

  return (
    <form onSubmit={save} className="space-y-4">
      <p className="text-sm text-muted">Kosongkan kolom yang tidak ingin ditampilkan. Kontak yang kosong tidak muncul sebagai ikon sosial.</p>
      {CHANNELS.map((c) => (
        <Field key={c.key} label={c.label} error={errors[c.key]}>
          <input className="input" value={f[c.key] || ''} placeholder={c.placeholder} onChange={(e) => setF({ ...f, [c.key]: e.target.value })}
            inputMode={c.key === 'whatsapp' ? 'tel' : c.key === 'email' ? 'email' : 'url'} />
        </Field>
      ))}
      <button type="submit" className="btn-primary w-full">Simpan kontak</button>
    </form>
  );
}
