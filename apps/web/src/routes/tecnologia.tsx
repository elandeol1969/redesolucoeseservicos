import type { Route } from './+types/tecnologia';
import { seo } from '@/lib/seo';
import { images } from '@/data/site';
import { Solutions } from '@/components/technology/solutions';
import { Newsletter } from '@/components/newsletter';
export function meta({ matches, location }: Route.MetaArgs) { return seo({ matches, location }, { title: 'Soluções RED-e — Tecnologia para transformação', description: 'Conheça as soluções RED-e: consultoria de TI, software na nuvem, WiFi Cidadão, Lembrete Med, WEB789 e UMenu Digital para transformar seu negócio.', image: images.network }); }
export default function TechnologyPage() { return <main id="conteudo"><Solutions /><Newsletter /></main>; }
