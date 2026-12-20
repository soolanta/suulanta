import { CTA, PageShell } from '@/components/ui/PageShell';

export default function VisionPage() {
  return <PageShell eyebrow="Our Vision" title="Make personalized Ayurveda more understandable and accessible" description="SUULANTA aims to preserve Ayurvedic knowledge while presenting it through a calm, modern and patient-centered digital experience.">
    <div className="grid gap-6 md:grid-cols-3">
      {[
        ['Vision', 'Authentic, personalized Ayurvedic and Panchakarma care that people can understand before they book.'],
        ['Approach', 'Clear explanations, physician assessment, responsible claims and practical patient communication.'],
        ['Patient journey', 'Learn → consult → assess → plan → receive appropriate care → follow up.'],
      ].map(([title, text]) => <article key={title} className="rounded-2xl border border-ivory-200 bg-white p-6"><h2 className="font-serif text-xl font-bold text-forest-900">{title}</h2><p className="mt-3 text-sm leading-7">{text}</p></article>)}
    </div>
    <CTA />
  </PageShell>;
}
