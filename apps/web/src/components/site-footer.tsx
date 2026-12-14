import { Link, useLocation } from 'react-router';
import { Globe, Linkedin, MessageCircle } from 'lucide-react';
import { business, images } from '@/data/site';
import { Media } from '@/components/media';
export function SiteFooter() {
 const home = useLocation().pathname === '/';
 return <footer className={`site-footer ${home ? 'photo-footer' : ''}`}>{home && <Media src={images.buildings} alt="Edifícios empresariais vistos de baixo" className="footer-media" sizes="100vw" />}<div className="footer-content"><Globe size={28} strokeWidth={1.3} /><h2>{business.name}</h2><p>{business.address}</p><p>Telefone: <a href="tel:+5561998283183">{business.phone}</a></p><p>E-mail: <a href={`mailto:${business.email}`}>{business.email}</a></p><div className="social-links"><a href={business.whatsapp} target="_blank" rel="noreferrer" aria-label="Falar no WhatsApp"><MessageCircle /></a><a href={business.linkedin} target="_blank" rel="noreferrer" aria-label="RED-e no LinkedIn"><Linkedin /></a></div><nav aria-label="Links do rodapé"><Link to="/">Início</Link><Link to="/tecnologia">Soluções</Link><Link to="/sobre">Sobre</Link><Link to="/contato">Contato</Link></nav><small>© 2026 {business.name}</small></div></footer>;
}
