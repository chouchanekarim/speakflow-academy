'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Wifi, Download, Bell, Moon } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

const appFeatureIcons = [Wifi, Bell, Download, Moon];

export default function MobileAppSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { t } = useLanguage();

  return (
    <section className="section bg-gradient-to-br from-slate-950 via-primary-950 to-purple-950 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-600/15 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="badge-cyan mb-4 inline-block">{t.mobile.badge}</span>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-5">
              {t.mobile.title1}{' '}
              <span className="bg-gradient-to-r from-cyan-400 to-primary-400 bg-clip-text text-transparent">
                {t.mobile.title2}
              </span>
              <br />{t.mobile.title3}
            </h2>
            <p className="text-lg text-slate-300 mb-10 leading-relaxed">
              {t.mobile.sub}
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {appFeatureIcons.map((Icon, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm">{t.mobile.features[i]}</div>
                    <div className="text-slate-400 text-xs mt-0.5">{t.mobile.featuresDesc[i]}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button className="flex items-center gap-3 bg-white rounded-2xl px-6 py-4 text-left hover:bg-slate-100 transition-colors">
                <span className="text-3xl">🍎</span>
                <div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-wide">{t.mobile.downloadOn}</div>
                  <div className="font-bold text-slate-900 text-sm">{t.mobile.appStore}</div>
                </div>
              </button>
              <button className="flex items-center gap-3 bg-white rounded-2xl px-6 py-4 text-left hover:bg-slate-100 transition-colors">
                <span className="text-3xl">🤖</span>
                <div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-wide">{t.mobile.getItOn}</div>
                  <div className="font-bold text-slate-900 text-sm">{t.mobile.googlePlay}</div>
                </div>
              </button>
            </div>
          </motion.div>

          {/* Phone mockup */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative w-72">
              <div className="animate-float bg-gradient-to-br from-slate-800 to-slate-900 rounded-[2.5rem] p-3 shadow-2xl border border-slate-700/50 glow-primary">
                <div className="bg-slate-950 rounded-[2rem] overflow-hidden">
                  {/* Status bar */}
                  <div className="flex justify-between items-center px-5 py-3 text-white text-xs">
                    <span>9:41</span>
                    <div className="flex items-center gap-1">
                      <span>▶▶</span>
                      <span>WiFi</span>
                      <span>100%</span>
                    </div>
                  </div>
                  {/* App content */}
                  <div className="px-4 pb-6 space-y-4">
                    <div className="text-white font-bold">Good morning, Karim! 👋</div>
                    <div className="bg-gradient-to-br from-primary-600 to-purple-600 rounded-2xl p-4">
                      <div className="text-white/80 text-xs mb-1">Today's goal</div>
                      <div className="text-white font-semibold">30 min speaking practice</div>
                      <div className="progress-bar mt-3">
                        <div className="progress-fill" style={{ width: '60%', background: 'rgba(255,255,255,0.5)' }} />
                      </div>
                      <div className="text-white/70 text-xs mt-1">18/30 min</div>
                    </div>
                    <div className="space-y-2">
                      {['🔥 47-day streak!', '⭐ 2,340 XP', '📚 3 lessons today'].map(item => (
                        <div key={item} className="bg-slate-800 rounded-xl px-3 py-2 text-white text-xs">{item}</div>
                      ))}
                    </div>
                    <div className="bg-slate-800 rounded-xl p-3">
                      <div className="text-slate-300 text-xs mb-2">Live now</div>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-sm">👩‍🏫</div>
                        <div>
                          <div className="text-white text-xs font-medium">IELTS Speaking</div>
                          <div className="text-red-400 text-[10px] flex items-center gap-1"><span className="w-1.5 h-1.5 bg-red-400 rounded-full animate-pulse" />28 students live</div>
                        </div>
                        <div className="ml-auto bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">Join</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
