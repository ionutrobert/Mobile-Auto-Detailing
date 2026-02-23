'use client';

import { motion } from 'motion/react';
import { ArrowRight, Star, Calendar } from 'lucide-react';
import Image from 'next/image';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Parallax/Blur effect */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=1920&q=80"
          alt="Luxury car detailing"
          fill
          className="object-cover object-center scale-105 transition-transform duration-[20s] hover:scale-100"
          priority
          referrerPolicy="no-referrer"
        />
        {/* Cinematic dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/90 via-slate-950/50 to-slate-950" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center text-center mt-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-2 mb-8 bg-white/5 backdrop-blur-md border border-white/10 px-5 py-2.5 rounded-full"
        >
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} className="w-4 h-4 text-sky-400 fill-sky-400" />
            ))}
          </div>
          <span className="text-xs font-medium text-slate-200 uppercase tracking-widest ml-2">
            Premium Mobile Service
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-outfit text-5xl md:text-7xl lg:text-8xl font-black leading-[1.1] tracking-tight text-white mb-6 uppercase max-w-5xl"
        >
          We Bring The <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-600">
            Shine To You
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-slate-300 max-w-2xl mb-12 font-light leading-relaxed"
        >
          Experience the ultimate in automotive care without leaving your home. Expert ceramic coatings, paint correction, and meticulous detailing.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-6 w-full sm:w-auto"
        >
          <a
            href="#book"
            className="w-full sm:w-auto bg-sky-500 hover:bg-sky-400 text-white px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(14,165,233,0.4)] hover:shadow-[0_0_50px_rgba(14,165,233,0.6)] hover:-translate-y-1"
          >
            <Calendar className="w-5 h-5" />
            Book Appointment
          </a>
          <a
            href="#services"
            className="w-full sm:w-auto bg-transparent hover:bg-white/5 border border-white/20 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all flex items-center justify-center gap-2"
          >
            Explore Services
            <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-slate-400 uppercase tracking-widest font-medium">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-sky-500 to-transparent" />
      </motion.div>
    </section>
  );
}
