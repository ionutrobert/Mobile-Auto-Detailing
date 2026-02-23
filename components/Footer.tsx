'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { Facebook, Instagram, Youtube, ArrowRight } from 'lucide-react';
import Image from 'next/image';

export function Footer() {
  return (
    <footer className="bg-slate-950 pt-0 border-t border-white/10">
      {/* CTA Banner */}
      <div className="relative bg-sky-500 overflow-hidden">
        <div className="absolute inset-0">
          <Image 
            src="https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1920&q=80"
            alt="Yellow sports car"
            fill
            className="object-cover opacity-30 mix-blend-multiply"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-sky-500 via-sky-500/80 to-transparent" />
        </div>
        
        <div className="container mx-auto px-6 md:px-12 py-20 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="font-outfit text-5xl md:text-6xl font-bold text-white uppercase leading-none mb-4 tracking-tighter">
              Let&apos;s Your <br /> Car Shine
            </h2>
            <p className="text-sky-100 max-w-md">
              Book your premium mobile detailing service today and experience the ultimate in automotive care.
            </p>
          </div>
          
          <Link 
            href="#book"
            className="bg-yellow-400 hover:bg-yellow-300 text-slate-900 px-8 py-4 rounded-full font-bold uppercase tracking-wide transition-colors flex items-center gap-2 shrink-0"
          >
            More About Protection
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-6 md:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-8">
          
          {/* Brand */}
          <div className="flex flex-col items-start md:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <span className="font-outfit font-black text-2xl text-slate-950">MD</span>
              </div>
              <div className="flex flex-col">
                <span className="font-outfit font-bold text-xl text-white leading-none tracking-wider">MOBILE</span>
                <span className="text-xs text-slate-400 font-medium tracking-widest uppercase">Detailing</span>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Premium mobile auto detailing services bringing the shine directly to your driveway. We specialize in ceramic coatings, PPF, and paint correction.
            </p>
          </div>

          {/* Links 1 & 2 together on mobile */}
          <div className="grid grid-cols-2 gap-8 lg:hidden">
            <div>
              <h4 className="text-white font-outfit font-bold uppercase tracking-wider mb-6 text-center">Services</h4>
              <ul className="space-y-4 text-center">
                <li><Link href="#detailing" className="text-slate-400 hover:text-sky-400 text-sm transition-colors">New car detailing</Link></li>
                <li><Link href="#detailing" className="text-slate-400 hover:text-sky-400 text-sm transition-colors">Used car detailing</Link></li>
                <li><Link href="#protection" className="text-slate-400 hover:text-sky-400 text-sm transition-colors">GTechniq Protection</Link></li>
                <li><Link href="#protection" className="text-slate-400 hover:text-sky-400 text-sm transition-colors">Paint protection film</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-outfit font-bold uppercase tracking-wider mb-6 text-center">Company</h4>
              <ul className="space-y-4 text-center">
                <li><Link href="#mobile-service" className="text-slate-400 hover:text-sky-400 text-sm transition-colors">Mobile Service</Link></li>
                <li><Link href="#about" className="text-slate-400 hover:text-sky-400 text-sm transition-colors">About Us</Link></li>
                <li><Link href="#services" className="text-slate-400 hover:text-sky-400 text-sm transition-colors">Services</Link></li>
                <li><Link href="#contact" className="text-slate-400 hover:text-sky-400 text-sm transition-colors">Contact Us</Link></li>
              </ul>
            </div>
          </div>

          {/* Contact - Mobile Last */}
          <div className="lg:hidden">
            <h4 className="text-white font-outfit font-bold uppercase tracking-wider mb-6 text-center">Contact</h4>
            <ul className="space-y-4 text-center">
              <li className="text-slate-400 text-sm">
                <a href="tel:+4401634581560" className="hover:text-sky-400 transition-colors">+44 (0) 1634 581 560</a>
              </li>
              <li className="text-slate-400 text-sm">
                <a href="mailto:info@mobiledetailing.com" className="hover:text-sky-400 transition-colors">info@mobiledetailing.com</a>
              </li>
              <li className="text-slate-400 text-sm">
                Unit 12, Railway Street Industrial Park,<br />
                Gillingham, Kent ME7 1YQ
              </li>
            </ul>
          </div>

          {/* Links 1 - Desktop */}
          <div className="hidden lg:block">
            <h4 className="text-white font-outfit font-bold uppercase tracking-wider mb-6">Services</h4>
            <ul className="space-y-4">
              <li><Link href="#detailing" className="text-slate-400 hover:text-sky-400 text-sm transition-colors">New car detailing</Link></li>
              <li><Link href="#detailing" className="text-slate-400 hover:text-sky-400 text-sm transition-colors">Used car detailing</Link></li>
              <li><Link href="#protection" className="text-slate-400 hover:text-sky-400 text-sm transition-colors">GTechniq Protection</Link></li>
              <li><Link href="#protection" className="text-slate-400 hover:text-sky-400 text-sm transition-colors">Paint protection film</Link></li>
            </ul>
          </div>

          {/* Links 2 - Desktop */}
          <div className="hidden lg:block">
            <h4 className="text-white font-outfit font-bold uppercase tracking-wider mb-6">Company</h4>
            <ul className="space-y-4">
              <li><Link href="#mobile-service" className="text-slate-400 hover:text-sky-400 text-sm transition-colors">Mobile Service</Link></li>
              <li><Link href="#about" className="text-slate-400 hover:text-sky-400 text-sm transition-colors">About Us</Link></li>
              <li><Link href="#services" className="text-slate-400 hover:text-sky-400 text-sm transition-colors">Services</Link></li>
              <li><Link href="#contact" className="text-slate-400 hover:text-sky-400 text-sm transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact - Desktop */}
          <div className="hidden lg:block">
            <h4 className="text-white font-outfit font-bold uppercase tracking-wider mb-6">Contact</h4>
            <ul className="space-y-4 mb-8">
              <li className="text-slate-400 text-sm">
                <strong className="text-white block mb-1">Phone:</strong>
                <a href="tel:+4401634581560" className="hover:text-sky-400 transition-colors">+44 (0) 1634 581 560</a>
              </li>
              <li className="text-slate-400 text-sm">
                <strong className="text-white block mb-1">Email:</strong>
                <a href="mailto:info@mobiledetailing.com" className="hover:text-sky-400 transition-colors">info@mobiledetailing.com</a>
              </li>
              <li className="text-slate-400 text-sm">
                <strong className="text-white block mb-1">Address:</strong>
                Unit 12, Railway Street Industrial Park,<br />
                Gillingham, Kent ME7 1YQ
              </li>
            </ul>
            
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-sky-500 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-sky-500 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-sky-500 transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5 py-6">
        <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-xs">
            © {new Date().getFullYear()} Mobile Detailing Limited. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-slate-500 hover:text-white text-xs transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-slate-500 hover:text-white text-xs transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
