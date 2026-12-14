import type { Route } from './+types/contato';
import { seo } from '@/lib/seo';
import { images } from '@/data/site';
import { ContactForm } from '@/components/contact/contact-form';
export function meta({ matches, location }: Route.MetaArgs) { return seo({ matches, location }, { title: 'Contato — Fale com a RED-e Soluções', description: 'Entre em contato com a RED-e Soluções. Envie perguntas, solicite informações de consultoria ou deixe seu feedback pelo nosso formulário de contato.', image: images.buildings }); }
export default function ContactPage() { return <main id="conteudo"><ContactForm /></main>; }
