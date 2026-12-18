import { imageUrl } from '@/utils/imageUrl';
import { useEffect, useState } from 'react';

export function PoultryLoader() {
  const [loading, setLoading] = useState(document.readyState !== 'complete');
  useEffect(() => {
    const finish = () => setLoading(false);
    if (document.readyState === 'complete') finish();
    else window.addEventListener('load', finish, { once: true });
    return () => window.removeEventListener('load', finish);
  }, []);
  return loading ? <div role="status" aria-label="Loading shop" className="pointer-events-none fixed bottom-24 left-4 z-50 rounded-full bg-[#123da5] p-2">
    <img src={imageUrl('/images/walking-hen.svg')} alt="" width="36" height="36" className="animate-walk"/>
  </div> : null;
}
