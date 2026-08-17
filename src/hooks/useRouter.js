import { useEffect, useState } from 'react';

const cleanPath = () => window.location.pathname.replace(/\/$/, '') || '/';
export function useRouter() {
  const [path, setPath] = useState(cleanPath);
  useEffect(() => { const onPop = () => setPath(cleanPath()); window.addEventListener('popstate', onPop); return () => window.removeEventListener('popstate', onPop); }, []);
  function navigate(to) { window.history.pushState({}, '', to); setPath(cleanPath()); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  return { path, navigate };
}
