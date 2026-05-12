'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Video, Brain, Mic, BookOpen, Trophy,
  Award, FileText, PlayCircle, MessageSquare,
  LayoutDashboard, Gamepad2, GraduationCap
} from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

const featureMeta = [
  { icon: Video, color: 'from-blue-500 to-cyan-500', badge: 'Popular' },
  { icon: Brain, color: 'from-purple-500 to-pink-500', badge: 'New' },
  { icon: Mic, color: 'from-rose-500 to-orange-500', badge: null },
  { icon: BookOpen, color: 'from-green-500 to-emerald-500', badge: null },
  { icon: Trophy, color: 'from-amber-500 to-yellow-500', badge: null },
  { icon: GraduationCap, color: 'from-red-500 to-rose-500', badge: 'Hot' },
  { icon: FileText, color: 'from-teal-500 to-cyan-500', badge: null },
  { icon: PlayCircle, color: 'from-violet-500 to-purple-500', badge: null },
  { icon: MessageSquare, color: 'from-sky-500 to-blue-500', badge: null },
  { icon: LayoutDashboard, color: 'from-fuchsia-500 to-purple-500', badge: null },
  { icon: Gamepad2, color: 'from-orange-500 to-red-500', badge: null },
  { icon: Award, color: 'from-indigo-500 to-blue-500', badge: null },
];

export default function FeaturesSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { t } = useLanguage();

  return (
    <section id="features" className="section bg-slate-50 dark:bg-slate-900">
      <div className="container-custom" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="badge-primary mb-4 inline-block">{t.features.badge}</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            {t.features.title1}{' '}
            <span className="gradient-text">{t.features.title2}</span>
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            {t.features.sub}
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {featureMeta.map((meta, i) => {
            const item = t.features.items[i];
            if (!item) return null;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="feature-card group relative"
              >
                {meta.badge && (
                  <span className={`absolute top-4 right-4 badge ${
                    meta.badge === 'New' ? 'badge-cyan' :
                    meta.badge === 'Hot' ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' :
                    'badge-primary'
                  } text-[10px]`}>
                    {meta.badge}
                  </span>
                )}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${meta.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <meta.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
