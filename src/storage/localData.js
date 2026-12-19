import { initialData } from '../data/initialData';

const KEY = 'portfolio:data:v1';
const clone = (v) => JSON.parse(JSON.stringify(v));

// Menggabungkan data tersimpan dengan struktur default agar field baru tidak hilang.
export function mergeData(parsed) {
  const base = clone(initialData);
  if (!parsed || typeof parsed !== 'object') return base;
  for (const k of Object.keys(base)) {
    if (!(k in parsed)) continue;
    if (Array.isArray(base[k])) {
      if (Array.isArray(parsed[k])) base[k] = parsed[k];
    } else if (parsed[k] && typeof parsed[k] === 'object') {
      base[k] = { ...base[k], ...parsed[k] };
    }
  }
  return base;
}

export function loadData() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? mergeData(JSON.parse(raw)) : clone(initialData);
  } catch {
    return clone(initialData);
  }
}

export function saveData(data) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

export function clearData() {
  try { localStorage.removeItem(KEY); } catch { /* abaikan */ }
}

export const freshData = () => clone(initialData);
