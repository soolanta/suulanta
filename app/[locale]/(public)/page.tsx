import React from 'react';
import Link from 'next/link';
import { Activity, ShieldCheck, Stethoscope, Users, ArrowRight, Award, CheckCircle2 } from 'lucide-react';
import { DisclaimerBanner } from '@/components/medical/DisclaimerBanner';

export default function HomePage() {
  return (
    <main className="bg-ivory-50 text-charcoal-800">
      {/* 1. HERO SECTION */}
      <section className="relative py-20 lg:py-28 overflow-hidden bg-gradient-to-b from-sage-100/50 to-ivory-50 border-b border-ivory-200">
        <div className="container mx-auto px-4 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-forest-900/10 text-forest-900 px-3.5 py-1.5 rounded-full text-xs font-semibold">
              <ShieldCheck className="w-4 h-4 text-forest-900" />
              <span>Evidence-Informed Classical Ayurveda</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-forest-900 leading-tight">
              Traditional Ayurveda. <br />
              <span className="text-gold-500 italic font-normal">Personalized</span> Panchakarma.
            </h1>
            <p className="text-lg text-charcoal-800/90 leading-relaxed max-w-2xl">
              SUULANTA provides clinical Ayurvedic consultations and structured Panchakarma protocols under direct supervision. Focused on individual assessment, root-cause evaluation, and long-term metabolic health.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Link
                href="/book-consultation"
                className="inline-flex justify-center items-center space-x-2 bg-forest-900 text-ivory-50 px-7 py-3.5 rounded-md font-medium text-base hover:bg-forest-800 transition-all shadow-sm"
              >
                <span>Book Consultation</span>
                <ArrowRight className="w-4 h-4 text-gold-400" />
              </Link>
              <Link
                href="/panchakarma"
                className="inline-flex justify-center items-center space-x-2 bg-white border border-sage-300 text-forest-900 px-7 py-3.5 rounded-md font-medium text-base hover:bg-sage-100 transition-all"
              >
                <span>Explore Panchakarma</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="bg-white p-6 rounded-2xl border border-ivory-200 shadow-clinic space-y-6">
              <div className="aspect-video rounded-xl bg-sage-100 flex items-center justify-center text-forest-700 font-serif text-lg border border-sage-300/50">
                [Clinical Examination & Consultation Suite]
              </div>
              <div className="border-t border-ivory-200 pt-4 space-y-3">
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-forest-900 shrink-0 mt-0.5" />
                  <p className="text-xs text-charcoal-800">
                    <strong>Nadi Pariksha & Strotas Assessment:</strong> Comprehensive diagnostic evaluation tailored to individual body constitution (Prakriti).
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-forest-900 shrink-0 mt-0.5" />
                  <p className="text-xs text-charcoal-800">
                    <strong>Supervised Panchakarma:</strong> Traditional bio-purification protocols executed in sterile, hygienic treatment rooms.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST / METRICS SECTION */}
      <section className="py-12 bg-white border-b border-ivory-200">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center space-y-1">
              <div className="flex justify-center text-forest-900 mb-2"><Award className="w-6 h-6" /></div>
              <div className="font-serif text-3xl font-bold text-forest-900">BAMS Qualified</div>
              <div className="text-xs text-charcoal-800 uppercase tracking-wider font-medium">Ayurvedic Physician</div>
            </div>
            <div className="text-center space-y-1">
              <div className="flex justify-center text-forest-900 mb-2"><Stethoscope className="w-6 h-6" /></div>
              <div className="font-serif text-3xl font-bold text-forest-900">Panchakarma</div>
              <div className="text-xs text-charcoal-800 uppercase tracking-wider font-medium">Clinical Specialist</div>
            </div>
            <div className="text-center space-y-1">
              <div className="flex justify-center text-forest-900 mb-2"><Activity className="w-6 h-6" /></div>
              <div className="font-serif text-3xl font-bold text-forest-900">2+ Years</div>
              <div className="text-xs text-charcoal-800 uppercase tracking-wider font-medium">Clinical Practice</div>
            </div>
            <div className="text-center space-y-1">
              <div className="flex justify-center text-forest-900 mb-2"><Users className="w-6 h-6" /></div>
              <div className="font-serif text-3xl font-bold text-forest-900">1000+</div>
              <div className="text-xs text-charcoal-800 uppercase tracking-wider font-medium">Patients Evaluated</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CLINICAL CONCERNS SECTION */}
      <section className="py-20 bg-ivory-50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center space-y-3 mb-14">
            <h2 className="font-serif text-3xl font-bold text-forest-900">Clinical Focus Areas</h2>
            <p className="text-sm text-charcoal-800">
              Personalized Ayurvedic support protocols designed around clinical diagnosis and physiological assessment.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'Metabolic & Fatty Liver Care', desc: 'Ayurvedic supportive management for hepatic lipid accumulation, digestive Agni balance, and metabolic health.', link: '/conditions/fatty-liver' },
              { title: 'Obesity & Weight Management', desc: 'Structured Medohar protocols addressing tissue-level metabolism (Dhatu Agni) and lifestyle corrections.', link: '/conditions/obesity' },
              { title: 'Joint & Musculoskeletal Care', desc: 'Supportive therapies for stiffness, back distress, and joint wear using specialized Janu & Kati Basti procedures.', link: '/conditions/arthritis' },
              { title: 'Digestive Health & IBS', desc: 'Restoration of gut ecology and metabolic fire through tailored classical formulations and dietary adjustments.', link: '/conditions/digestive-disorders' },
              { title: 'Skin & Dermatological Support', desc: 'Internal purification (Raktamokshana, Vamana) aimed at balancing systemic Pitta and blood-level toxins.', link: '/conditions/skin-disorders' },
              { title: 'Anorectal Support (Piles/Fissures)', desc: 'Non-surgical conservative management protocols utilizing specialized soothing local procedures and diet.', link: '/conditions/piles' },
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl border border-ivory-200 shadow-sm hover:shadow-hover transition-all space-y-3">
                <h3 className="font-serif text-xl font-bold text-forest-900">{item.title}</h3>
                <p className="text-xs text-charcoal-800 leading-relaxed">{item.desc}</p>
                <Link href={item.link} className="inline-flex items-center space-x-1 text-xs font-bold text-forest-900 hover:text-gold-500 pt-2">
                  <span>Read Clinical Overview</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/conditions"
              className="inline-flex items-center space-x-2 bg-white border border-sage-300 text-forest-900 px-6 py-3 rounded-md text-sm font-medium hover:bg-sage-100"
            >
              <span>View All Health Concerns</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. DOCTOR PROFILE PREVIEW */}
      <section className="py-20 bg-white border-t border-b border-ivory-200">
        <div className="container mx-auto px-4 grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5">
            <div className="aspect-[4/5] bg-sage-100 rounded-2xl border border-sage-300/60 p-4 flex flex-col justify-end text-charcoal-800 shadow-clinic">
              <div className="bg-white/95 backdrop-blur-sm p-4 rounded-xl border border-ivory-200 space-y-1">
                <div className="font-serif font-bold text-lg text-forest-900">Vaidya Vaibhav Sharma</div>
                <div className="text-xs text-forest-700 font-medium">BAMS | Panchakarma Specialist</div>
                <div className="text-[11px] text-charcoal-800">Lead Physician at SUULANTA Clinic</div>
              </div>
            </div>
          </div>
          <div className="md:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-gold-500">Clinical Leadership</span>
              <h2 className="font-serif text-3xl font-bold text-forest-900">Meet Your Ayurvedic Physician</h2>
            </div>
            <p className="text-sm text-charcoal-800 leading-relaxed">
              Vaidya Vaibhav Sharma earned his Bachelor of Ayurvedic Medicine and Surgery (BAMS) with a primary clinical focus on classical Panchakarma therapies and metabolic medicine. His approach bridges centuries-old Ayurvedic diagnostic principles—including Nadi Pariksha (pulse analysis) and Prakriti determination—with modern clinical communication and patient safety standards.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2 text-xs">
              <div className="p-3 bg-ivory-50 rounded-lg border border-ivory-200">
                <strong className="block text-forest-900 font-bold mb-0.5">Clinical Ethics</strong>
                Strict adherence to genuine Ayurvedic classical texts without overpromising outcomes.
              </div>
              <div className="p-3 bg-ivory-50 rounded-lg border border-ivory-200">
                <strong className="block text-forest-900 font-bold mb-0.5">Custom Protocols</strong>
                Therapies planned specifically around season, age, Agni state, and vitality.
              </div>
            </div>
            <div className="pt-2">
              <Link
                href="/doctor"
                className="inline-flex items-center space-x-2 bg-forest-900 text-ivory-50 px-6 py-3 rounded-md text-sm font-medium hover:bg-forest-800 transition-all"
              >
                <span>Read Full Biography & Background</span>
                <ArrowRight className="w-4 h-4 text-gold-400" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. MEDICAL DISCLAIMER COMPONENT */}
      <DisclaimerBanner />
    </main>
  );
}