'use client';

import React, { useState } from 'react';
import { Calendar, Clock, User, Phone, Mail, ShieldAlert, CheckCircle, Loader2 } from 'lucide-react';
import { generateWhatsAppLink } from '@/lib/whatsapp';

export default function BookConsultationPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    age: '',
    gender: 'Male',
    phone: '',
    email: '',
    mainConcern: '',
    consultationMode: 'CLINIC_VISIT',
    preferredDate: '',
    preferredTime: 'Morning (10:00 AM - 1:00 PM)',
    additionalInfo: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setSubmitted(true);
      } else {
        alert('Unable to process booking request. Please call +91 78383 34096 directly.');
      }
    } catch (err) {
      console.error(err);
      alert('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const whatsappMessage = `Hello SUULANTA Clinic, I would like to book a consultation.
Name: ${formData.fullName}
Concern: ${formData.mainConcern}
Mode: ${formData.consultationMode}
Preferred Date: ${formData.preferredDate}
Preferred Time: ${formData.preferredTime}`;

  return (
    <main className="py-16 bg-ivory-50 text-charcoal-800">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center space-y-3 mb-10">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-forest-900">
            Book an Ayurvedic Consultation
          </h1>
          <p className="text-sm text-charcoal-800 max-w-xl mx-auto">
            Schedule a personalized evaluation with Vaidya Vaibhav Sharma (BAMS). Consultations are conducted at our Aligarh clinic or remotely via secure video/phone.
          </p>
        </div>

        {submitted ? (
          <div className="animate-fade-in-up bg-white p-8 rounded-2xl border border-ivory-200 shadow-clinic text-center space-y-6">
            <div className="w-16 h-16 bg-sage-100 rounded-full flex items-center justify-center mx-auto text-forest-900">
              <CheckCircle className="w-10 h-10" />
            </div>
            <div className="space-y-2">
              <h2 className="font-serif text-2xl font-bold text-forest-900">Consultation Request Received</h2>
              <p className="text-sm text-charcoal-800 max-w-md mx-auto">
                Thank you, <strong>{formData.fullName}</strong>. Our clinical team will contact you shortly at <strong>{formData.phone}</strong> to confirm your exact appointment slot.
              </p>
            </div>
            <div className="pt-4 border-t border-ivory-200">
              <a
                href={generateWhatsAppLink('7838334096', whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary space-x-2 px-6 py-3 text-sm"
              >
                <span>Instant Confirmation via WhatsApp</span>
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl border border-ivory-200 shadow-clinic space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-forest-900 uppercase tracking-wider">Full Name *</label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-3 text-sage-500" />
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-md border border-ivory-200 text-sm focus:ring-1 focus:ring-forest-900 outline-none"
                    placeholder="e.g. Rahul Verma"
                  />
                </div>
              </div>

              {/* Phone Number */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-forest-900 uppercase tracking-wider">Phone Number *</label>
                <div className="relative">
                  <Phone className="w-4 h-4 absolute left-3 top-3 text-sage-500" />
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-md border border-ivory-200 text-sm focus:ring-1 focus:ring-forest-900 outline-none"
                    placeholder="10-digit mobile number"
                  />
                </div>
              </div>

              {/* Age */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-forest-900 uppercase tracking-wider">Age *</label>
                <input
                  type="number"
                  required
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-md border border-ivory-200 text-sm focus:ring-1 focus:ring-forest-900 outline-none"
                  placeholder="e.g. 34"
                />
              </div>

              {/* Gender */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-forest-900 uppercase tracking-wider">Gender *</label>
                <select
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-md border border-ivory-200 text-sm focus:ring-1 focus:ring-forest-900 outline-none bg-white"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Consultation Mode */}
              <div className="space-y-1.5 md:col-span-2">
                <label className="block text-xs font-bold text-forest-900 uppercase tracking-wider">Consultation Mode *</label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'CLINIC_VISIT', label: 'Clinic Visit (Aligarh)' },
                    { id: 'PHONE_CONSULTATION', label: 'Phone Call' },
                    { id: 'VIDEO_CONSULTATION', label: 'Video Call' },
                  ].map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, consultationMode: mode.id })}
                      className={`py-3 px-3 rounded-md text-xs font-medium border text-center transition-all duration-200 active:scale-[0.98] ${
                        formData.consultationMode === mode.id
                          ? 'bg-forest-900 text-ivory-50 border-forest-900 shadow-sm'
                          : 'bg-white text-charcoal-800 border-ivory-200 hover:bg-sage-100 hover:border-sage-300'
                      }`}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Preferred Date */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-forest-900 uppercase tracking-wider">Preferred Date *</label>
                <div className="relative">
                  <Calendar className="w-4 h-4 absolute left-3 top-3 text-sage-500" />
                  <input
                    type="date"
                    required
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-md border border-ivory-200 text-sm focus:ring-1 focus:ring-forest-900 outline-none"
                  />
                </div>
              </div>

              {/* Preferred Time */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-forest-900 uppercase tracking-wider">Preferred Time Slot *</label>
                <div className="relative">
                  <Clock className="w-4 h-4 absolute left-3 top-3 text-sage-500" />
                  <select
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-md border border-ivory-200 text-sm focus:ring-1 focus:ring-forest-900 outline-none bg-white"
                  >
                    <option value="Morning (10:00 AM - 1:00 PM)">Morning (10:00 AM - 1:00 PM)</option>
                    <option value="Evening (5:00 PM - 8:00 PM)">Evening (5:00 PM - 8:00 PM)</option>
                  </select>
                </div>
              </div>

              {/* Main Concern */}
              <div className="space-y-1.5 md:col-span-2">
                <label className="block text-xs font-bold text-forest-900 uppercase tracking-wider">Primary Health Concern *</label>
                <textarea
                  required
                  rows={3}
                  value={formData.mainConcern}
                  onChange={(e) => setFormData({ ...formData, mainConcern: e.target.value })}
                  className="w-full p-4 rounded-md border border-ivory-200 text-sm focus:ring-1 focus:ring-forest-900 outline-none"
                  placeholder="Describe your symptoms or health goals (e.g., Joint pain for 6 months, fatty liver grade 1, digestive issues)..."
                />
              </div>
            </div>

            <div className="p-4 bg-sage-100/60 rounded-md border border-sage-300/60 flex items-start space-x-3 text-xs text-charcoal-800">
              <ShieldAlert className="w-4 h-4 text-forest-900 shrink-0 mt-0.5" />
              <span>
                <strong>Privacy Guarantee:</strong> Your medical details are handled strictly under clinical confidentiality standards and are reviewed solely by Vaidya Vaibhav Sharma.
              </span>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full gap-2 py-3.5 text-base disabled:opacity-60 disabled:pointer-events-none"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{loading ? 'Submitting Request...' : 'Confirm Consultation Request'}</span>
            </button>
          </form>
        )}
      </div>
    </main>
  );
}