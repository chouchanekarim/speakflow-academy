'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Play, Star, Users, Globe, Zap, CheckCircle, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

const floatingCards = [
  { icon: '🎯', title: 'IELTS Score', value: '8.5', color: 'from-blue-500 to-cyan-500', delay: 0 },
  { icon: '🤖', title: 'AI Feedback', value: 'Instant', color: 'from-purple-500 to-pink-500', delay: 0.2 },
  { icon: '🔥', title: 'Day Streak', value: '47 Days', color: 'from-orange-500 to-red-500', delay: 0.4 },
  { icon: '⭐', title: 'Satisfaction', value: '95%', color: 'from-yellow-500 to-orange-500', delay: 0.6 },
];

export default function HeroSection() {
  const { t } = useLanguage();

  const trustBadges = [
    { icon: Users, value: '100K+', label: t.hero.trust.students },
    { icon: Globe, value: '50+', label: t.hero.trust.countries },
    { icon: Star, value: '4.9/5', label: t.hero.trust.rating },
    { icon: Zap, value: '24/7', label: t.hero.trust.ai },
  ];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 pt-20">
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="blob-1 absolute top-1/4 -left-32 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl" />
        <div className="blob-2 absolute top-1/3 right-0 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl" />
        <div className="blob-3 absolute bottom-1/4 left-1/3 w-72 h-72 bg-cyan-500/15 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center py-16">
          {/* Left content */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-sm text-cyan-300 font-medium mb-6"
            >
              <Zap className="w-4 h-4" />
              {t.hero.badge}
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6"
            >
              {t.hero.h1a}{' '}
              <span className="bg-gradient-to-r from-primary-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                {t.hero.h1b}
              </span>
              <br />{t.hero.h1c}{' '}
              <span className="bg-gradient-to-r from-cyan-400 to-primary-400 bg-clip-text text-transparent">
                {t.hero.h1d}
              </span>
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg text-slate-300 leading-relaxed mb-8 max-w-lg"
            >
              {t.hero.sub}
            </motion.p>

            {/* Feature list */}
            <motion.ul
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col gap-2 mb-8"
            >
              {[t.hero.f1, t.hero.f2, t.hero.f3].map((item) => (
                <li key={item} className="flex items-center gap-2 text-slate-300 text-sm">
                  <CheckCircle className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </motion.ul>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 mb-10"
            >
              <Link href="/auth/register" className="btn-primary text-base py-4 px-8">
                {t.hero.cta1}
                <ArrowRight className="w-5 h-5" />
              </Link>
              <button className="flex items-center gap-3 text-white font-medium py-4 px-6 rounded-xl border border-white/20 hover:bg-white/10 transition-all">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Play className="w-4 h-4 ml-0.5" />
                </div>
                {t.hero.cta2}
              </button>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex flex-wrap gap-6"
            >
              {trustBadges.map(({ icon: Icon, value, label }) => (
                <div key={label} className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div>
                    <div className="text-white font-bold text-sm">{value}</div>
                    <div className="text-slate-400 text-xs">{label}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — hero visual */}
          <div className="relative hidden lg:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative mx-auto w-full max-w-sm"
            >
              {/* Main dashboard preview */}
              <div className="glass rounded-3xl p-6 border border-white/20">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-2xl">👩‍🏫</div>
                  <div>
                    <div className="text-white font-semibold">Live Session</div>
                    <div className="text-cyan-400 text-sm flex items-center gap-1">
                      <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                      Starting in 5 min
                    </div>
                  </div>
                </div>
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-300">IELTS Speaking Practice</span>
                    <span className="text-cyan-400">32 students</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: '72%' }} />
                  </div>
                </div>
                <div className="bg-white/5 rounded-xl p-3 text-sm text-slate-300">
                  🤖 AI says: <span className="text-cyan-300">"Great pronunciation! Try stressing the 2nd syllable more."</span>
                </div>
              </div>

              {/* Floating cards */}
              {floatingCards.map((card, i) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 + card.delay }}
                  style={{ animationDelay: `${card.delay}s` }}
                  className={`animate-float absolute glass rounded-2xl px-4 py-3 border border-white/20 ${
                    i === 0 ? '-top-6 -left-8' :
                    i === 1 ? '-top-6 -right-8' :
                    i === 2 ? '-bottom-6 -left-10' :
                    '-bottom-6 -right-6'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{card.icon}</span>
                    <div>
                      <div className="text-white font-bold text-sm">{card.value}</div>
                      <div className="text-slate-400 text-xs">{card.title}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* App store buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex justify-center gap-4 pb-12"
        >
          <div className="text-slate-400 text-sm flex items-center gap-4">
            <span>{t.hero.alsoOn}</span>
            <div className="flex gap-3">
              <div className="flex items-center gap-1 bg-white/10 rounded-lg px-3 py-1.5 text-white text-xs font-medium">
                🍎 {t.mobile.appStore}
              </div>
              <div className="flex items-center gap-1 bg-white/10 rounded-lg px-3 py-1.5 text-white text-xs font-medium">
                🤖 {t.mobile.googlePlay}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
