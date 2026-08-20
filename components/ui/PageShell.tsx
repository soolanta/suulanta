import type { ReactNode } from 'react';
import Link from 'next/link';

export function PageShell({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <main className="bg-ivory-50 text-charcoal-800">
      <section className="border-b border-ivory-200 bg-gradient-to-b from-sage-100/60 to-ivory-50 py-16 lg:py-20">
        <div className="container mx-auto max-w-5xl px-4">
          {eyebrow && <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-500">{eyebrow}</p>}
          <h1 className="mt-3 max-w-4xl font-serif text-4xl font-bold leading-tight text-forest-900 sm:text-5xl">{title}</h1>
          {description && <p className="mt-5 max-w-3xl text-base leading-7 text-charcoal-800/80">{description}</p>}
        </div>
      </section>
      <section className="container mx-auto max-w-5xl px-4 py-12">{children}</section>
    </main>
  );
}

export function CTA() {
  return (
    <div className="mt-10 rounded-2xl bg-forest-900 p-7 text-ivory-50 shadow-clinic sm:p-9">
      <h2 className="font-serif text-2xl font-bold">Ready to discuss your care?</h2>
      <p className="mt-2 max-w-2xl text-sm text-ivory-50/75">Book a consultation so the Vaidya can determine whether an Ayurvedic or Panchakarma approach is appropriate for you.</p>
      <Link href="/book-consultation" className="mt-5 inline-flex rounded-md bg-ivory-50 px-5 py-3 text-sm font-semibold text-forest-900 hover:bg-white">Book Consultation</Link>
    </div>
  );
}
