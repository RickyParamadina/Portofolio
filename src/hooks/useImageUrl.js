import { useEffect, useState } from 'react';
import { getBlob } from '../storage/idb';
import { useStore } from '../context/StoreContext';

// Mengambil gambar dari IndexedDB dan mengubahnya jadi object URL.
export function useImageUrl(id) {
  const { imgVersion } = useStore();
  const [url, setUrl] = useState(null);
  useEffect(() => {
    let alive = true;
    let objectUrl = null;
    setUrl(null);
    if (!id) return undefined;
    getBlob(id)
      .then((blob) => {
        if (!alive || !blob) return;
        objectUrl = URL.createObjectURL(blob);
        setUrl(objectUrl);
      })
      .catch(() => {});
    return () => {
      alive = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [id, imgVersion]);
  return url;
}
