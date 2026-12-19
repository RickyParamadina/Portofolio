import { useEffect, useRef, useState } from 'react';
import { Download, RotateCcw, Upload } from 'lucide-react';
import ConfirmDialog from '../ConfirmDialog';
import { useStore } from '../../context/StoreContext';
import { exportPortfolio, importPortfolio } from '../../utils/backup';

export default function DataTab() {
  const { data, replaceAll, resetAll, toast } = useStore();
  const fileRef = useRef(null);
  const [busy, setBusy] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const [usage, setUsage] = useState(null);

  useEffect(() => {
    navigator.storage?.estimate?.().then((e) => setUsage(e)).catch(() => {});
  }, [data]);

  const doExport = async () => {
    setBusy('export');
    try { await exportPortfolio(data); toast('Backup JSON diunduh.', 'success'); }
    catch (err) { toast(`Ekspor gagal: ${err?.message || 'tidak diketahui'}`, 'error'); }
    finally { setBusy(''); }
  };
  const doImport = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusy('import');
    try { replaceAll(await importPortfolio(file)); toast('Data berhasil diimpor.', 'success'); }
    catch (err) { toast(err?.message || 'Impor gagal.', 'error'); }
    finally { setBusy(''); }
  };
  const doReset = async () => { setConfirmReset(false); await resetAll(); toast('Data dikembalikan ke awal.', 'success'); };
  const mb = (n) => (n / 1048576).toFixed(1);

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm leading-relaxed text-ink/90">
        <p className="font-medium">Data tersimpan di browser ini saja</p>
        <p className="mt-1 text-muted">Website ini tidak punya server. Perubahan dan foto disimpan di browser perangkat ini (localStorage dan IndexedDB) dan tidak otomatis tersinkron ke browser atau perangkat lain. Menghapus data browser akan menghapusnya. Ekspor backup secara berkala.</p>
      </div>
      <div className="space-y-2">
        <button type="button" className="btn-ghost w-full justify-start" onClick={doExport} disabled={!!busy}><Download size={16} /> {busy === 'export' ? 'Menyiapkan...' : 'Export data ke JSON'}</button>
        <button type="button" className="btn-ghost w-full justify-start" onClick={() => fileRef.current?.click()} disabled={!!busy}><Upload size={16} /> {busy === 'import' ? 'Mengimpor...' : 'Import data dari JSON'}</button>
        <input ref={fileRef} type="file" accept="application/json,.json" className="sr-only" tabIndex={-1} onChange={doImport} />
        <button type="button" className="btn-ghost w-full justify-start text-red-400" onClick={() => setConfirmReset(true)} disabled={!!busy}><RotateCcw size={16} /> Reset ke data awal</button>
      </div>
      {usage?.usage != null && usage?.quota != null && <p className="text-xs text-muted">Penyimpanan browser terpakai: {mb(usage.usage)} MB dari sekitar {mb(usage.quota)} MB tersedia.</p>}
      <ConfirmDialog open={confirmReset} title="Reset semua data?" confirmLabel="Ya, reset"
        message="Semua perubahan, foto, sertifikat, galeri, dan CV di browser ini akan dihapus dan kembali ke data awal. Ekspor backup dulu jika perlu. Tindakan ini tidak dapat dibatalkan."
        onCancel={() => setConfirmReset(false)} onConfirm={doReset} />
    </div>
  );
}
