import { useCallback, useEffect, useLayoutEffect, useState, type ReactNode } from 'react';
import { graphicsProfile } from '@/animations/quality';
import { ShopContext, query } from './useShop';
import type { Snapshot } from './model';
import { translations } from './te';

function stored(key: string) {
  try {
    return localStorage.getItem('vijetha.' + key);
  } catch {
    return null;
  }
}
function save(key: string, value: string) {
  try {
    localStorage.setItem('vijetha.' + key, value);
  } catch {
    /* in-memory preferences */
  }
}
function device() {
  const previous = stored('device');
  if (previous && /^[a-f0-9]{64}$/.test(previous)) return previous;
  const id = Array.from(crypto.getRandomValues(new Uint8Array(32)), (x) =>
    x.toString(16).padStart(2, '0'),
  ).join('');
  save('device', id);
  return id;
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [te, setTe] = useState(() => stored('language') === 'te');
  const [theme, setTheme] = useState(() => stored('lighting') || 'auto');
  function daylight() {
    const hour = new Date(Date.now() + 19800000).getUTCHours();
    if (hour < 6 || hour >= 18) return 'night';
    if (hour < 8) return 'sunrise';
    if (hour >= 16) return 'golden';
    return 'day';
  }
  const [phase, setPhase] = useState(daylight);
  const dark = theme === 'auto' ? phase === 'night' : theme === 'dark';
  useEffect(() => {
    const update = () => setPhase(daylight());
    const timer = setInterval(update, 60000);
    document.addEventListener('visibilitychange', update);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);
  const [token] = useState(device);
  const [data, setData] = useState<Snapshot | null>(null);
  const [online, setOnline] = useState(false);
  const request = useCallback(
    async (payload: Record<string, unknown>) => {
      const next = await query(token, payload);
      setData((last) => (last && last.version > next.version ? last : next));
      setOnline(true);
      return next;
    },
    [token],
  );
  const refresh = useCallback(() => {
    if (!document.hidden) void request({ action: 'read' }).catch(() => setOnline(false));
  }, [request]);
  useEffect(() => {
    refresh();
    const timer = setInterval(refresh, 15000);
    document.addEventListener('visibilitychange', refresh);
    const disconnect = () => setOnline(false);
    window.addEventListener('offline', disconnect);
    window.addEventListener('online', refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('offline', disconnect);
      window.removeEventListener('online', refresh);
    };
  }, [refresh]);
  useLayoutEffect(() => {
    document.documentElement.dataset.light = theme === 'auto' ? phase : dark ? 'night' : 'day';
    document.documentElement.dataset.graphics = graphicsProfile().compact ? 'lite' : 'full';
    document.documentElement.lang = te ? 'te' : 'en';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', dark ? '#081737' : '#092664');
    save('language', te ? 'te' : 'en');
    save('lighting', theme);
  }, [te, dark, theme, phase]);
  const t = useCallback((en: string, local?: string) => (te ? local || translations[en] || en : en), [te]);
  return (
    <ShopContext.Provider
      value={{
        te,
        dark,
        t,
        data,
        online,
        request,
        refresh,
        toggleLanguage: () => setTe(!te),
        theme,
        setTheme,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}
