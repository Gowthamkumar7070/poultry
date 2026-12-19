import { useEffect, useState } from 'react';
import { Family } from '@/components/ui/HenParade';
import { useShop } from '@/shop/useShop';

export function PoultryLoader() {
  const [loading, setLoading] = useState(false);
  const { t } = useShop();
  useEffect(() => {
    if (document.readyState === 'complete') return;
    const timer = setTimeout(() => setLoading(true), 480);
    const finish = () => {
      clearTimeout(timer);
      setLoading(false);
    };
    window.addEventListener('load', finish, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('load', finish);
    };
  }, []);
  return loading ? (
    <div className="family-loader" role="status" aria-label={t('Loading shop', 'దుకాణం తెరుచుకుంటోంది')}>
      <span className="flock" aria-hidden="true">
        <Family />
      </span>
    </div>
  ) : null;
}
