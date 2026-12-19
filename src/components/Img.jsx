import { useImageUrl } from '../hooks/useImageUrl';

// Gambar dari IndexedDB. Jika belum ada, tampilkan fallback (tidak pernah broken image).
export default function Img({ id, alt = '', className = '', fallback = null, ...rest }) {
  const url = useImageUrl(id);
  if (!url) return fallback;
  return <img src={url} alt={alt} loading="lazy" decoding="async" className={className} {...rest} />;
}
