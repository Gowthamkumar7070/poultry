import { useEffect, useRef, useState } from 'react';
import { Download, Languages, MapPin, Moon, PackageCheck, Sun, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { googleMapsLocation } from '@/data/business';
import { useShop } from './useShop';

type InstallEvent = Event & { prompt: () => Promise<void> };
export function UtilityBar() {
  const { t, te, toggleLanguage, dark, toggleDark, data } = useShop();
  const [prompt, setPrompt] = useState<InstallEvent | null>(null);
  const [installed, setInstalled] = useState(() => matchMedia('(display-mode: standalone)').matches);
  const info = useRef<HTMLDialogElement>(null);
  const active = data?.orders.find((o) => !['Cancelled', 'Collected'].includes(o.stage));
  useEffect(() => {
    function ready(e: Event) {
      e.preventDefault();
      setPrompt(e as InstallEvent);
    }
    function done() {
      setInstalled(true);
    }
    window.addEventListener('beforeinstallprompt', ready);
    window.addEventListener('appinstalled', done);
    return () => {
      window.removeEventListener('beforeinstallprompt', ready);
      window.removeEventListener('appinstalled', done);
    };
  }, []);
  return (
    <div className="utility">
      <div className="shell">
        <a
          href={googleMapsLocation}
          target="_blank"
          rel="noreferrer"
          aria-label={t('Get directions on Google Maps')}
        >
          <MapPin size={15} />
          <span>{t('Directions', 'దారి')}</span>
        </a>
        <Link to="/orders">
          <PackageCheck size={16} />
          {active ? t(active.stage) : t('My orders', 'నా ఆర్డర్లు')}
        </Link>
        {!installed && (
          <button
            type="button"
            aria-label={t('Install app', 'యాప్ ఇన్‌స్టాల్')}
            onClick={() => {
              if (!prompt) return info.current?.showModal();
              void prompt.prompt();
              setPrompt(null);
            }}
          >
            <Download size={15} />
            <span>{t('Install app', 'యాప్ ఇన్‌స్టాల్')}</span>
          </button>
        )}
        <button type="button" onClick={toggleLanguage} lang={te ? 'en' : 'te'}>
          <Languages size={16} />
          {te ? 'English' : 'తెలుగు'}
        </button>
        <button
          type="button"
          onClick={toggleDark}
          aria-label={dark ? t('Light mode', 'లైట్ మోడ్') : t('Dark mode', 'డార్క్ మోడ్')}
        >
          {dark ? <Sun size={17} /> : <Moon size={16} />}
        </button>
      </div>
      <dialog className="shop-dialog install-info" ref={info}>
        <button
          className="icon-control"
          onClick={() => info.current?.close()}
          aria-label={t('Close', 'మూసివేయండి')}
        >
          <X />
        </button>
        <Download size={30} />
        <h2>{t('Install Vijetha', 'విజేత యాప్')}</h2>
        <p>
          {t(
            'In Safari on iPhone, choose Share → Add to Home Screen. On Android or desktop, open your browser menu and choose Install app or Add to Home screen if available.',
            'ఐఫోన్‌లో సఫారీ షేర్ మెనూలో Add to Home Screen ఎంచుకోండి. ఇతర బ్రౌజర్లలో Install app లేదా Add to Home screen ఎంచుకోండి.',
          )}
        </p>
        <p>
          {t(
            'Prices, orders and pickup availability need a connection.',
            'ధరలు, ఆర్డర్లు, పికప్ సమయాలకు ఇంటర్నెట్ అవసరం.',
          )}
        </p>
      </dialog>
    </div>
  );
}
