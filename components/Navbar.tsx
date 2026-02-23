'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import Link from 'next/link';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Protection', href: '#protection' },
    { name: 'Mobile Service', href: '#mobile-service' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-slate-950/80 backdrop-blur-lg border-b border-white/10 py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 z-50 group">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center group-hover:bg-sky-100 transition-colors shadow-[0_0_15px_rgba(255,255,255,0.2)]">
            <span className="font-outfit font-black text-xl text-slate-950">MD</span>
          </div>
          <div className="flex flex-col">
            <span className="font-outfit font-bold text-xl leading-none tracking-widest text-white uppercase">Mobile</span>
            <span className="text-[10px] text-sky-400 font-semibold tracking-[0.3em] uppercase mt-1">Detailing</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-6">
          <a href="tel:+1234567890" className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors">
            <Phone className="w-4 h-4 text-sky-500" />
            <span>+1 (234) 567-890</span>
          </a>
          <Link
            href="#book"
            className="bg-yellow-400 hover:bg-yellow-500 text-slate-950 px-6 py-2.5 rounded-full font-semibold text-sm transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(234,179,8,0.3)] hover:shadow-[0_0_30px_rgba(234,179,8,0.5)]"
          >
            <Calendar className="w-4 h-4" />
            BOOK NOW
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden z-50 text-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Mobile Nav */}
        <div
          className={`fixed inset-0 bg-slate-950 z-40 lg:hidden transition-transform duration-300 flex flex-col items-center justify-center gap-8 ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-2xl font-outfit font-semibold text-white hover:text-sky-400 transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="flex flex-col items-center gap-6 mt-8">
            <a href="tel:+1234567890" className="flex items-center gap-2 text-lg font-medium text-slate-300">
              <Phone className="w-5 h-5 text-sky-500" />
              <span>+1 (234) 567-890</span>
            </a>
            <Link
              href="#book"
              onClick={() => setIsMobileMenuOpen(false)}
              className="bg-yellow-400 text-slate-950 px-8 py-3 rounded-full font-bold text-lg flex items-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              BOOK APPOINTMENT
            </Link>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
