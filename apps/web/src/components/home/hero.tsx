import { Link } from 'react-router';
import { images } from '@/data/site';
import { Media } from '@/components/media';
export function Hero() {
  return <section className="hero"><Media src={images.hero} alt="Túnel digital futurista em tons de azul" className="hero-media" eager sizes="100vw" /><div className="hero-shade" /><div className="hero-copy"><h1 className="display">O futuro chegou com a<br className="desktop-break" /> RED-e Soluções</h1><p>A certeza do sucesso para sua Organização!</p><Link to="/contato" className="hero-cta">Entre em contato <span aria-hidden="true">↗</span></Link></div></section>;
}
