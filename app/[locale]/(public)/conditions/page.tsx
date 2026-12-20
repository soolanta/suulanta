import Link from 'next/link';
import { PageShell } from '@/components/ui/PageShell';

const conditions = [
  ['Obesity & Weight Management','obesity'], ['Fatty Liver','fatty-liver'], ['Diabetes Support','diabetes'], ['Blood Pressure Support','blood-pressure'],
  ['Thyroid Support','thyroid'], ['Kidney Stones','kidney-stones'], ['Digestive Disorders','digestive-disorders'], ['PCOS','pcos'],
  ['Skin Disorders','skin-disorders'], ['Arthritis & Joint Pain','arthritis'], ['Back Pain','back-pain'], ['Piles','piles'],
];

export default function ConditionsPage() {
  return <PageShell eyebrow="Health Concerns" title="Health concerns discussed through an Ayurvedic lens" description="These pages provide educational information about how individualized Ayurvedic care may be discussed. They are not claims that Ayurveda or Panchakarma cures a disease.">
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{conditions.map(([title,slug]) => <Link key={slug} href={`/conditions/${slug}`} className="group rounded-2xl border border-ivory-200 bg-white p-6 card-interactive"><h2 className="font-serif text-xl font-bold text-forest-900">{title}</h2><p className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-forest-700 group-hover:text-forest-900"><span>Read the educational overview</span><span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">→</span></p></Link>)}</div>
  </PageShell>;
}
