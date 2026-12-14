import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { companyText } from '@/data/site';
import { SectionHeading } from '@/components/section-heading';
export function About() { return <section className="about dark-section"><SectionHeading label="POR QUE A RED-e?" title="Uma abordagem diferente na oferta de soluções sob medida" /><div className="right-copy"><p>{companyText}</p><Link className="read-more" to="/sobre">LER MAIS <ArrowRight /></Link></div></section>; }
