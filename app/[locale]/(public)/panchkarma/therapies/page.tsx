import Link from 'next/link';
import { PageShell } from '@/components/ui/PageShell';

const therapies = ['Abhyanga','Swedana','Vamana','Virechana','Basti','Nasya','Raktamokshana','Shirodhara','Pizhichil','Kati Basti','Janu Basti','Greeva Basti'];

export default function TherapiesPage() {
  return <PageShell eyebrow="Panchakarma Therapies" title="Explore common Ayurvedic therapy categories" description="Each therapy has different indications, precautions and suitability. Individual assessment comes first.">
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{therapies.map((name) => <Link key={name} href={`/panchakarma/therapies/${name.toLowerCase().replaceAll(' ', '-')}`} className="rounded-2xl border border-ivory-200 bg-white p-6 shadow-sm hover:-translate-y-0.5 hover:shadow-md transition"><h2 className="font-serif text-xl font-bold text-forest-900">{name}</h2><p className="mt-2 text-sm leading-6">Traditional purpose, preparation, precautions and suitability.</p></Link>)}</div>
  </PageShell>;
}
