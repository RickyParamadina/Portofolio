import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { clearData, freshData, loadData, saveData } from '../storage/localData';
import { deleteBlob, getBlob } from '../storage/idb';
import { restorePortfolioBackup } from '../storage/seedBackup';

const Ctx = createContext(null);

export function useStore() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useStore harus dipakai di dalam StoreProvider');
  return c;
}

export function StoreProvider({ children }) {
  const [data, setData] = useState(loadData);
  const [editMode, setEditMode] = useState(false);
  const [manageTab, setManageTab] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [imgVersion, setImgVersion] = useState(0);

  const dataRef = useRef(data);
  dataRef.current = data;
  const editRef = useRef(editMode);
  editRef.current = editMode;

  const toast = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4200);
  }, []);

  const mounted = useRef(false);
  useEffect(() => {
    if (!mounted.current) { mounted.current = true; return; }
    if (!saveData(data)) toast('Penyimpanan browser penuh, perubahan teks tidak tersimpan. Ekspor JSON atau kurangi data.', 'error');
  }, [data, toast]);

  const patch = useCallback((key, partial) => setData((d) => ({ ...d, [key]: { ...d[key], ...partial } })), []);

  const upsert = useCallback((key, item) =>
    setData((d) => {
      const list = d[key];
      return { ...d, [key]: list.some((x) => x.id === item.id) ? list.map((x) => (x.id === item.id ? item : x)) : [...list, item] };
    }), []);

  const remove = useCallback((key, id, imageField) => {
    const item = dataRef.current[key].find((x) => x.id === id);
    if (item && imageField && item[imageField]) deleteBlob(item[imageField]).catch(() => {});
    setData((d) => ({ ...d, [key]: d[key].filter((x) => x.id !== id) }));
  }, []);

  const replaceAll = useCallback((next) => { setData(next); setImgVersion((v) => v + 1); }, []);

  const resetAll = useCallback(async () => {
    clearData();
    const restored = await restorePortfolioBackup(true);
    setData(restored || freshData());
    setImgVersion((v) => v + 1);
  }, []);

  const downloadCv = useCallback(async () => {
    const p = dataRef.current.profile;
    try {
      const blob = p.cvName ? await getBlob('cv') : null;
      if (!blob) {
        toast('CV belum diunggah. Aktifkan Edit Portfolio, lalu buka Manage Content > Profil untuk mengunggahnya.');
        if (editRef.current) setManageTab('profile');
        return;
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = p.cvName || 'CV.pdf';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      toast('CV tidak dapat dibuka dari penyimpanan browser.', 'error');
    }
  }, [toast]);

  const value = useMemo(
    () => ({ data, editMode, setEditMode, manageTab, setManageTab, toasts, toast, imgVersion, patch, upsert, remove, replaceAll, resetAll, downloadCv }),
    [data, editMode, manageTab, toasts, toast, imgVersion, patch, upsert, remove, replaceAll, resetAll, downloadCv]
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
