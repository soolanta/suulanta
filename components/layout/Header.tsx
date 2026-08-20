'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Phone, Calendar, ShieldCheck, Globe } from 'lucide-react';

const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'हिन्दी' },
  { code: 'gu', name: 'ગુજરાતી' },
  { code: 'bn', name: 'বাংলা' },
  { code: 'pa', name: 'ਪੰਜਾਬੀ' },
  { code: 'ta', name: 'தமிழ்' },
  { code: 'te', name: 'తెలుగు' },
  { code: 'mr', name: 'मराठी' },
  { code: 'ru', name: 'Русский' },
  { code: 'fr', name: 'Français' },
  { code: 'es', name: 'Español' },
  { code: 'ar', name: 'العربية', rtl: true },
  { code: 'ur', name: 'اردو', rtl: true },
];

export const Header: React.FC<{ currentLocale?: string }> = ({ currentLocale = 'en' }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-ivory-50/95 backdrop-blur-md border-b border-ivory-200">
      {/* Top Clinical Announcement Bar */}
      <div className="bg-forest-900 text-ivory-50 text-xs py-2 px-4">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-gold-400" />
            <span>Vaidya Vaibhav Sharma (BAMS) — Panchakarma Specialist | Aligarh</span>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <a href="tel:7838334096" className="flex items-center space-x-1 hover:text-gold-400 transition-colors">
              <Phone className="w-3 h-3" />
              <span>+91 78383 34096</span>
            </a>
            <span className="text-forest-700">|</span>
            <span>Surendra Nagar, Aligarh</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="container mx-auto px-4 py-3.5 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-forest-900 text-ivory-50 flex items-center justify-center font-serif font-bold text-xl border-2 border-gold-400">
            S
          </div>
          <div>
            <span className="block text-2xl font-serif font-bold text-forest-900 tracking-wide leading-none">
              SUULANTA
            </span>
            <span className="block text-[10px] font-sans text-forest-700 uppercase tracking-widest leading-tight mt-0.5">
              Ayurveda & Panchakarma Clinic
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-7 text-sm font-medium text-charcoal-800">
          <Link href="/about" className="hover:text-forest-900 transition-colors">About</Link>
          <Link href="/ayurveda" className="hover:text-forest-900 transition-colors">Ayurveda</Link>
          <Link href="/panchakarma" className="hover:text-forest-900 transition-colors">Panchakarma</Link>
          <Link href="/conditions" className="hover:text-forest-900 transition-colors">Health Concerns</Link>
          <Link href="/products" className="hover:text-forest-900 transition-colors">Products</Link>
          <Link href="/doctor" className="hover:text-forest-900 transition-colors">Doctor Profile</Link>
          <Link href="/blog" className="hover:text-forest-900 transition-colors">Blog</Link>
          <Link href="/contact" className="hover:text-forest-900 transition-colors">Contact</Link>
        </nav>

        {/* Right CTA Area & Language Picker */}
        <div className="hidden lg:flex items-center space-x-4">
          <div className="relative">
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="flex items-center space-x-1 text-xs font-semibold px-2.5 py-1.5 rounded border border-sage-300 text-forest-900 hover:bg-sage-100"
              aria-label="Select Language"
            >
              <Globe className="w-3.5 h-3.5 text-forest-700" />
              <span className="uppercase">{currentLocale}</span>
            </button>
            {langDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-ivory-200 rounded shadow-lg py-1 z-50 max-h-64 overflow-y-auto">
                {LANGUAGES.map((lang) => (
                  <Link
                    key={lang.code}
                    href={`/${lang.code}`}
                    onClick={() => setLangDropdownOpen(false)}
                    className="block px-4 py-1.5 text-xs text-charcoal-800 hover:bg-sage-100 hover:text-forest-900"
                  >
                    {lang.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/book-consultation"
            className="flex items-center space-x-2 bg-forest-900 text-ivory-50 px-5 py-2.5 rounded-md text-sm font-medium hover:bg-forest-800 transition-all shadow-sm"
          >
            <Calendar className="w-4 h-4 text-gold-400" />
            <span>Book Consultation</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-forest-900 hover:bg-sage-100 rounded"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-ivory-50 border-b border-ivory-200 px-6 pt-4 pb-6 space-y-4">
          <nav className="flex flex-col space-y-3 font-medium text-charcoal-800">
            <Link href="/about" onClick={() => setMobileMenuOpen(false)}>About SUULANTA</Link>
            <Link href="/ayurveda" onClick={() => setMobileMenuOpen(false)}>Ayurvedic Principles</Link>
            <Link href="/panchakarma" onClick={() => setMobileMenuOpen(false)}>Panchakarma Therapies</Link>
            <Link href="/conditions" onClick={() => setMobileMenuOpen(false)}>Health Concerns</Link>
            <Link href="/products" onClick={() => setMobileMenuOpen(false)}>Herbal Products</Link>
            <Link href="/doctor" onClick={() => setMobileMenuOpen(false)}>Meet Vaidya Vaibhav</Link>
            <Link href="/blog" onClick={() => setMobileMenuOpen(false)}>Educational Articles</Link>
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>Clinic Details</Link>
          </nav>
          <div className="pt-4 border-t border-ivory-200 flex flex-col space-y-3">
            <Link
              href="/book-consultation"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center bg-forest-900 text-ivory-50 py-3 rounded-md font-medium text-sm"
            >
              Book Consultation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};