'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import Image from 'next/image';

const testimonials = [
  {
    id: 1,
    name: 'James Wilson',
    car: 'Range Rover Sport',
    text: 'My Range Rover had years of swirl marks and holograms from poor washing techniques. The paint correction service removed every single defect - the finish is absolutely mirror-like. Couldn\'t recommend these guys enough.',
    image: 'https://c1.wallpaperflare.com/preview/374/858/379/range-rover-car-truck-range.jpg',
  },
  {
    id: 2,
    name: 'Emma Roberts',
    car: 'BMW X5',
    text: 'The ceramic coating on my X5 is incredible. Water beads off instantly and washing the car takes half the time. Worth every penny for the protection and the shine that lasts all year round.',
    image: 'https://mycarwash2go.com/wp-content/uploads/2023/09/pexels-mihis-alex-21011-1024x710.jpg',
  },
  {
    id: 3,
    name: 'David Chang',
    car: 'Audi RS3',
    text: 'Had the PPF protective film applied before a track day and it saved my front bumper from stone chips. The team was professional, the fitment was perfect, and my car looks factory-fresh months later.',
    image: 'https://www.thefoat.com/pics/ride_photo_1651178448dffa9a62105.jpg',
  }
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="bg-slate-900 py-24 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-outfit text-4xl md:text-5xl font-bold text-white uppercase mb-16 text-center lg:text-left"
        >
          What Customers Say
        </motion.h2>

        <div className="relative bg-slate-950 rounded-3xl overflow-hidden border border-white/10 flex flex-col lg:flex-row min-h-[500px]">
          
          {/* Content Side */}
          <div className="w-full lg:w-1/2 p-8 md:p-16 flex flex-col justify-center relative z-10">
            <Quote className="w-12 h-12 text-white/10 absolute top-8 left-8" />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col h-full justify-center"
              >
                <div className="mb-8">
                  <span className="text-sky-400 font-bold tracking-widest uppercase text-sm">{testimonials[currentIndex].car}</span>
                  <h3 className="text-3xl font-outfit font-bold text-white mt-2">{testimonials[currentIndex].name}</h3>
                </div>
                
                <p className="text-slate-300 text-lg leading-relaxed font-light italic">
                  &quot;{testimonials[currentIndex].text}&quot;
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="flex items-center gap-4 mt-12">
              <button 
                onClick={prev}
                className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 hover:border-white/40 transition-all"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={next}
                className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 hover:border-white/40 transition-all"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Image Side */}
          <div className="w-full lg:w-1/2 relative h-[400px] lg:h-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7 }}
                className="absolute inset-0"
              >
                <Image 
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-transparent to-transparent hidden lg:block" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent lg:hidden" />
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
