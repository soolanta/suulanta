import Link from 'next/link';
import { CTA, PageShell } from '@/components/ui/PageShell';

const steps = ['Consultation', 'Assessment', 'Therapy planning', 'Appropriate procedure', 'Post-therapy care', 'Follow-up'];
const therapies = ['Abhyanga', 'Swedana', 'Vamana', 'Virechana', 'Basti', 'Nasya', 'Shirodhara', 'Kati Basti'];

export default function PanchakarmaPage() {
  return <PageShell eyebrow="Panchakarma" title="Physician-supervised Panchakarma, planned for the individual" description="Panchakarma procedures require appropriate assessment and are not suitable for every person or every health concern.">
    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6">Therapy suitability depends on physician assessment. Do not self-administer Panchakarma procedures or stop prescribed medical treatment without advice from the appropriate healthcare professional.</div>
    <h2 className="mt-10 font-serif text-2xl font-bold text-forest-900">Patient journey</h2>
    <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{steps.map((step, i) => <div key={step} className="rounded-xl border border-ivory-200 bg-white p-5"><span className="text-xs font-bold text-gold-500">STEP {i + 1}</span><h3 className="mt-2 font-semibold text-forest-900">{step}</h3></div>)}</div>
    <h2 className="mt-10 font-serif text-2xl font-bold text-forest-900">Therapies</h2>
    <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{therapies.map((therapy) => <Link key={therapy} href={`/panchakarma/therapies/${therapy.toLowerCase().replaceAll(' ', '-')}`} className="group flex items-center justify-between rounded-xl border border-ivory-200 bg-white p-5 font-semibold text-forest-900 card-interactive"><span>{therapy}</span><span aria-hidden="true" className="text-sage-500 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-forest-900">→</span></Link>)}</div>
    <CTA />
  </PageShell>;
}
