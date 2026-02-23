'use client';

import { motion } from 'motion/react';
import { Shield, Sparkles, ArrowRight } from 'lucide-react';
import Image from 'next/image';

export function Services() {
  return (
    <section id="services" className="bg-slate-950 text-white py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Protection Section */}
        <div id="protection" className="mb-32">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-outfit text-4xl md:text-5xl lg:text-6xl font-bold uppercase mb-16 border-b border-white/10 pb-8 tracking-tight"
          >
            Protection
          </motion.h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Text Content */}
            <div className="lg:col-span-4 flex flex-col justify-center">
              <motion.h3 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-sky-400 font-semibold text-sm uppercase tracking-[0.2em] mb-4 leading-relaxed"
              >
                Your car&apos;s condition can<br/>deteriorate over time...
              </motion.h3>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="text-slate-400 text-sm leading-loose mb-8 font-light"
              >
                ...because it is at constant risk of harm from a wide range of environmental factors. However, there are things we can do to limit, or eliminate those risks entirely.
              </motion.p>
              <motion.a
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                href="#book"
                className="inline-flex items-center gap-2 text-white text-sm font-medium hover:text-sky-400 transition-colors uppercase tracking-wider"
              >
                More about protection <ArrowRight className="w-4 h-4" />
              </motion.a>
            </div>
            
            {/* Visual Content */}
            <div className="lg:col-span-8 relative min-h-[500px] rounded-3xl overflow-hidden bg-slate-900/50 border border-white/5 flex items-center justify-center p-6 md:p-12">
              {/* Abstract Car Background */}
              <div className="absolute inset-0 opacity-40 mix-blend-screen">
                <Image 
                  src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=80"
                  alt="Car Protection"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-transparent to-slate-950" />
              </div>
              
              {/* Clean Modern Cards */}
              <div className="relative z-10 w-full grid grid-cols-1 sm:grid-cols-2 gap-6">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="bg-slate-950/80 backdrop-blur-xl border border-white/10 p-8 hover:border-sky-500/50 transition-colors group"
                >
                  <Shield className="w-8 h-8 text-sky-400 mb-6" />
                  <h4 className="text-xl font-outfit font-bold mb-3 text-white group-hover:text-sky-400 transition-colors">Ceramic Nano Coatings</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Forming a permanent bond with your paintwork, offering ultimate gloss and hydrophobic properties lasting up to 5 years.
                  </p>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                  className="bg-slate-950/80 backdrop-blur-xl border border-white/10 p-8 hover:border-sky-500/50 transition-colors group sm:translate-y-12"
                >
                  <Sparkles className="w-8 h-8 text-sky-400 mb-6" />
                  <h4 className="text-xl font-outfit font-bold mb-3 text-white group-hover:text-sky-400 transition-colors">Paint Protection Film</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    A virtually invisible, self-healing urethane film that protects your vehicle&apos;s high-impact areas from rock chips and scratches.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailing Section */}
        <div id="detailing" className="mb-32">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-outfit text-4xl md:text-5xl lg:text-6xl font-bold uppercase mb-16 border-b border-white/10 pb-8 tracking-tight"
          >
            Detailing
          </motion.h2>
          
          <div className="flex flex-col lg:flex-row-reverse gap-12">
            <div className="w-full lg:w-1/3 flex flex-col justify-center">
              <motion.h3 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-sky-400 font-semibold text-sm uppercase tracking-[0.2em] mb-4 leading-relaxed"
              >
                From daily drivers to exotic supercars
              </motion.h3>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="text-slate-400 text-sm leading-loose mb-8 font-light"
              >
                Every vehicle deserves the royal treatment. Our expert detailers use only premium products and precision techniques to restore your car&apos;s interior and exterior to showroom condition.
              </motion.p>
              
              <motion.a
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                href="#book"
                className="inline-flex items-center gap-2 text-white text-sm font-medium hover:text-sky-400 transition-colors uppercase tracking-wider"
              >
                View packages <ArrowRight className="w-4 h-4" />
              </motion.a>
            </div>
            
            <div className="w-full lg:w-2/3 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { title: 'Paint Correction', subtitle: 'Remove swirl marks & scratches', img: 'https://lakelandceramiccoating.com/wp-content/uploads/2025/10/two-step-Paint-Correction.png' },
                { title: 'Interior Detail', subtitle: 'Deep clean & conditioning', img: 'https://ocaladetailing.com/wp-content/uploads/2025/12/Car-Interior-Cleaning-and-Dashboard-Sanitization-Service.jpg' },
                { title: 'Engine Bay', subtitle: 'Steam clean & dress', img: 'https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/yg6jE7Yt0zu69z8gaLC0/media/675becdc109525b78e5aba79.png' }
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + (i * 0.1) }}
                  className="relative h-64 rounded-2xl overflow-hidden group border border-white/5"
                >
                  <Image 
                    src={item.img}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6">
                    <h4 className="text-white font-outfit font-bold text-xl">{item.title}</h4>
                    <p className="text-slate-300 text-xs mt-1">{item.subtitle}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Service Section */}
        <div id="mobile-service" className="relative rounded-3xl overflow-hidden border border-white/10">
          <Image 
            src="https://images.squarespace-cdn.com/content/v1/6426f621f73ca365d42b6bc7/f03c43ab-7d03-4b0a-8f2c-59902207dfa6/Raleigh+car+detailing+raleigh+auto+detailing+mobile+auto+detailing+raleigh+nc.jpg"
            alt="Professional car detailing workshop"
            fill
            className="object-cover opacity-30 mix-blend-luminosity"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
          
          <div className="relative z-10 p-8 md:p-16 flex flex-col lg:flex-row items-center justify-center gap-12">
            <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="font-outfit text-4xl md:text-5xl font-bold uppercase mb-6 tracking-tight"
              >
                We Come To You
              </motion.h2>
              <motion.h3 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-yellow-400 font-bold text-2xl md:text-3xl mb-6"
              >
                Premium Mobile Detailing
              </motion.h3>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="text-slate-300 leading-relaxed mb-8 font-light"
              >
                No need to drive to a shop - we bring all our professional equipment and premium products directly to your location. Whether it&apos;s your home, office, or anywhere convenient, we&apos;ll transform your vehicle without disrupting your schedule.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="hidden lg:flex flex-wrap gap-8"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-sky-500/20 flex items-center justify-center">
                    <span className="text-sky-400 font-bold">✓</span>
                  </div>
                  <span className="text-slate-300 text-sm">Fully Insured</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-sky-500/20 flex items-center justify-center">
                    <span className="text-sky-400 font-bold">✓</span>
                  </div>
                  <span className="text-slate-300 text-sm">Premium Products</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-sky-500/20 flex items-center justify-center">
                    <span className="text-sky-400 font-bold">✓</span>
                  </div>
                  <span className="text-slate-300 text-sm">Professional Equipment</span>
                </div>
              </motion.div>
            </div>
            
            <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="bg-slate-950/60 backdrop-blur-xl border border-white/10 p-8 rounded-2xl max-w-sm w-full hidden lg:block"
              >
                <div className="relative h-48 rounded-xl overflow-hidden mb-6">
                  <Image 
                    src="https://lakelandceramiccoating.com/wp-content/uploads/2025/02/Auto-Detailing.jpg"
                    alt="Mobile detailing service"
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h4 className="font-outfit font-bold text-xl mb-1">Service Areas</h4>
                <p className="text-slate-400 text-sm font-light mb-4">Greater London & Surrounding Areas</p>
                <h4 className="font-outfit font-bold text-xl mb-1">Response Time</h4>
                <p className="text-slate-400 text-sm font-light">Within 48 hours of enquiry</p>
              </motion.div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
