import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { JsonLdSchema } from '@/components/seo/JsonLdSchema';
import { locales, isLocale, isRTL, type Locale } from '@/lib/i18n/config';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: 'SUULANTA | Ayurveda & Panchakarma Clinic in Aligarh',
    description: 'Personalized Ayurvedic consultation and Panchakarma-focused care under Vaidya Vaibhav Sharma, BAMS.',
    alternates: { canonical: `https://suulanta.com/${locale}` },
    openGraph: {
      title: 'SUULANTA Ayurveda & Panchakarma Clinic',
      description: 'Personalized Ayurveda and Panchakarma-focused care in Aligarh.',
      url: `https://suulanta.com/${locale}`,
      type: 'website',
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <div lang={locale} dir={isRTL(locale as Locale) ? 'rtl' : 'ltr'}>
      <Header currentLocale={locale} />
        <JsonLdSchema />
        {children}
        <footer className="border-t border-ivory-200 bg-forest-900 text-ivory-50">
          <div className="container mx-auto px-4 py-12 grid gap-8 md:grid-cols-3">
            <div>
              <div className="font-serif text-2xl font-bold">SUULANTA</div>
              <p className="mt-3 max-w-sm text-sm text-ivory-50/75">Ayurveda & Panchakarma Clinic in Aligarh, focused on individualized assessment and responsible supportive care.</p>
            </div>
            <div>
              <h2 className="font-semibold">Contact</h2>
              <p className="mt-3 text-sm text-ivory-50/75">+91 78383 34096<br />info@suulanta.com<br />Surendra Nagar, Aligarh, Uttar Pradesh, India</p>
            </div>
            <div>
              <h2 className="font-semibold">Important</h2>
              <p className="mt-3 text-sm text-ivory-50/75">Website information is educational and does not replace individualized medical advice.</p>
            </div>
          </div>
          <div className="border-t border-ivory-50/10 py-4 text-center text-xs text-ivory-50/60">© 2026 SUULANTA Ayurveda & Panchakarma Clinic. All rights reserved.</div>
        </footer>
    </div>
  );
}
