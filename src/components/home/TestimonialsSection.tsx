'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

const testimonials = [
  {
    id: 1,
    name: 'Amira Hassan',
    country: 'Egypt',
    flag: '🇪🇬',
    avatar: 'AH',
    role: 'IELTS Student',
    before: 'Band 5.5',
    after: 'Band 8.0',
    duration: '4 months',
    quote: "I went from band 5.5 to 8.0 in just 4 months! ARIA corrected my speaking mistakes daily, and the live classes with Sarah gave me the confidence I never had. SpeakFlow completely transformed my English.",
    rating: 5,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 2,
    name: 'Carlos Mendez',
    country: 'Mexico',
    flag: '🇲🇽',
    avatar: 'CM',
    role: 'Business English',
    before: 'Intermediate',
    after: 'Fluent',
    duration: '6 months',
    quote: "My job required me to present in English to international clients. After 6 months with SpeakFlow, I gave my first full presentation in English and got a standing ovation. Best investment I ever made.",
    rating: 5,
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 3,
    name: 'Yuki Tanaka',
    country: 'Japan',
    flag: '🇯🇵',
    avatar: 'YT',
    role: 'Pronunciation Focus',
    before: 'Heavy accent',
    after: 'Clear & confident',
    duration: '3 months',
    quote: "Pronunciation was always my biggest challenge. The AI pronunciation coach caught mistakes I never even noticed. After 3 months I can have natural conversations without people asking me to repeat myself!",
    rating: 5,
    color: 'from-rose-500 to-orange-500',
  },
  {
    id: 4,
    name: 'Fatima Al-Rashidi',
    country: 'Saudi Arabia',
    flag: '🇸🇦',
    avatar: 'FA',
    role: 'University Prep',
    before: 'A2 Level',
    after: 'C1 Level',
    duration: '8 months',
    quote: "I needed C1 English to get into my dream university in Canada. SpeakFlow's IELTS prep and grammar lessons were exactly what I needed. I passed with IELTS 7.5 and got accepted to the University of Toronto!",
    rating: 5,
    color: 'from-green-500 to-teal-500',
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { t } = useLanguage();

  const prev = () => setActive((a) => (a === 0 ? testimonials.length - 1 : a - 1));
  const next = () => setActive((a) => (a === testimonials.length - 1 ? 0 : a + 1));
  const item = testimonials[active];

  return (
    <section className="section bg-white dark:bg-slate-950">
      <div className="container-custom" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="badge-primary mb-4 inline-block">{t.testimonials.badge}</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            {t.testimonials.title1}{' '}
            <span className="gradient-text">{t.testimonials.title2}</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg max-w-xl mx-auto">
            {t.testimonials.sub}
          </p>
        </motion.div>

        {/* Main testimonial */}
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="bg-slate-50 dark:bg-slate-900 rounded-3xl p-8 md:p-12 border border-slate-100 dark:border-slate-800"
            >
              <div className="grid md:grid-cols-3 gap-8 items-start">
                {/* Left: profile + stats */}
                <div className="text-center md:text-left">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-2xl font-bold text-white mx-auto md:mx-0 mb-4 shadow-lg`}>
                    {item.avatar}
                  </div>
                  <h3 className="font-bold text-xl text-slate-900 dark:text-white">{item.name}</h3>
                  <div className="flex items-center justify-center md:justify-start gap-1 text-sm text-slate-500 dark:text-slate-400 mt-1 mb-4">
                    <span>{item.flag}</span>
                    <span>{item.country}</span>
                    <span>·</span>
                    <span>{item.role}</span>
                  </div>
                  <div className="flex justify-center md:justify-start mb-3">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  {/* Before/after */}
                  <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-100 dark:border-slate-700">
                    <div className="text-xs text-slate-400 mb-2 font-medium uppercase tracking-wide">{t.testimonials.progress}</div>
                    <div className="flex items-center gap-2 text-sm mb-1">
                      <span className="text-red-400 font-medium">{item.before}</span>
                      <span className="text-slate-300 dark:text-slate-600">→</span>
                      <span className="text-green-500 font-bold">{item.after}</span>
                    </div>
                    <div className="text-xs text-slate-400">In {item.duration}</div>
                  </div>
                </div>

                {/* Right: quote */}
                <div className="md:col-span-2">
                  <Quote className="w-10 h-10 text-primary-200 dark:text-primary-800 mb-4" />
                  <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed italic mb-6">
                    "{item.quote}"
                  </p>
                  {/* Video placeholder */}
                  <div className={`relative rounded-2xl overflow-hidden h-40 bg-gradient-to-br ${item.color} flex items-center justify-center cursor-pointer group`}>
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />
                    <div className="relative w-14 h-14 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                      <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1" />
                    </div>
                    <div className="absolute bottom-4 left-4 text-white text-sm font-medium">
                      {t.testimonials.watchStory.replace('%name%', item.name)}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button onClick={prev} className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:border-primary-400 hover:text-primary-600 transition-all">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`rounded-full transition-all ${i === active ? 'w-6 h-2 bg-primary-600' : 'w-2 h-2 bg-slate-300 dark:bg-slate-700'}`}
                />
              ))}
            </div>
            <button onClick={next} className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:border-primary-400 hover:text-primary-600 transition-all">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
