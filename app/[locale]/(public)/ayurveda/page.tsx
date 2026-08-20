import { PageShell, CTA } from '@/components/ui/PageShell';

const topics = [
  ['What is Ayurveda?', 'A traditional Indian system of health that emphasizes individualized assessment, daily routines, diet, lifestyle and therapeutic approaches.'],
  ['Tridosha', 'Ayurvedic teaching describes Vata, Pitta and Kapha as functional principles used as part of traditional assessment.'],
  ['Prakriti & Vikriti', 'Prakriti refers to an individual constitutional pattern, while Vikriti describes the current state considered during Ayurvedic assessment.'],
  ['Agni & Ama', 'Agni is commonly discussed as digestive and metabolic capacity in Ayurveda. Ama is a traditional concept used to describe improperly processed material.'],
  ['Dinacharya & Ritucharya', 'Daily and seasonal routines are traditional Ayurvedic tools for supporting healthy habits.'],
  ['Personalization', 'Ayurveda does not require every person with the same complaint to receive the same plan. Assessment matters.'],
];

export default function AyurvedaPage() {
  return <PageShell eyebrow="Ayurveda" title="Understand the principles behind Ayurvedic care" description="A patient-friendly introduction to key Ayurvedic concepts without turning the page into an academic textbook.">
    <div className="grid gap-5 md:grid-cols-2">{topics.map(([title, text]) => <article key={title} className="rounded-2xl border border-ivory-200 bg-white p-6 shadow-sm"><h2 className="font-serif text-xl font-bold text-forest-900">{title}</h2><p className="mt-3 text-sm leading-7">{text}</p></article>)}</div>
    <CTA />
  </PageShell>;
}
