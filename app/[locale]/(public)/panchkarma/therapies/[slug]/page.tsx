import { CTA, PageShell } from '@/components/ui/PageShell';

const names: Record<string,string> = { 'abhyanga':'Abhyanga','swedana':'Swedana','vamana':'Vamana','virechana':'Virechana','basti':'Basti','nasya':'Nasya','raktamokshana':'Raktamokshana','shirodhara':'Shirodhara','pizhichil':'Pizhichil','kati-basti':'Kati Basti','janu-basti':'Janu Basti','greeva-basti':'Greeva Basti' };

export default async function TherapyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const name = names[slug] ?? slug.split('-').map((x) => x[0]?.toUpperCase() + x.slice(1)).join(' ');
  return <PageShell eyebrow="Therapy" title={name} description="A general educational overview. The exact procedure, duration and suitability must be decided after appropriate physician assessment.">
    <div className="grid gap-5 md:grid-cols-2">
      {[
        ['What it is', `${name} is presented here as an educational description of a traditional Ayurvedic therapy. The clinic should replace this placeholder with its verified protocol before publication.`],
        ['Possible purpose', 'Traditional purpose and expected benefits should be described conservatively and without guaranteeing outcomes.'],
        ['Preparation', 'Preparation varies by therapy and patient. Follow the instructions provided by the treating Vaidya.'],
        ['When to avoid or use caution', 'Pregnancy, acute illness, significant chronic disease and other circumstances may require modified care or medical clearance.'],
      ].map(([title,text]) => <article key={title} className="rounded-2xl border border-ivory-200 bg-white p-6"><h2 className="font-serif text-xl font-bold text-forest-900">{title}</h2><p className="mt-3 text-sm leading-7">{text}</p></article>)}
    </div>
    <CTA />
  </PageShell>;
}
