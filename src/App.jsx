import { useEffect } from 'react';
import { useHashRoute } from './hooks/useHashRoute.js';
import { useReducedMotion } from './hooks/useReducedMotion.js';
import Site from './Site.jsx';

export default function App() {
  const route = useHashRoute();
  const reduced = useReducedMotion();

  // One attribute drives the whole reduced-motion mode in CSS.
  useEffect(() => {
    document.documentElement.dataset.motion = reduced ? 'reduced' : 'full';
  }, [reduced]);

  useEffect(() => {
    if (route.startsWith('/admin')) {
      window.location.replace('/admin.html');
      return;
    }
    window.scrollTo(0, 0);
  }, [route]);

  return <Site />;
}
