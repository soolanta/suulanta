import { CTA, PageShell } from '@/components/ui/PageShell';

export default function AboutPage() {
  return <PageShell eyebrow="About SUULANTA" title="A modern Ayurvedic clinic grounded in personalized care" description="SUULANTA combines classical Ayurvedic principles with a clear, patient-friendly clinical experience in Aligarh.">
    <div className="grid gap-6 md:grid-cols-2">
      {[
        ['Why SUULANTA exists', 'To make authentic Ayurvedic and Panchakarma care easier to understand, access and discuss with a qualified Ayurvedic physician.'],
        ['Personalized assessment', 'Care plans should reflect the individual patient, their history, current concerns and the Vaidya’s clinical assessment.'],
        ['Panchakarma focus', 'Panchakarma is presented as physician-supervised care rather than a one-size-fits-all wellness package.'],
        ['Responsible healthcare', 'Website information is educational. Serious or urgent concerns require appropriate medical evaluation and prescribed treatment should not be stopped without medical advice.'],
      ].map(([title, text]) => <article key={title} className="rounded-2xl border border-ivory-200 bg-white p-6 shadow-sm"><h2 className="font-serif text-xl font-bold text-forest-900">{title}</h2><p className="mt-3 text-sm leading-7">{text}</p></article>)}
    </div>
    <CTA />
  </PageShell>;
}
