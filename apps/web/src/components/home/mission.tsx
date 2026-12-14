import { images, values } from '@/data/site';
import { Media } from '@/components/media';
import { SectionHeading } from '@/components/section-heading';
export function Mission() {
  return <section className="mission dark-section"><SectionHeading label="MISSÃO" title="Transformação sustentável é o nosso lema!" /><div className="mission-grid"><div className="mission-copy"><p><strong>Missão:</strong> Fornecer soluções sustentáveis com processos inovadores para o desenvolvimento econômico, a justiça social e a preservação ambiental.</p><p><strong>Visão:</strong> Inovar e implementar soluções transformadoras para a sociedade.</p><strong>Valores:</strong><ul>{values.map(([title, text]) => <li key={title}><u>{title}</u>: {text}</li>)}</ul></div><Media src={images.globe} alt="Globo conectado sobre uma mão, simbolizando transformação sustentável" /></div></section>;
}
