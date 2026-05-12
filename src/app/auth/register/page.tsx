'use client';
import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { GraduationCap, Eye, EyeOff, Mail, Lock, User, ArrowRight, Chrome, CheckCircle } from 'lucide-react';

const levels = ['Complete Beginner (A1)', 'Elementary (A2)', 'Pre-Intermediate (B1)', 'Intermediate (B2)', 'Upper-Intermediate (C1)', 'Advanced (C2)'];
const goals  = ['General English', 'IELTS / TOEFL', 'Business English', 'Travel & Conversations', 'Academic English', 'Job Interviews'];

export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', level: '', goal: '' });
  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-1/4 -left-40 w-96 h-96 bg-primary-600/15 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-lg"
      >
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl p-8 border border-slate-100 dark:border-slate-800">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600 to-purple-600 flex items-center justify-center shadow-lg">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-xl text-slate-900 dark:text-white">Speak<span className="gradient-text">Flow</span></span>
            </Link>
          </div>

          {/* Progress steps */}
          <div className="flex items-center justify-center gap-2 mb-6">
            {[1, 2, 3].map(s => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  s < step ? 'bg-green-500 text-white' :
                  s === step ? 'bg-primary-600 text-white' :
                  'bg-slate-100 dark:bg-slate-800 text-slate-400'
                }`}>
                  {s < step ? <CheckCircle className="w-4 h-4" /> : s}
                </div>
                {s < 3 && <div className={`w-12 h-0.5 ${s < step ? 'bg-green-500' : 'bg-slate-200 dark:bg-slate-700'} transition-all`} />}
              </div>
            ))}
          </div>

          {/* Step titles */}
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white text-center mb-1">
            {step === 1 ? 'Create your account' : step === 2 ? "What's your English level?" : 'What\'s your main goal?'}
          </h1>
          <p className="text-slate-400 text-sm text-center mb-7">
            {step === 1 ? 'Join 100,000+ learners for free' : step === 2 ? 'Be honest — we\'ll customise your path' : "We'll build a personalised plan for you"}
          </p>

          {/* Step 1: Account details */}
          {step === 1 && (
            <div className="space-y-4">
              <button className="w-full flex items-center justify-center gap-3 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-sm">
                <Chrome className="w-4 h-4" /> Continue with Google
              </button>
              <div className="relative flex items-center gap-3">
                <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
                <span className="text-xs text-slate-400">or with email</span>
                <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Full name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input type="text" value={form.name} onChange={e => set('name', e.target.value)} placeholder="Karim Chouchane" className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Email address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="your@email.com" className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input type={showPass ? 'text' : 'password'} value={form.password} onChange={e => set('password', e.target.value)} placeholder="Min. 8 characters" className="w-full pl-10 pr-12 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <button onClick={() => setStep(2)} className="w-full btn-primary justify-center py-3.5 text-base">
                Continue <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}

          {/* Step 2: Level */}
          {step === 2 && (
            <div>
              <div className="grid grid-cols-2 gap-3 mb-6">
                {levels.map(lvl => (
                  <button
                    key={lvl}
                    onClick={() => set('level', lvl)}
                    className={`py-3 px-4 rounded-xl text-sm font-medium text-left border-2 transition-all ${
                      form.level === lvl
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-primary-300'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="btn-secondary flex-1 justify-center">Back</button>
                <button onClick={() => setStep(3)} disabled={!form.level} className="btn-primary flex-1 justify-center disabled:opacity-50">
                  Next <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Goal */}
          {step === 3 && (
            <div>
              <div className="grid grid-cols-2 gap-3 mb-6">
                {goals.map(goal => (
                  <button
                    key={goal}
                    onClick={() => set('goal', goal)}
                    className={`py-3 px-4 rounded-xl text-sm font-medium text-left border-2 transition-all ${
                      form.goal === goal
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-primary-300'
                    }`}
                  >
                    {goal}
                  </button>
                ))}
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(2)} className="btn-secondary flex-1 justify-center">Back</button>
                <Link href="/dashboard" className="btn-primary flex-1 justify-center">
                  Start Learning 🚀
                </Link>
              </div>
              <p className="text-center text-xs text-slate-400 mt-4">
                By registering you agree to our{' '}
                <Link href="/terms" className="underline">Terms</Link> &amp;{' '}
                <Link href="/privacy" className="underline">Privacy Policy</Link>.
              </p>
            </div>
          )}

          {step === 1 && (
            <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-5">
              Already have an account?{' '}
              <Link href="/auth/login" className="text-primary-600 dark:text-primary-400 font-semibold hover:underline">Sign in</Link>
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
}
