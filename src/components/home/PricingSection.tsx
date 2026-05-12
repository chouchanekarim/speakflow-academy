'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Link from 'next/link';
import { CheckCircle, XCircle, Zap, Crown, Rocket, Star } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

const plansMeta = [
  {
    id: 'free',
    icon: Star,
    color: 'from-slate-400 to-slate-500',
    monthlyPrice: 0,
    yearlyPrice: 0,
    featured: false,
    features: [
      { included: true }, { included: true }, { included: true }, { included: true },
      { included: false }, { included: false }, { included: false }, { included: false },
    ],
  },
  {
    id: 'silver',
    icon: Zap,
    color: 'from-blue-500 to-cyan-500',
    monthlyPrice: 19,
    yearlyPrice: 15,
    featured: false,
    features: [
      { included: true }, { included: true }, { included: true }, { included: true },
      { included: true }, { included: false }, { included: false }, { included: false },
    ],
  },
  {
    id: 'premium',
    icon: Crown,
    color: 'from-primary-600 to-purple-600',
    monthlyPrice: 39,
    yearlyPrice: 29,
    featured: true,
    features: [
      { included: true }, { included: true }, { included: true }, { included: true },
      { included: true }, { included: true }, { included: true }, { included: false },
    ],
  },
  {
    id: 'ultimate',
    icon: Rocket,
    color: 'from-purple-600 to-pink-600',
    monthlyPrice: 79,
    yearlyPrice: 59,
    featured: false,
    features: [
      { included: true }, { included: true }, { included: true }, { included: true },
      { included: true }, { included: true }, { included: true }, { included: true },
    ],
  },
];

const planLabels = [
  ['Free Trial', 'Silver', 'Premium', 'Ultimate'],
];

export default function PricingSection() {
  const [yearly, setYearly] = useState(false);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { t } = useLanguage();

  // Plan names (hardcoded, not translated since they're brand names)
  const planNames = ['Free Trial', 'Silver', 'Premium', 'Ultimate'];
  const planDescs = [
    'Perfect to explore the platform',
    'Great for consistent learners',
    'Best for serious English learners',
    'For those who want the best',
  ];
  const planFeatureLabels = [
    ['5 AI tutor sessions/month', '3 live class previews', 'Basic grammar lessons', 'Community forum access', 'Unlimited AI sessions', 'Live class access', 'IELTS preparation', 'Certificates'],
    ['30 AI tutor sessions/month', '8 live classes/month', 'All grammar lessons', 'Vocabulary challenges', 'Progress dashboard', 'IELTS preparation', 'Speaking rooms', 'Certificates'],
    ['Unlimited AI tutor sessions', 'Unlimited live classes', 'Full IELTS/TOEFL prep', 'Speaking practice rooms', 'Pronunciation AI coach', 'Downloadable PDFs', 'Verified certificates', '1-on-1 teacher sessions'],
    ['Everything in Premium', '4 x 1-on-1 sessions/month', 'Dedicated teacher mentor', 'Custom study plan', 'Priority support', 'Exam score guarantee*', 'Admin dashboard access', 'White-label materials'],
  ];

  return (
    <section id="pricing" className="section bg-slate-50 dark:bg-slate-900">
      <div className="container-custom" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="badge-primary mb-4 inline-block">{t.pricing.badge}</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            {t.pricing.title1}{' '}
            <span className="gradient-text">{t.pricing.title2}</span>{' '}
            {t.pricing.title3}
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 mb-8 max-w-xl mx-auto">
            {t.pricing.sub}
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 bg-white dark:bg-slate-800 rounded-full p-1.5 border border-slate-200 dark:border-slate-700">
            <button
              onClick={() => setYearly(false)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${!yearly ? 'bg-primary-600 text-white shadow-md' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}`}
            >
              {t.pricing.monthly}
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${yearly ? 'bg-primary-600 text-white shadow-md' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}`}
            >
              {t.pricing.yearly}
              <span className="bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400 text-[10px] font-bold px-2 py-0.5 rounded-full">
                {t.pricing.save}
              </span>
            </button>
          </div>
        </motion.div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {plansMeta.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative ${plan.featured ? 'pricing-card-featured' : 'pricing-card hover:shadow-xl hover:-translate-y-1'}`}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-primary-700 text-xs font-bold px-4 py-1.5 rounded-full shadow-md">
                  {t.pricing.recommended}
                </div>
              )}

              {/* Header */}
              <div className="mb-6">
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${plan.color} flex items-center justify-center mb-3 ${plan.featured ? 'shadow-lg shadow-white/20' : ''}`}>
                  <plan.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className={`text-xl font-bold mb-1 ${plan.featured ? 'text-white' : 'text-slate-900 dark:text-white'}`}>{planNames[i]}</h3>
                <p className={`text-sm ${plan.featured ? 'text-white/70' : 'text-slate-400'}`}>{planDescs[i]}</p>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-end gap-1">
                  <span className={`text-5xl font-black ${plan.featured ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                    ${yearly ? plan.yearlyPrice : plan.monthlyPrice}
                  </span>
                  {plan.monthlyPrice > 0 && (
                    <span className={`text-sm mb-2 ${plan.featured ? 'text-white/60' : 'text-slate-400'}`}>{t.pricing.perMonth}</span>
                  )}
                </div>
                {yearly && plan.monthlyPrice > 0 && (
                  <div className={`text-xs mt-1 ${plan.featured ? 'text-white/60' : 'text-slate-400'}`}>
                    {t.pricing.billed} ${plan.yearlyPrice * 12}{t.pricing.perYear}
                  </div>
                )}
              </div>

              {/* CTA */}
              <Link
                href={`/auth/register?plan=${plan.id}`}
                className={`w-full flex items-center justify-center py-3 rounded-xl font-semibold text-sm mb-6 transition-all ${
                  plan.featured
                    ? 'bg-white text-primary-700 hover:bg-primary-50'
                    : 'bg-gradient-to-r from-primary-600 to-purple-600 text-white hover:shadow-lg hover:shadow-primary-500/30'
                }`}
              >
                {t.pricing.ctas[i]}
              </Link>

              {/* Features */}
              <ul className="space-y-2.5">
                {plan.features.map((f, j) => (
                  <li key={j} className={`flex items-start gap-2 text-sm ${
                    f.included
                      ? plan.featured ? 'text-white/90' : 'text-slate-700 dark:text-slate-300'
                      : plan.featured ? 'text-white/40 line-through' : 'text-slate-300 dark:text-slate-600 line-through'
                  }`}>
                    {f.included
                      ? <CheckCircle className={`w-4 h-4 flex-shrink-0 mt-0.5 ${plan.featured ? 'text-cyan-300' : 'text-green-500'}`} />
                      : <XCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-slate-300 dark:text-slate-600" />
                    }
                    {planFeatureLabels[i][j]}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-sm text-slate-400 dark:text-slate-500 mt-8">
          {t.pricing.note}
        </p>
      </div>
    </section>
  );
}
