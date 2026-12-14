import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';

export function BackToTop() {
 const { pathname } = useLocation();
 const [isVisible, setIsVisible] = useState(false);

 useEffect(() => {
  const updateVisibility = () => {
   const homeSections = document.querySelector('.home-sections');
   setIsVisible(pathname === '/' && homeSections
    ? homeSections.getBoundingClientRect().top <= 0
    : window.scrollY > 0);
  };

  updateVisibility();
  window.addEventListener('scroll', updateVisibility, { passive: true });
  window.addEventListener('resize', updateVisibility);

  return () => {
   window.removeEventListener('scroll', updateVisibility);
   window.removeEventListener('resize', updateVisibility);
  };
 }, [pathname]);

 if (!isVisible) return null;

 return <button className="back-to-top" type="button" aria-label="Voltar ao topo" onClick={() => window.scrollTo({ top: 0, behavior: 'auto' })}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg></button>;
}
