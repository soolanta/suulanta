import { PageShell } from '@/components/ui/PageShell';
import { FaqAccordion, type FaqItem } from '@/components/ui/FaqAccordion';

const faqs: FaqItem[] = [
  {
    question: 'What is Ayurveda?',
    answer:
      'Ayurveda is a traditional Indian system of health focused on individualized assessment, lifestyle, diet and traditional therapeutic approaches.',
  },
  {
    question: 'What is Panchakarma?',
    answer:
      'Panchakarma refers to a group of classical Ayurvedic procedures that require appropriate patient assessment and supervision.',
  },
  {
    question: 'Is Panchakarma suitable for everyone?',
    answer:
      'No. Suitability depends on the person, current health status and the specific procedure.',
  },
  {
    question: 'Do I need a consultation first?',
    answer:
      'Yes. A consultation helps determine whether a therapy is appropriate and what preparation or precautions are needed.',
  },
  {
    question: 'Can Ayurveda be used with modern medicines?',
    answer:
      'Sometimes, but this should be discussed with qualified healthcare professionals. Do not stop prescribed medicines without medical advice.',
  },
  {
    question: 'How long does Panchakarma take?',
    answer: 'Duration varies by the individual plan and the procedures selected.',
  },
  {
    question: 'Can I buy products from SUULANTA?',
    answer:
      'The website has a demo product catalogue. Verified product information will be added before sales are enabled.',
  },
  {
    question: 'What happens after booking?',
    answer:
      'The clinic team can contact you to confirm the requested consultation details and availability.',
  },
  {
    question: 'What about pregnancy or elderly patients?',
    answer:
      'Additional assessment and caution may be required. The appropriate clinician should decide whether a therapy is suitable.',
  },
  {
    question: 'What if I have a serious or urgent condition?',
    answer:
      'Seek appropriate medical care. A website or consultation request should never delay emergency evaluation.',
  },
];

export default function FAQPage() {
  return (
    <PageShell eyebrow="FAQ" title="Frequently asked questions">
      <FaqAccordion items={faqs} />
    </PageShell>
  );
}
