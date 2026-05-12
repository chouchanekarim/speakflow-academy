'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Video, Users, Clock, Bell, Calendar, ChevronRight } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

const upcomingSessions = [
  {
    id: 1,
    title: 'IELTS Speaking Masterclass',
    teacher: 'Sarah Johnson',
    avatar: '👩‍🏫',
    nationality: '🇬🇧',
    time: '10:00 AM',
    date: 'Today',
    duration: '60 min',
    students: 28,
    max: 30,
    category: 'IELTS',
    color: 'from-blue-500 to-cyan-500',
    live: true,
  },
  {
    id: 2,
    title: 'Business English Conversations',
    teacher: 'Michael Chen',
    avatar: '👨‍💼',
    nationality: '🇺🇸',
    time: '2:00 PM',
    date: 'Today',
    duration: '45 min',
    students: 15,
    max: 25,
    category: 'Business',
    color: 'from-purple-500 to-violet-600',
    live: false,
  },
  {
    id: 3,
    title: 'Pronunciation Power Hour',
    teacher: 'Emma Williams',
    avatar: '👩‍🎤',
    nationality: '🇦🇺',
    time: '6:00 PM',
    date: 'Today',
    duration: '60 min',
    students: 42,
    max: 50,
    category: 'Speaking',
    color: 'from-rose-500 to-pink-600',
    live: false,
  },
  {
    id: 4,
    title: "Grammar Clinic: Conditionals",
    teacher: "James O'Brien",
    avatar: '👨‍🏫',
    nationality: '🇨🇦',
    time: '9:00 AM',
    date: 'Tomorrow',
    duration: '45 min',
    students: 8,
    max: 30,
    category: 'Grammar',
    color: 'from-green-500 to-emerald-600',
    live: false,
  },
];

const liveFeatureMeta = [
  { icon: Video },
  { icon: Bell },
  { icon: Calendar },
  { icon: Users },
];

function CountdownTimer() {
  return (
    <div className="flex items-center gap-1 text-xs font-mono">
      <div className="bg-slate-900 dark:bg-slate-700 text-cyan-400 px-2 py-1 rounded font-bold">04</div>
      <span className="text-slate-400">:</span>
      <div className="bg-slate-900 dark:bg-slate-700 text-cyan-400 px-2 py-1 rounded font-bold">23</div>
      <span className="text-slate-400">:</span>
      <div className="bg-slate-900 dark:bg-slate-700 text-cyan-400 px-2 py-1 rounded font-bold">11</div>
    </div>
  );
}

export default function LiveClassesSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { t } = useLanguage();

  return (
    <section id="live-classes" className="section bg-slate-50 dark:bg-slate-900">
      <div className="container-custom" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="badge-cyan mb-4 inline-block">{t.live.badge}</span>
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-5">
              {t.live.title1}{' '}
              <span className="gradient-text">{t.live.title2}</span>
            </h2>
            <p className="text-lg text-slate-500 dark:text-slate-400 mb-8 leading-relaxed">
              {t.live.sub}
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {liveFeatureMeta.map(({ icon: Icon }, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                  <div className="w-9 h-9 rounded-lg bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-slate-900 dark:text-white">{t.live.features[i]}</div>
                    <div className="text-xs text-slate-400">{t.live.featuresDesc[i]}</div>
                  </div>
                </div>
              ))}
            </div>

            <button className="btn-primary">
              {t.live.browseAll}
              <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>

          {/* Right: schedule */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-slate-900 dark:text-white">{t.live.upcoming}</h3>
              <CountdownTimer />
            </div>

            {upcomingSessions.map((session, i) => (
              <motion.div
                key={session.id}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="relative bg-white dark:bg-slate-800 rounded-2xl p-4 border border-slate-100 dark:border-slate-700 hover:shadow-md transition-all group"
              >
                {session.live && (
                  <div className="absolute top-3 right-3 flex items-center gap-1 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                    LIVE
                  </div>
                )}
                <div className="flex items-start gap-3">
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${session.color} flex items-center justify-center text-xl flex-shrink-0`}>
                    {session.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-slate-900 dark:text-white text-sm truncate">{session.title}</h4>
                    <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      <span>{session.nationality}</span>
                      <span>{session.teacher}</span>
                    </div>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="flex items-center gap-1 text-xs text-slate-400">
                        <Clock className="w-3 h-3" />
                        {session.date} · {session.time} · {session.duration}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-1.5">
                        <div className="flex -space-x-1">
                          {[...Array(3)].map((_, j) => (
                            <div key={j} className={`w-5 h-5 rounded-full bg-gradient-to-br ${session.color} border-2 border-white dark:border-slate-800 text-[8px] flex items-center justify-center text-white font-bold`}>
                              {['A','B','C'][j]}
                            </div>
                          ))}
                        </div>
                        <span className="text-xs text-slate-400">{session.students}/{session.max} joined</span>
                      </div>
                      <button className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-all ${
                        session.live
                          ? 'bg-red-500 text-white hover:bg-red-600'
                          : 'bg-primary-50 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400 hover:bg-primary-100'
                      }`}>
                        {session.live ? `▶ ${t.live.join}` : t.live.reserve}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
