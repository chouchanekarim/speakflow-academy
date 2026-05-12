'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  LayoutDashboard, BookOpen, Video, Brain, Trophy,
  Settings, Bell, LogOut, TrendingUp, Flame, Star,
  Calendar, Clock, Award, Play, ChevronRight, Target,
  Zap, Users, MessageSquare, Download, BarChart3
} from 'lucide-react';

/* ─── Sidebar nav ─── */
const sidebarLinks = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard', active: true },
  { icon: BookOpen,         label: 'My Courses',  href: '/courses' },
  { icon: Video,            label: 'Live Classes', href: '/classes' },
  { icon: Brain,            label: 'AI Tutor',     href: '/ai-tutor' },
  { icon: Trophy,           label: 'Achievements', href: '/achievements' },
  { icon: BarChart3,        label: 'Analytics',    href: '/analytics' },
  { icon: MessageSquare,    label: 'Community',    href: '/community' },
  { icon: Download,         label: 'Downloads',    href: '/downloads' },
  { icon: Settings,         label: 'Settings',     href: '/settings' },
];

/* ─── Recent activity ─── */
const activity = [
  { icon: '🎯', text: 'Completed IELTS Speaking Mock', time: '2h ago', xp: '+50 XP', color: 'text-blue-500' },
  { icon: '📚', text: 'Finished "Conditionals Deep Dive"', time: '5h ago', xp: '+30 XP', color: 'text-purple-500' },
  { icon: '🤖', text: 'AI session: Pronunciation drill', time: '1d ago', xp: '+20 XP', color: 'text-cyan-500' },
  { icon: '🏆', text: 'Earned "Week Warrior" badge', time: '2d ago', xp: '+100 XP', color: 'text-yellow-500' },
];

/* ─── Upcoming classes ─── */
const upcoming = [
  { title: 'IELTS Speaking Part 2', teacher: 'Sarah Johnson', flag: '🇬🇧', time: 'Today, 10:00 AM', color: 'from-blue-500 to-cyan-500', live: true },
  { title: 'Business Vocabulary', teacher: 'Michael Chen', flag: '🇺🇸', time: 'Today, 2:00 PM', color: 'from-purple-500 to-violet-600', live: false },
  { title: 'Grammar: Perfect Tenses', teacher: 'Emma Williams', flag: '🇦🇺', time: 'Tomorrow, 9:00 AM', color: 'from-rose-500 to-pink-600', live: false },
];

/* ─── Stat cards ─── */
const statCards = [
  { icon: Flame,    label: 'Day Streak',   value: '47',   unit: 'days',    color: 'from-orange-500 to-red-500',    bg: 'bg-orange-50 dark:bg-orange-950/30' },
  { icon: Star,     label: 'Total XP',     value: '2,340',unit: 'points',  color: 'from-yellow-500 to-amber-500',  bg: 'bg-yellow-50 dark:bg-yellow-950/30' },
  { icon: Trophy,   label: 'Badges',       value: '12',   unit: 'earned',  color: 'from-purple-500 to-violet-600', bg: 'bg-purple-50 dark:bg-purple-950/30' },
  { icon: Target,   label: 'Lessons Done', value: '94',   unit: 'total',   color: 'from-green-500 to-emerald-500', bg: 'bg-green-50 dark:bg-green-950/30' },
];

/* ─── Skill levels ─── */
const skills = [
  { label: 'Grammar',       progress: 78, color: 'from-blue-500 to-primary-600' },
  { label: 'Vocabulary',    progress: 65, color: 'from-purple-500 to-violet-600' },
  { label: 'Pronunciation', progress: 55, color: 'from-rose-500 to-pink-600' },
  { label: 'Listening',     progress: 82, color: 'from-green-500 to-emerald-600' },
  { label: 'Writing',       progress: 60, color: 'from-amber-500 to-yellow-600' },
  { label: 'Speaking',      progress: 70, color: 'from-cyan-500 to-blue-500' },
];

/* ─── Badges ─── */
const badges = [
  { emoji: '🔥', label: '7-Day Streak', earned: true },
  { emoji: '🎯', label: 'IELTS Ready', earned: true },
  { emoji: '🤖', label: 'AI Addict', earned: true },
  { emoji: '📚', label: 'Bookworm', earned: true },
  { emoji: '💬', label: 'Chatterbox', earned: false },
  { emoji: '🏆', label: 'Top Student', earned: false },
];

/* ─── AI Recommendations ─── */
const recommendations = [
  { title: 'Focus on Pronunciation', desc: 'Your pronunciation score is 55% — practice 10 min daily with ARIA.', action: 'Start Now', color: 'from-rose-500 to-pink-500' },
  { title: 'Try IELTS Mock Test', desc: "You're 92% ready for your IELTS exam. Take a full mock test today.", action: 'Take Test', color: 'from-blue-500 to-cyan-500' },
  { title: 'Vocabulary Gap', desc: 'You struggle with academic vocabulary. Try the B2 word challenge.', action: 'Learn Words', color: 'from-purple-500 to-violet-600' },
];

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-16'} hidden md:flex flex-col fixed left-0 top-0 h-full bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800 transition-all duration-300 z-40`}>
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 h-16 border-b border-slate-100 dark:border-slate-800">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-600 to-purple-600 flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-sm">SF</span>
          </div>
          {sidebarOpen && <span className="font-bold text-slate-900 dark:text-white">SpeakFlow</span>}
        </div>

        {/* Nav links */}
        <nav className="flex-1 overflow-y-auto px-2 py-4 space-y-1">
          {sidebarLinks.map(({ icon: Icon, label, href, active }) => (
            <Link
              key={label}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
                active
                  ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 font-semibold'
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span className="text-sm">{label}</span>}
            </Link>
          ))}
        </nav>

        {/* User */}
        <div className="p-3 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">K</div>
            {sidebarOpen && (
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-slate-900 dark:text-white truncate">Karim C.</div>
                <div className="text-xs text-slate-400 truncate">Premium Plan</div>
              </div>
            )}
            {sidebarOpen && <LogOut className="w-4 h-4 text-slate-400 hover:text-red-500 cursor-pointer transition-colors flex-shrink-0" />}
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className={`flex-1 ${sidebarOpen ? 'md:ml-64' : 'md:ml-16'} transition-all duration-300`}>
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-100 dark:border-slate-800 px-6 h-16 flex items-center justify-between">
          <div>
            <h1 className="font-bold text-slate-900 dark:text-white">Good morning, Karim! 👋</h1>
            <p className="text-xs text-slate-400">Monday, May 11, 2026 · Premium Plan</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="flex items-center gap-2 bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-700 rounded-xl px-3 py-1.5">
              <Flame className="w-4 h-4 text-orange-500" />
              <span className="text-sm font-bold text-orange-600 dark:text-orange-400">47</span>
            </div>
          </div>
        </header>

        <div className="p-6 space-y-6">
          {/* Today's goal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-primary-600 to-purple-700 rounded-2xl p-6 text-white"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="text-white/70 text-sm mb-1">Today's Goal</div>
                <div className="text-2xl font-bold mb-2">Complete 30 min speaking practice</div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden" style={{ width: '200px' }}>
                    <div className="h-full bg-white rounded-full" style={{ width: '60%' }} />
                  </div>
                  <span className="text-sm text-white/80">18/30 min</span>
                </div>
              </div>
              <div className="text-5xl">🎯</div>
            </div>
          </motion.div>

          {/* Stats row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {statCards.map(({ icon: Icon, label, value, unit, color, bg }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`${bg} rounded-2xl p-4 border border-transparent`}
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-3`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className="text-2xl font-black text-slate-900 dark:text-white">{value}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{label} · {unit}</div>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Skills progress */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary-500" />
                  Skill Progress
                </h2>
                <span className="badge-primary">IELTS Target: B2</span>
              </div>
              <div className="space-y-4">
                {skills.map(({ label, progress, color }, i) => (
                  <div key={label}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-slate-600 dark:text-slate-300 font-medium">{label}</span>
                      <span className="text-slate-400 font-semibold">{progress}%</span>
                    </div>
                    <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full bg-gradient-to-r ${color} rounded-full`}
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 1, delay: 0.3 + i * 0.1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800"
            >
              <h2 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-5">
                <Award className="w-5 h-5 text-yellow-500" />
                Achievements
              </h2>
              <div className="grid grid-cols-3 gap-3">
                {badges.map(({ emoji, label, earned }) => (
                  <div key={label} className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${earned ? 'bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800' : 'bg-slate-50 dark:bg-slate-800 opacity-40'}`}>
                    <span className="text-2xl">{emoji}</span>
                    <span className="text-[9px] text-slate-500 dark:text-slate-400 text-center leading-tight">{label}</span>
                  </div>
                ))}
              </div>
              <Link href="/achievements" className="flex items-center justify-center gap-1 mt-4 text-sm text-primary-600 dark:text-primary-400 font-semibold hover:gap-2 transition-all">
                View all badges <ChevronRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Upcoming classes */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-blue-500" />
                  Upcoming Classes
                </h2>
                <Link href="/classes" className="text-xs text-primary-600 dark:text-primary-400 font-semibold">View all</Link>
              </div>
              <div className="space-y-3">
                {upcoming.map((cls, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-750 transition-colors">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cls.color} flex items-center justify-center text-lg flex-shrink-0`}>
                      {cls.flag}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm text-slate-900 dark:text-white truncate">{cls.title}</div>
                      <div className="flex items-center gap-1 text-xs text-slate-400">
                        <Clock className="w-3 h-3" /> {cls.time}
                      </div>
                    </div>
                    <button className={`text-xs font-bold px-3 py-1.5 rounded-lg flex-shrink-0 ${cls.live ? 'bg-red-500 text-white' : 'bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'}`}>
                      {cls.live ? '▶ Live' : 'Join'}
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* AI Recommendations */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800"
            >
              <h2 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-5">
                <Zap className="w-5 h-5 text-purple-500" />
                AI Recommendations
              </h2>
              <div className="space-y-3">
                {recommendations.map((r, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-br ${r.color} mt-2 flex-shrink-0`} />
                    <div className="flex-1">
                      <div className="font-semibold text-sm text-slate-900 dark:text-white mb-0.5">{r.title}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{r.desc}</div>
                    </div>
                    <button className={`text-xs font-bold px-3 py-1.5 rounded-lg flex-shrink-0 bg-gradient-to-r ${r.color} text-white hover:opacity-90`}>
                      {r.action}
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Recent activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800"
          >
            <h2 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-5">
              <Clock className="w-5 h-5 text-slate-400" />
              Recent Activity
            </h2>
            <div className="space-y-3">
              {activity.map((item, i) => (
                <div key={i} className="flex items-center gap-4 py-2 border-b border-slate-50 dark:border-slate-800 last:border-0">
                  <span className="text-xl">{item.icon}</span>
                  <div className="flex-1">
                    <div className="text-sm text-slate-700 dark:text-slate-300 font-medium">{item.text}</div>
                    <div className="text-xs text-slate-400">{item.time}</div>
                  </div>
                  <span className="badge-green text-xs">{item.xp}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
