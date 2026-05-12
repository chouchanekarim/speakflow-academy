'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Link from 'next/link';
import { Star, Play, Calendar } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

const teachers = [
  {
    id: 1,
    name: 'Sarah Johnson',
    nationality: 'British',
    flag: '🇬🇧',
    avatar: '👩‍🏫',
    rating: 4.98,
    students: 3200,
    expertise: ['IELTS', 'Pronunciation', 'Academic English'],
    accent: 'RP British',
    color: 'from-blue-500 to-cyan-500',
    years: 8,
  },
  {
    id: 2,
    name: 'Michael Chen',
    nationality: 'American',
    flag: '🇺🇸',
    avatar: '👨‍💼',
    rating: 4.95,
    students: 2800,
    expertise: ['Business English', 'Presentations', 'Job Interviews'],
    accent: 'American Neutral',
    color: 'from-purple-500 to-violet-600',
    years: 10,
  },
  {
    id: 3,
    name: 'Emma Williams',
    nationality: 'Australian',
    flag: '🇦🇺',
    avatar: '👩‍🎤',
    rating: 4.97,
    students: 2100,
    expertise: ['Conversation', 'Pronunciation', 'Beginners'],
    accent: 'Australian',
    color: 'from-rose-500 to-pink-600',
    years: 6,
  },
  {
    id: 4,
    name: "James O'Brien",
    nationality: 'Canadian',
    flag: '🇨🇦',
    avatar: '👨‍🏫',
    rating: 4.96,
    students: 1900,
    expertise: ['Grammar', 'Writing', 'TOEFL'],
    accent: 'Canadian',
    color: 'from-green-500 to-emerald-600',
    years: 12,
  },
];

export default function TeachersSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { t } = useLanguage();

  return (
    <section id="teachers" className="section bg-white dark:bg-slate-950">
      <div className="container-custom" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="badge-cyan mb-4 inline-block">{t.teachers.badge}</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            {t.teachers.title1}{' '}
            <span className="gradient-text">{t.teachers.title2}</span>
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            {t.teachers.sub}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teachers.map((teacher, i) => (
            <motion.div
              key={teacher.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
            >
              {/* Cover */}
              <div className={`h-32 bg-gradient-to-br ${teacher.color} flex items-center justify-center relative`}>
                <span className="text-6xl">{teacher.avatar}</span>
                <button className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors opacity-0 group-hover:opacity-100">
                  <Play className="w-4 h-4 ml-0.5" />
                </button>
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white">{teacher.name}</h3>
                    <div className="flex items-center gap-1 text-xs text-slate-400 mt-0.5">
                      <span>{teacher.flag}</span>
                      <span>{teacher.nationality}</span>
                      <span>·</span>
                      <span>{teacher.accent}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-yellow-400 fill-current" />
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{teacher.rating}</span>
                  </div>
                </div>

                <div className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                  {teacher.students.toLocaleString('en-US')} {t.teachers.students} · {teacher.years} {t.teachers.years}
                </div>

                <div className="flex flex-wrap gap-1 mb-4">
                  {teacher.expertise.map((e) => (
                    <span key={e} className="badge-primary text-[10px] py-0.5">{e}</span>
                  ))}
                </div>

                <Link
                  href={`/teacher/${teacher.id}`}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-semibold hover:bg-primary-100 dark:hover:bg-primary-900/50 transition-colors"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  {t.teachers.book}
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-10"
        >
          <Link href="/teachers" className="btn-secondary">{t.teachers.viewAll}</Link>
        </motion.div>
      </div>
    </section>
  );
}
