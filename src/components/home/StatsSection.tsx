'use client';
import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '@/lib/LanguageContext';

const statsData = [
  { value: 100000, suffix: '+', color: 'from-blue-500 to-cyan-500' },
  { value: 500,    suffix: '+', color: 'from-purple-500 to-pink-500' },
  { value: 120,    suffix: '+', color: 'from-orange-500 to-amber-500' },
  { value: 95,     suffix: '%', color: 'from-green-500 to-emerald-500' },
  { value: 24,     suffix: '/7', color: 'from-cyan-500 to-blue-500' },
  { value: 50,     suffix: '+', color: 'from-rose-500 to-orange-500' },
];

function AnimatedNumber({ target, suffix, inView }: { target: number; suffix: string; inView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else { setCount(Math.floor(start)); }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  const formatted = count >= 1000 ? `${Math.floor(count / 1000)}K` : count.toString();
  return <span>{formatted}{suffix}</span>;
}

export default function StatsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  const { t } = useLanguage();

  return (
    <section ref={ref} className="py-16 bg-white dark:bg-slate-950 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-400/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {statsData.map((stat, i) => {
            const label = t.stats[i]?.label ?? '';
            const icon = t.stats[i]?.icon ?? '';
            return (
              <div
                key={i}
                className="group text-center p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className={`text-4xl mb-3 inline-block p-3 rounded-2xl bg-gradient-to-br ${stat.color} bg-opacity-10`}>
                  {icon}
                </div>
                <div className={`text-3xl font-black bg-gradient-to-br ${stat.color} bg-clip-text text-transparent mb-1`}>
                  <AnimatedNumber target={stat.value} suffix={stat.suffix} inView={inView} />
                </div>
                <div className="text-slate-500 dark:text-slate-400 text-sm font-medium">{label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
