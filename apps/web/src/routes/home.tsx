import type { Route } from './+types/home';
import { useEffect, useRef, useState, type RefObject } from 'react';
import { seo } from '@/lib/seo';
import { images, business } from '@/data/site';
import { Hero } from '@/components/home/hero';
import { Mission } from '@/components/home/mission';
import { Services } from '@/components/home/services';
import { About } from '@/components/home/about';
import { Newsletter } from '@/components/newsletter';
export function meta({ matches, location }: Route.MetaArgs) { return seo({ matches, location }, { title: 'RED-e Soluções — Transformação digital sustentável', description: 'Consultoria e soluções de tecnologia sob medida para sua empresa. Governança de TI, cibersegurança, aplicativos e sites com a RED-e.', image: images.hero, jsonLd: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'RED-e Soluções' }, { '@context': 'https://schema.org', '@type': 'Organization', name: business.name, email: business.email, telephone: '+5561998283183' }] }); }
function ScrollControls({ sectionsRef }: { sectionsRef: RefObject<HTMLDivElement | null> }) {
 const [readingProgress, setReadingProgress] = useState(0);

 useEffect(() => {
  let frame = 0;
  const updateProgress = () => {
   frame = 0;
   const scrollable = document.documentElement.scrollHeight - document.documentElement.clientHeight;
   setReadingProgress(scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0);
  };
  const scheduleUpdate = () => {
   if (!frame) frame = requestAnimationFrame(updateProgress);
  };

  updateProgress();
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(scheduleUpdate);
  observer?.observe(document.body);

  return () => {
   window.removeEventListener('scroll', scheduleUpdate);
   window.removeEventListener('resize', scheduleUpdate);
   observer?.disconnect();
   cancelAnimationFrame(frame);
  };
 }, [sectionsRef]);

 return <div className="reading-progress" role="progressbar" aria-label="Progresso de leitura" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(readingProgress * 100)}><div className="reading-progress-fill" style={{ transform: `scaleX(${readingProgress})` }} /></div>;
}

export default function HomePage() {
 const sectionsRef = useRef<HTMLDivElement>(null);

 useEffect(() => {
  const sections = sectionsRef.current?.querySelectorAll<HTMLElement>(':scope > section:not(:last-child)');
  if (!sections || typeof ResizeObserver === 'undefined') return;

  const observer = new ResizeObserver((entries) => {
   for (const { target } of entries) {
    if (target instanceof HTMLElement) {
     target.style.setProperty('--home-section-height', `${target.offsetHeight}px`);
     target.dataset.overlapReady = '';
    }
   }
  });
  sections.forEach((section) => observer.observe(section));

  return () => {
   observer.disconnect();
   sections.forEach((section) => {
    section.style.removeProperty('--home-section-height');
    delete section.dataset.overlapReady;
   });
  };
 }, []);

 return <main id="conteudo"><ScrollControls sectionsRef={sectionsRef} /><Hero /><div className="home-sections" ref={sectionsRef}><Mission /><Services /><About /><Newsletter ocean /></div></main>;
}
