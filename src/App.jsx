import { lazy, Suspense, useEffect } from 'react';
import { useHashRoute } from './hooks/useHashRoute.js';
import { useReducedMotion } from './hooks/useReducedMotion.js';
import Site from './Site.jsx';

// Admin code is split into its own chunk, so visitors never download it.
const AdminPanel = lazy(() => import('./admin/AdminPanel.jsx'));

export default function App() {
  const route = useHashRoute();
  const reduced = useReducedMotion();

  // One attribute drives the whole reduced-motion mode in CSS.
  useEffect(() => {
    document.documentElement.dataset.motion = reduced ? 'reduced' : 'full';
  }, [reduced]);

  useEffect(() => window.scrollTo(0, 0), [route]);

  if (route.startsWith('/admin')) {
    return (
      <Suspense fallback={<div className="page-loading">Loading design panel…</div>}>
        <AdminPanel />
      </Suspense>
    );
  }
  return <Site />;
}
