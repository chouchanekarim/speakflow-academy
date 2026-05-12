import type { Metadata } from 'next';
import PricingSection from '@/components/home/PricingSection';
import FAQSection from '@/components/home/FAQSection';
import { CheckCircle, Shield, Zap, HeadphonesIcon } from 'lucide-react';

export const metadata: Metadata = { title: 'Pricing — SpeakFlow Academy' };

const guarantees = [
  { icon: Shield,          title: '30-Day Money Back', desc: 'Not satisfied? Full refund, no questions asked.' },
  { icon: Zap,             title: 'Cancel Anytime',    desc: 'No lock-in contracts. Cancel with one click.' },
  { icon: HeadphonesIcon,  title: '24/7 Support',      desc: 'Live chat, email, and phone support always available.' },
  { icon: CheckCircle,     title: 'Score Guarantee',   desc: 'Ultimate plan users get IELTS score improvement guarantee.' },
];

export default function PricingPage() {
  return (
    <div className="pt-20">
      {/* Top banner */}
      <div className="bg-gradient-to-br from-slate-950 to-slate-900 py-14 px-4 text-center">
        <span className="badge-cyan mb-4 inline-block">Pricing</span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-3">
          Invest in your <span className="bg-gradient-to-r from-primary-400 to-purple-400 bg-clip-text text-transparent">English future</span>
        </h1>
        <p className="text-slate-400 text-lg max-w-xl mx-auto">
          Less than a coffee a day. Start free, upgrade when you're ready.
        </p>
      </div>

      {/* Pricing cards (reused component) */}
      <PricingSection />

      {/* Guarantees */}
      <section className="py-16 bg-white dark:bg-slate-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-slate-900 dark:text-white mb-10">
            Our guarantees to you
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {guarantees.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-600 to-purple-600 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">{title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQSection />
    </div>
  );
}
