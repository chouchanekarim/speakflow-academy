import type { Metadata } from 'next';
import Link from 'next/link';
import { BookOpen, Clock, Users, Star, Filter, Search, ArrowRight } from 'lucide-react';

export const metadata: Metadata = { title: 'Courses — SpeakFlow Academy' };

const categories = ['All', 'Beginner', 'Intermediate', 'Advanced', 'IELTS/TOEFL', 'Business', 'Speaking', 'Grammar'];

const courses = [
  { id: 1, title: 'Complete Beginner English (A1–A2)', category: 'Beginner', emoji: '🌱', instructor: 'Emma Williams', flag: '🇦🇺', lessons: 48, hours: 24, students: 12400, rating: 4.9, price: 'Free', color: 'from-green-400 to-emerald-500' },
  { id: 2, title: 'IELTS Masterclass: Band 7+', category: 'IELTS/TOEFL', emoji: '🎯', instructor: 'Sarah Johnson', flag: '🇬🇧', lessons: 96, hours: 48, students: 8700, rating: 4.98, price: 'Premium', color: 'from-blue-500 to-cyan-500' },
  { id: 3, title: 'Business English for Professionals', category: 'Business', emoji: '💼', instructor: 'Michael Chen', flag: '🇺🇸', lessons: 60, hours: 30, students: 5300, rating: 4.95, price: 'Silver', color: 'from-purple-500 to-violet-600' },
  { id: 4, title: 'English Pronunciation Bootcamp', category: 'Speaking', emoji: '🎤', instructor: 'Emma Williams', flag: '🇦🇺', lessons: 36, hours: 18, students: 7200, rating: 4.92, price: 'Premium', color: 'from-rose-500 to-pink-600' },
  { id: 5, title: 'Grammar Mastery A–Z', category: 'Grammar', emoji: '📖', instructor: "James O'Brien", flag: '🇨🇦', lessons: 72, hours: 36, students: 9100, rating: 4.94, price: 'Silver', color: 'from-amber-500 to-yellow-500' },
  { id: 6, title: 'Advanced English & Academic Writing', category: 'Advanced', emoji: '🚀', instructor: 'Sarah Johnson', flag: '🇬🇧', lessons: 84, hours: 42, students: 3400, rating: 4.97, price: 'Premium', color: 'from-indigo-500 to-blue-600' },
  { id: 7, title: 'Everyday Conversation Skills', category: 'Intermediate', emoji: '💬', instructor: 'Michael Chen', flag: '🇺🇸', lessons: 52, hours: 26, students: 11200, rating: 4.91, price: 'Silver', color: 'from-teal-500 to-cyan-600' },
  { id: 8, title: 'TOEFL Preparation Course', category: 'IELTS/TOEFL', emoji: '📝', instructor: "James O'Brien", flag: '🇨🇦', lessons: 80, hours: 40, students: 4100, rating: 4.96, price: 'Premium', color: 'from-orange-500 to-red-500' },
];

function PriceBadge({ price }: { price: string }) {
  const styles: Record<string, string> = {
    Free: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    Silver: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    Premium: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  };
  return <span className={`badge text-[10px] ${styles[price]}`}>{price}</span>;
}

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-20">
      {/* Hero */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-950 py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <span className="badge-cyan mb-4 inline-block">500+ Lessons</span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Find your perfect <span className="gradient-text">English course</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-8">
            From your first word to IELTS band 9 — structured courses designed by expert teachers.
          </p>
          {/* Search bar */}
          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search courses, topics, teachers..."
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category filters */}
        <div className="flex items-center gap-3 overflow-x-auto pb-4 mb-8 scrollbar-hide">
          <Filter className="w-4 h-4 text-slate-400 flex-shrink-0" />
          {categories.map(cat => (
            <button
              key={cat}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                cat === 'All'
                  ? 'bg-primary-600 text-white shadow-md'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-primary-300 hover:text-primary-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Course grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {courses.map(course => (
            <div
              key={course.id}
              className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
            >
              {/* Thumbnail */}
              <div className={`h-36 bg-gradient-to-br ${course.color} flex items-center justify-center text-5xl`}>
                {course.emoji}
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="badge-primary text-[10px]">{course.category}</span>
                  <PriceBadge price={course.price} />
                </div>

                <h3 className="font-bold text-slate-900 dark:text-white text-sm leading-snug mb-3 line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                  {course.title}
                </h3>

                <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-3">
                  <span>{course.flag}</span>
                  <span>{course.instructor}</span>
                </div>

                <div className="flex items-center gap-3 text-xs text-slate-400 mb-3">
                  <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" />{course.lessons} lessons</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{course.hours}h</span>
                  <span className="flex items-center gap-1"><Users className="w-3 h-3" />{course.students.toLocaleString('en-US')}</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-yellow-400 fill-current" />
                    <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{course.rating}</span>
                  </div>
                  <Link href={`/courses/${course.id}`} className="flex items-center gap-1 text-xs text-primary-600 dark:text-primary-400 font-semibold hover:gap-2 transition-all">
                    Start <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
