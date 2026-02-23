'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

export function About() {
  return (
    <section id="about" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-sky-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-16 mb-12 lg:mb-20">
          <div className="w-full">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-outfit text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 lg:mb-8 uppercase tracking-tight text-center lg:text-left"
            >
              About Us
            </motion.h2>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="h-px w-24 bg-sky-500 mb-4 lg:mb-8 mx-auto lg:mx-0"
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-xl md:text-2xl lg:text-3xl text-slate-300 font-light leading-snug text-center lg:text-left"
            >
              We enable ourselves to produce consistently high quality workmanship by <span className="text-sky-400 font-medium">investing heavily</span> in our working environment and tools.
            </motion.p>
          </div>

          <div className="w-full lg:w-auto flex flex-row justify-center lg:justify-end gap-8 lg:gap-12 pt-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col items-center lg:items-end"
            >
              <span className="font-outfit text-5xl md:text-6xl lg:text-7xl font-bold text-yellow-400 leading-none">415</span>
              <span className="text-slate-400 text-xs lg:text-sm uppercase tracking-wider mt-2 font-medium text-center lg:text-right">Satisfied<br/>Customers<br/>& Projects</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col items-center lg:items-end"
            >
              <span className="font-outfit text-5xl md:text-6xl lg:text-7xl font-bold text-yellow-400 leading-none">12</span>
              <span className="text-slate-400 text-xs lg:text-sm uppercase tracking-wider mt-2 font-medium text-center lg:text-right">Years<br/>on the<br/>market</span>
            </motion.div>
          </div>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative h-64 md:h-80 rounded-2xl overflow-hidden group"
          >
            <Image
              src="https://i0.wp.com/vipercardetailing.com/wp-content/uploads/2025/09/professional-car-detailing-with-an-auto-polisher-in-a-garage-setting.webp?fit=750%2C800&ssl=1"
              alt="Professional car polishing"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-transparent transition-colors duration-500" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative h-64 md:h-80 rounded-2xl overflow-hidden group"
          >
            <Image
              src="https://i0.wp.com/www.mad4detail.com/wp-content/uploads/2025/06/cropped-mold-mildew-removal.webp?fit=960%2C638&ssl=1"
              alt="Car interior cleaning"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-transparent transition-colors duration-500" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="relative h-64 md:h-80 rounded-2xl overflow-hidden group"
          >
            <Image
              src="https://deluxecarwash.com.au/wp-content/uploads/2025/07/car-5d5a9e4a-480ea6b7-7f94-44a7-a66c-28d5865abe66.jpg"
              alt="Exterior car detailing"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-transparent transition-colors duration-500" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
