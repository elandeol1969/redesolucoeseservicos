export function SectionHeading({ label, title }: { label: string; title: string }) {
  return <div className="section-heading"><div className="heading-line" /><p className="eyebrow">{label}</p><h2 className="display">{title}</h2></div>;
}
