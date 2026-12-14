import type { Route } from './+types/sobre';
import { seo } from '@/lib/seo';
import { images } from '@/data/site';
import { Company } from '@/components/about/company';
import { Newsletter } from '@/components/newsletter';
export function meta({ matches, location }: Route.MetaArgs) { return seo({ matches, location }, { title: 'Sobre a RED-e — Compromisso ético e sustentável', description: 'Conheça a RED-e Soluções e Serviços, seu compromisso com a transformação digital sustentável, excelência em gestão e princípios éticos de ESG.', image: images.globe }); }
export default function AboutPage() { return <main id="conteudo"><Company /><Newsletter /></main>; }
