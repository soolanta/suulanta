'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, Calendar, ShieldCheck, Globe, ChevronDown } from 'lucide-react';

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

const NAV_ITEMS = [
  { href: '/about', label: 'About', mobileLabel: 'About SUULANTA' },
  { href: '/ayurveda', label: 'Ayurveda', mobileLabel: 'Ayurvedic Principles' },
  { href: '/panchakarma', label: 'Panchakarma', mobileLabel: 'Panchakarma Therapies' },
  { href: '/conditions', label: 'Health Concerns', mobileLabel: 'Health Concerns' },
  { href: '/products', label: 'Products', mobileLabel: 'Herbal Products' },
  { href: '/doctor', label: 'Doctor Profile', mobileLabel: 'Meet Vaidya Vaibhav' },
  { href: '/blog', label: 'Blog', mobileLabel: 'Educational Articles' },
  { href: '/contact', label: 'Contact', mobileLabel: 'Clinic Details' },
];

export const Header: React.FC<{ currentLocale?: string }> = ({ currentLocale = 'en' }) => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  const localePrefix = `/${currentLocale}`;
  const withLocale = (path: string) => (path === '/' ? localePrefix : `${localePrefix}${path}`);

  const isActive = (path: string) => {
    const target = withLocale(path);
    return pathname === target || pathname.startsWith(`${target}/`);
  };

  useEffect(() => {
    setMobileMenuOpen(false);
    setLangDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangDropdownOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLangDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-ivory-50/95 backdrop-blur-md border-b border-ivory-200 transition-shadow duration-200">
      {/* Top Clinical Announcement Bar */}
      <div className="bg-forest-900 text-ivory-50 text-xs py-2 px-4">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-gold-400 shrink-0" />
            <span>Vaidya Vaibhav Sharma (BAMS) — Panchakarma Specialist | Aligarh</span>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <a href="tel:7838334096" className="flex items-center space-x-1 hover:text-gold-400 transition-colors duration-200">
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
        <Link href={withLocale('/')} className="group flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-forest-900 text-ivory-50 flex items-center justify-center font-serif font-bold text-xl border-2 border-gold-400 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
            S
          </div>
          <div>
            <span className="block text-2xl font-serif font-bold text-forest-900 tracking-wide leading-none transition-colors duration-200 group-hover:text-forest-700">
              SUULANTA
            </span>
            <span className="block text-[10px] font-sans text-forest-700 uppercase tracking-widest leading-tight mt-0.5">
              Ayurveda & Panchakarma Clinic
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-6 text-sm font-medium text-charcoal-800">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={withLocale(item.href)}
                className={`relative py-1 transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:rounded-full after:bg-gold-500 after:origin-left after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  active
                    ? 'text-forest-900 font-semibold after:scale-x-100'
                    : 'hover:text-forest-900 after:scale-x-0 hover:after:scale-x-100'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA Area & Language Picker */}
        <div className="hidden lg:flex items-center space-x-4">
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setLangDropdownOpen((prev) => !prev)}
              aria-expanded={langDropdownOpen}
              aria-label="Select Language"
              className="flex items-center space-x-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-md border border-sage-300 text-forest-900 bg-white/80 hover:bg-sage-100 hover:border-sage-500 transition-all duration-200 active:scale-[0.97]"
            >
              <Globe className="w-3.5 h-3.5 text-forest-700" />
              <span className="uppercase">{currentLocale}</span>
              <ChevronDown
                className={`w-3 h-3 text-forest-700 transition-transform duration-200 ${
                  langDropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            <div
              className={`absolute right-0 mt-2 w-48 bg-white border border-ivory-200 rounded-lg shadow-hover py-1.5 z-50 max-h-64 overflow-y-auto origin-top-right transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                langDropdownOpen
                  ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
                  : 'opacity-0 scale-95 -translate-y-1.5 pointer-events-none'
              }`}
            >
              {LANGUAGES.map((lang) => (
                <Link
                  key={lang.code}
                  href={`/${lang.code}`}
                  onClick={() => setLangDropdownOpen(false)}
                  className={`block px-4 py-1.5 text-xs transition-colors duration-150 ${
                    lang.code === currentLocale
                      ? 'bg-sage-100 font-semibold text-forest-900'
                      : 'text-charcoal-800 hover:bg-sage-100/70 hover:text-forest-900'
                  }`}
                >
                  {lang.name}
                </Link>
              ))}
            </div>
          </div>

          <Link
            href={withLocale('/book-consultation')}
            className="btn-primary space-x-2 px-5 py-2.5 text-sm"
          >
            <Calendar className="w-4 h-4 text-gold-400" />
            <span>Book Consultation</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="lg:hidden p-2 text-forest-900 hover:bg-sage-100 rounded-md transition-all duration-200 active:scale-95"
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Navigation (smooth grid-row collapse) */}
      <div
        className={`lg:hidden grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mobileMenuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none'
        }`}
      >
        <div className="overflow-hidden bg-ivory-50 border-b border-ivory-200">
          <div className="px-6 pt-4 pb-6 space-y-4">
            <nav className="flex flex-col space-y-1 font-medium text-charcoal-800">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={withLocale(item.href)}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`rounded-md px-3 py-2 text-sm transition-colors duration-150 ${
                      active
                        ? 'bg-sage-100 text-forest-900 font-semibold'
                        : 'hover:bg-sage-100/70 hover:text-forest-900'
                    }`}
                  >
                    {item.mobileLabel}
                  </Link>
                );
              })}
            </nav>
            <div className="pt-4 border-t border-ivory-200 flex flex-col space-y-3">
              <Link
                href={withLocale('/book-consultation')}
                onClick={() => setMobileMenuOpen(false)}
                className="btn-primary w-full py-3 text-sm"
              >
                Book Consultation
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
