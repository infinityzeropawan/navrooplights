import { useEffect, useState } from 'react';

/** "#/admin" → "/admin". Plain anchors like "#collection" stay on the site route. */
const read = () => (window.location.hash.startsWith('#/') ? window.location.hash.slice(1) : '/');

export function useHashRoute() {
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const onChange = () => setRoute(read());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}
