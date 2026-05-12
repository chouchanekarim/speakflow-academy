'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Link from 'next/link';
import { Clock, BookOpen, ArrowRight, CheckCircle } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

const levelsMeta = [
  {
    emoji: '🌱',
    color: 'from-green-400 to-emerald-500',
    bgLight: 'bg-green-50 dark:bg-green-950/30',
    border: 'border-green-200 dark:border-green-800',
    progress: 85,
    href: '/courses/beginner',
    featured: false,
  },
  {
    emoji: '📈',
    color: 'from-blue-500 to-primary-600',
    bgLight: 'bg-blue-50 dark:bg-blue-950/30',
    border: 'border-blue-200 dark:border-blue-800',
    progress: 70,
    href: '/courses/intermediate',
    featured: true,
  },
  {
    emoji: '🚀',
    color: 'from-purple-500 to-violet-600',
    bgLight: 'bg-purple-50 dark:bg-purple-950/30',
    border: 'border-purple-200 dark:border-purple-800',
    progress: 55,
    href: '/courses/advanced',
    featured: false,
  },
];

export default function CourseLevelsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { t } = useLanguage();

  return (
    <section id="courses" className="section bg-white dark:bg-slate-950">
      <div className="container-custom" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="badge-purple mb-4 inline-block">{t.courses.badge}</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            {t.courses.title1}{' '}
            <span className="gradient-text">{t.courses.title2}</span>{' '}
            {t.courses.title3}
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            {t.courses.sub}
          </p>
        </motion.div>

        {/* Level cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {levelsMeta.map((meta, i) => {
            const lvl = t.courses.levels[i];
            if (!lvl) return null;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className={`relative rounded-3xl border-2 ${meta.border} ${meta.bgLight} p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${meta.featured ? 'ring-2 ring-primary-500 ring-offset-2' : ''}`}
              >
                {meta.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary-600 to-purple-600 text-white text-xs font-bold px-4 py-1.5 rounded-full">
                    {lvl.popular}
                  </div>
                )}

                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div className="text-4xl mb-2">{meta.emoji}</div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{lvl.level}</h3>
                    <span className={`inline-block mt-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-gradient-to-r ${meta.color} text-white`}>
                      {lvl.grade}
                    </span>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex gap-4 mb-5">
                  <div className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
                    <Clock className="w-4 h-4" />
                    {lvl.duration}
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
                    <BookOpen className="w-4 h-4" />
                    {lvl.lessons}
                  </div>
                </div>

                {/* Progress */}
                <div className="mb-6">
                  <div className="flex justify-between text-xs text-slate-400 dark:text-slate-500 mb-1.5">
                    <span>{lvl.completionRate}</span>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">{meta.progress}%</span>
                  </div>
                  <div className="progress-bar">
                    <motion.div
                      className="progress-fill"
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${meta.progress}%` } : {}}
                      transition={{ duration: 1.2, delay: 0.5 + i * 0.15 }}
                    />
                  </div>
                </div>

                {/* Topics */}
                <ul className="space-y-2 mb-8">
                  {lvl.topics.map((topic: string) => (
                    <li key={topic} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                      {topic}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href={meta.href}
                  className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold transition-all ${
                    meta.featured
                      ? 'bg-gradient-to-r from-primary-600 to-purple-600 text-white hover:shadow-lg hover:shadow-primary-500/30'
                      : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 hover:border-primary-400'
                  }`}
                >
                  {lvl.cta}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
