import { useEffect, useState } from 'react';
import { useStore } from '../store/useStore.js';

/** Combines the OS-level prefers-reduced-motion setting with the in-site motion toggle. */
export function useReducedMotion() {
  const pref = useStore((s) => s.motionPref);
  const [system, setSystem] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setSystem(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return pref === 'reduced' || (pref === 'auto' && system);
}
