import { clearBlobs, putBlob } from './idb';
import { mergeData, saveData } from './localData';

const MARKER = 'portfolio:backup:2026-12-19';

export async function restorePortfolioBackup(force = false) {
  if (!force) {
    try {
      if (localStorage.getItem(MARKER) === 'done') return null;
    } catch {
      return null;
    }
  }

  try {
    const url = new URL('portfolio-backup.json', document.baseURI).href;
    const response = await fetch(url, { cache: 'no-store' });
    if (!response.ok) throw new Error(`Backup tidak dapat dibaca (${response.status}).`);

    const payload = await response.json();
    if (payload.app !== 'portfolio-react' || typeof payload.data !== 'object') {
      throw new Error('Format backup tidak dikenali.');
    }

    await clearBlobs();
    for (const [id, dataUrl] of Object.entries(payload.images || {})) {
      if (typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image/')) continue;
      const blob = await (await fetch(dataUrl)).blob();
      await putBlob(id, blob);
    }

    const merged = mergeData(payload.data);
    if (payload.cv && typeof payload.cv === 'string' && payload.cv.startsWith('data:application/pdf') && merged.profile.cvName) {
      const cvBlob = await (await fetch(payload.cv)).blob();
      await putBlob('cv', cvBlob);
    } else {
      merged.profile.cvName = '';
    }

    saveData(merged);
    localStorage.setItem(MARKER, 'done');
    return merged;
  } catch (error) {
    console.error('Gagal memulihkan backup portfolio:', error);
    return null;
  }
}
