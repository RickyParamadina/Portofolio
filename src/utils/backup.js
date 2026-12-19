import { getBlob, putBlob, clearBlobs } from '../storage/idb';
import { mergeData } from '../storage/localData';

const blobToDataUrl = (blob) =>
  new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });

export function collectImageIds(d) {
  return [
    d.profile.photoId,
    d.about.photoId,
    ...d.projects.map((p) => p.coverId),
    ...d.certs.map((c) => c.imageId),
    ...d.gallery.map((g) => g.imageId),
  ].filter(Boolean);
}

export async function exportPortfolio(data) {
  const images = {};
  for (const id of collectImageIds(data)) {
    const b = await getBlob(id);
    if (b) images[id] = await blobToDataUrl(b);
  }
  let cv = null;
  if (data.profile.cvName) {
    const b = await getBlob('cv');
    if (b) cv = await blobToDataUrl(b);
  }
  const payload = { app: 'portfolio-react', version: 1, exportedAt: new Date().toISOString(), data, images, cv };
  const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `portfolio-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function importPortfolio(file) {
  let payload;
  try {
    payload = JSON.parse(await file.text());
  } catch {
    throw new Error('File bukan JSON yang valid.');
  }
  if (!payload || payload.app !== 'portfolio-react' || typeof payload.data !== 'object')
    throw new Error('Format backup tidak dikenali. Gunakan file hasil Export dari website ini.');
  const merged = mergeData(payload.data);
  await clearBlobs();
  for (const [id, url] of Object.entries(payload.images || {})) {
    if (typeof url !== 'string' || !url.startsWith('data:image/')) continue;
    await putBlob(id, await (await fetch(url)).blob());
  }
  if (payload.cv && typeof payload.cv === 'string' && payload.cv.startsWith('data:application/pdf') && merged.profile.cvName) {
    await putBlob('cv', await (await fetch(payload.cv)).blob());
  } else {
    merged.profile.cvName = '';
  }
  return merged;
}
