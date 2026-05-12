'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Link from 'next/link';
import { Clock, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

const posts = [
  {
    id: 1,
    category: 'IELTS Tips',
    categoryColor: 'badge-primary',
    title: '10 Proven Strategies to Boost Your IELTS Speaking Score',
    excerpt: 'Discover how top IELTS candidates consistently score band 7+ in the speaking section with these research-backed techniques.',
    readTime: '8 min',
    date: 'May 8, 2026',
    color: 'from-blue-500 to-cyan-500',
    emoji: '🎯',
  },
  {
    id: 2,
    category: 'Grammar',
    categoryColor: 'badge-purple',
    title: 'The Complete Guide to English Conditionals (With Examples)',
    excerpt: "Zero, first, second, third — master all four conditional forms and never confuse 'would have' and 'would' again.",
    readTime: '12 min',
    date: 'May 5, 2026',
    color: 'from-purple-500 to-violet-600',
    emoji: '📖',
  },
  {
    id: 3,
    category: 'Speaking',
    categoryColor: 'badge-cyan',
    title: 'How to Eliminate Your Accent in 90 Days (Science-Backed)',
    excerpt: 'A step-by-step method using shadowing, minimal pairs, and AI pronunciation feedback to develop a clearer accent.',
    readTime: '6 min',
    date: 'May 1, 2026',
    color: 'from-rose-500 to-orange-500',
    emoji: '🎤',
  },
  {
    id: 4,
    category: 'Vocabulary',
    categoryColor: 'badge-green',
    title: '200 Advanced English Phrases for Professional Conversations',
    excerpt: 'Level up from basic to sophisticated English with these 200 phrases native speakers actually use in business contexts.',
    readTime: '15 min',
    date: 'Apr 28, 2026',
    color: 'from-green-500 to-emerald-600',
    emoji: '💼',
  },
];

export default function BlogSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { t } = useLanguage();

  return (
    <section className="section bg-slate-50 dark:bg-slate-900">
      <div className="container-custom" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4"
        >
          <div>
            <span className="badge-primary mb-3 inline-block">{t.blog.badge}</span>
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white">
              {t.blog.title1}{' '}
              <span className="gradient-text">{t.blog.title2}</span>
            </h2>
          </div>
          <Link href="/blog" className="btn-secondary flex-shrink-0">
            {t.blog.viewAll}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {posts.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className={`h-36 bg-gradient-to-br ${post.color} flex items-center justify-center text-5xl`}>
                {post.emoji}
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className={`${post.categoryColor} text-[10px]`}>{post.category}</span>
                  <span className="flex items-center gap-1 text-xs text-slate-400">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="font-bold text-slate-900 dark:text-white text-sm leading-snug mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-2">
                  {post.title}
                </h3>

                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">{post.date}</span>
                  <Link href={`/blog/${post.id}`} className="flex items-center gap-1 text-xs text-primary-600 dark:text-primary-400 font-semibold hover:gap-2 transition-all">
                    {t.blog.read}
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
