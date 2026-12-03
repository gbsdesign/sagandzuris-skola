import { useSyncExternalStore } from 'react';

// Whether the superadmin's floating cog shows on this device (the user: „კბილანას გათიშვა და ჩართვა შემეძლოს … რომ ეკრანებზე
// არ მიედოს“). Off = `sg-program-fab-off` on the device; the program itself still opens from the admin's home, a class's bar
// and the search page. Switched in „პარამეტრები“ and by the small window's „დამალვა“.

// Since 2026-12-03 it is hidden until switched on (the user: „კბილანა დამალე, ადმინ პანელში ჩამრთველი ღილაკით“) — the switch
// sits on the admin panel's home („მცურავი კბილანა“) and in „პარამეტრები“.
const KEY = 'sg-program-fab-on';
const listeners = new Set<() => void>();

const read = (): boolean => {
  try { return localStorage.getItem(KEY) === '1'; } catch { return false; }
};

export const setFabShown = (shown: boolean) => {
  try {
    if (shown) localStorage.setItem(KEY, '1');
    else localStorage.removeItem(KEY);
  } catch { /* storage off: it stays hidden */ }
  listeners.forEach(l => l());
};

const subscribe = (l: () => void) => {
  listeners.add(l);
  // another tab's switch
  const onStorage = (e: StorageEvent) => { if (e.key === KEY) l(); };
  window.addEventListener('storage', onStorage);
  return () => { listeners.delete(l); window.removeEventListener('storage', onStorage); };
};

export const useFabShown = (): boolean => useSyncExternalStore(subscribe, read, () => false);
