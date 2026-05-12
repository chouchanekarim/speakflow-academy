'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Send, Mic, Brain, Sparkles, CheckCircle, AlertCircle, Volume2, RotateCcw } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

const demoMessages = [
  { role: 'user', text: 'Can you help me practice for my IELTS speaking test?' },
  { role: 'ai', text: "Absolutely! I'll simulate an IELTS examiner. Let's start with Part 1.\n\n**Question:** Describe your hometown. What do you like most about it?\n\nSpeak for 1–2 minutes. I'll give feedback on fluency, vocabulary, and grammar.", corrections: [] },
  { role: 'user', text: "I am live in a city called Tunis. It is very beautiful and have many historical place." },
  {
    role: 'ai',
    text: "Good effort! Here's my feedback:",
    corrections: [
      { original: 'I am live in', corrected: 'I live in', type: 'grammar', explanation: 'Use simple present, not "am + verb"' },
      { original: 'have many historical place', corrected: 'has many historical places', type: 'grammar', explanation: '"It" takes "has"; "places" should be plural' },
    ],
    improved: '"I live in a city called Tunis. It\'s a beautiful city with many historical places..."',
    score: { fluency: 6.5, vocabulary: 6.0, grammar: 5.5, pronunciation: 6.0 },
  },
];

const aiFeatureIcons = [Sparkles, Volume2, Brain, RotateCcw];

export default function AITutorSection() {
  const [input, setInput] = useState('');
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { t } = useLanguage();

  return (
    <section id="ai-tutor" className="section bg-slate-950 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 -left-40 w-80 h-80 bg-purple-600/15 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Chat UI */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="bg-slate-900 rounded-3xl border border-slate-700/50 overflow-hidden shadow-2xl glow-purple">
              {/* Header */}
              <div className="flex items-center gap-3 px-5 py-4 bg-gradient-to-r from-purple-900/60 to-blue-900/60 border-b border-slate-700/50">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-white text-sm">ARIA — AI English Tutor</div>
                  <div className="flex items-center gap-1 text-[11px] text-cyan-400">
                    <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
                    {t.ai.online}
                  </div>
                </div>
                <div className="ml-auto flex gap-1">
                  {['bg-red-500','bg-yellow-500','bg-green-500'].map(c => <div key={c} className={`w-2.5 h-2.5 rounded-full ${c}`} />)}
                </div>
              </div>

              {/* Messages */}
              <div className="p-4 space-y-4 h-80 overflow-y-auto">
                {demoMessages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5 + i * 0.3 }}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {msg.role === 'ai' && (
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center mr-2 flex-shrink-0 mt-1">
                        <Brain className="w-3.5 h-3.5 text-white" />
                      </div>
                    )}
                    <div className={`max-w-[80%] ${msg.role === 'user' ? 'bg-primary-600 text-white' : 'bg-slate-800 text-slate-200'} rounded-2xl px-4 py-3 text-sm`}>
                      <p className="whitespace-pre-line">{msg.text}</p>
                      {msg.corrections && msg.corrections.length > 0 && (
                        <div className="mt-3 space-y-2">
                          {msg.corrections.map((c, j) => (
                            <div key={j} className="bg-slate-700/60 rounded-lg p-2.5 text-xs">
                              <div className="flex items-center gap-1 text-red-400 mb-1">
                                <AlertCircle className="w-3 h-3" />
                                <span className="line-through opacity-70">{c.original}</span>
                              </div>
                              <div className="flex items-center gap-1 text-green-400 mb-1">
                                <CheckCircle className="w-3 h-3" />
                                {c.corrected}
                              </div>
                              <div className="text-slate-400 text-[10px]">{c.explanation}</div>
                            </div>
                          ))}
                        </div>
                      )}
                      {msg.score && (
                        <div className="mt-3 grid grid-cols-2 gap-1.5">
                          {Object.entries(msg.score).map(([k, v]) => (
                            <div key={k} className="bg-slate-700/60 rounded-lg px-2 py-1.5">
                              <div className="text-[10px] text-slate-400 capitalize">{k}</div>
                              <div className="text-sm font-bold text-cyan-400">{v}</div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Input */}
              <div className="p-4 border-t border-slate-700/50 flex gap-2">
                <button className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center text-white hover:bg-purple-700 transition-colors">
                  <Mic className="w-4 h-4" />
                </button>
                <input
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  placeholder={t.ai.placeholder}
                  className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-primary-500 transition-colors"
                />
                <button className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600 to-purple-600 flex items-center justify-center text-white hover:shadow-lg transition-all">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right: Features */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <span className="badge-purple mb-4 inline-block">{t.ai.badge}</span>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-5">
              {t.ai.title1}{' '}
              <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                {t.ai.title2}
              </span>
              {t.ai.title3}
            </h2>
            <p className="text-lg text-slate-400 mb-10 leading-relaxed">
              {t.ai.sub}
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {aiFeatureIcons.map((Icon, i) => (
                <div key={i} className="glass rounded-xl p-4 border border-white/10 hover:border-purple-500/40 transition-colors">
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-purple-600 to-cyan-600 flex items-center justify-center mb-3">
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <h4 className="font-semibold text-white text-sm mb-1">{t.ai.features[i]}</h4>
                  <p className="text-slate-400 text-xs leading-relaxed">{t.ai.featuresDesc[i]}</p>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <button className="btn-primary">{t.ai.tryFree}</button>
              <button className="btn-ghost text-slate-400 hover:text-white">See Demo →</button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
