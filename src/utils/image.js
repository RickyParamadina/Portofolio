import { putBlob, deleteBlob } from '../storage/idb';
import { uid } from './id';

export const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
export const MAX_MB = 5;

export function validateImage(file) {
  if (!ACCEPTED_TYPES.includes(file.type)) return `${file.name}: format harus JPG, JPEG, PNG, atau WEBP.`;
  if (file.size > MAX_MB * 1024 * 1024)
    return `${file.name}: ukuran ${(file.size / 1048576).toFixed(1)} MB melebihi batas ${MAX_MB} MB.`;
  return null;
}

// Mengecilkan gambar besar agar hemat ruang penyimpanan browser.
export async function processImage(file, maxDim = 1600) {
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, maxDim / Math.max(bmp.width, bmp.height));
    const w = Math.max(1, Math.round(bmp.width * scale));
    const h = Math.max(1, Math.round(bmp.height * scale));
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    canvas.getContext('2d').drawImage(bmp, 0, 0, w, h);
    bmp.close?.();
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/webp', 0.86));
    if (!blob) return file;
    return scale === 1 && blob.size >= file.size ? file : blob;
  } catch {
    return file;
  }
}

// value: { id, file, removed } -> mengembalikan id gambar yang berlaku setelah disimpan.
export async function commitImage(value) {
  if (value.file) {
    const blob = await processImage(value.file);
    const id = uid();
    await putBlob(id, blob);
    if (value.id) deleteBlob(value.id).catch(() => {});
    return id;
  }
  if (value.removed) {
    if (value.id) deleteBlob(value.id).catch(() => {});
    return null;
  }
  return value.id || null;
}
