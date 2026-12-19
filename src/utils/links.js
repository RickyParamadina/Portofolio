import { Github, Instagram, Linkedin, Mail, MessageCircle } from 'lucide-react';

export function normalizeUrl(v) {
  const t = (v || '').trim();
  if (!t) return '';
  return /^https?:\/\//i.test(t) ? t : `https://${t}`;
}

export function isValidUrl(v) {
  try {
    const u = new URL(v);
    return ['http:', 'https:'].includes(u.protocol) && u.hostname.includes('.');
  } catch {
    return false;
  }
}

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((v || '').trim());

// Nomor Indonesia: 08xx -> 628xx. Hanya digit.
export function normalizeWa(v) {
  let d = (v || '').replace(/\D/g, '');
  if (d.startsWith('0')) d = `62${d.slice(1)}`;
  return d;
}
export const isWa = (v) => {
  const d = normalizeWa(v);
  return d.length >= 8 && d.length <= 15;
};

const stripProto = (u) => u.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '');

export const CHANNELS = [
  { key: 'email', label: 'Email', Icon: Mail, placeholder: 'name@example.com',
    href: (v) => `mailto:${v.trim()}`, display: (v) => v.trim(), valid: isEmail, error: 'Format email tidak valid.' },
  { key: 'whatsapp', label: 'WhatsApp', Icon: MessageCircle, placeholder: '08123456789',
    href: (v) => `https://wa.me/${normalizeWa(v)}`, display: (v) => `+${normalizeWa(v)}`, valid: isWa, error: 'Nomor WhatsApp tidak valid.' },
  { key: 'linkedin', label: 'LinkedIn', Icon: Linkedin, placeholder: 'linkedin.com/in/username',
    href: (v) => normalizeUrl(v), display: (v) => stripProto(normalizeUrl(v)), valid: (v) => isValidUrl(normalizeUrl(v)), error: 'Masukkan URL lengkap, mis. linkedin.com/in/username.' },
  { key: 'github', label: 'GitHub', Icon: Github, placeholder: 'github.com/username',
    href: (v) => normalizeUrl(v), display: (v) => stripProto(normalizeUrl(v)), valid: (v) => isValidUrl(normalizeUrl(v)), error: 'Masukkan URL lengkap, mis. github.com/username.' },
  { key: 'instagram', label: 'Instagram', Icon: Instagram, placeholder: 'instagram.com/username',
    href: (v) => normalizeUrl(v), display: (v) => stripProto(normalizeUrl(v)), valid: (v) => isValidUrl(normalizeUrl(v)), error: 'Masukkan URL lengkap, mis. instagram.com/username.' },
];

// Daftar channel dengan href (null jika belum diisi).
export function contactChannels(contacts) {
  return CHANNELS.map((c) => {
    const raw = (contacts?.[c.key] || '').trim();
    return { ...c, raw, href: raw ? c.href(raw) : null, text: raw ? c.display(raw) : '' };
  });
}
