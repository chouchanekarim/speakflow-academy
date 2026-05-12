import type { Metadata } from 'next';
import Link from 'next/link';
import { Star, Users, Clock, Globe, Play, Calendar, CheckCircle, Award, ArrowLeft, BookOpen, Video } from 'lucide-react';

export const metadata: Metadata = { title: 'Teacher Profile — SpeakFlow Academy' };

const teacher = {
  name: 'Sarah Johnson',
  flag: '🇬🇧',
  nationality: 'British',
  accent: 'Received Pronunciation (RP)',
  avatar: '👩‍🏫',
  rating: 4.98,
  reviewCount: 1247,
  students: 3200,
  lessonsGiven: 8400,
  yearsExp: 8,
  responseTime: '< 1 hour',
  expertise: ['IELTS Preparation', 'Academic English', 'Pronunciation', 'Business English', 'Grammar'],
  languages: ['English (Native)', 'French (B2)', 'Spanish (A2)'],
  bio: `Hi! I'm Sarah, a certified English teacher from London with 8 years of experience teaching students from over 40 countries. I hold a CELTA qualification and a Masters in Applied Linguistics from the University of Edinburgh.\n\nI specialise in IELTS preparation (helping students improve from band 5 to band 8+), academic English, and British pronunciation. My teaching style is warm, encouraging, and results-focused — I adapt each lesson to your specific goals and weaknesses.\n\nIn my classes, you'll get structured content, real-time pronunciation feedback, and homework tailored to your level. I love helping students gain the confidence to speak English fluently and naturally.`,
  certificates: ['CELTA (Cambridge)', 'Delta (Cambridge)', 'IELTS Expert Trainer', 'MA Applied Linguistics'],
  availability: [
    { day: 'Monday',    slots: ['9:00 AM', '11:00 AM', '3:00 PM'] },
    { day: 'Tuesday',   slots: ['10:00 AM', '2:00 PM', '5:00 PM'] },
    { day: 'Wednesday', slots: ['9:00 AM', '1:00 PM'] },
    { day: 'Thursday',  slots: ['11:00 AM', '4:00 PM'] },
    { day: 'Friday',    slots: ['9:00 AM', '12:00 PM', '3:00 PM'] },
  ],
};

const reviews = [
  { name: 'Amira H.', flag: '🇪🇬', rating: 5, text: 'Sarah helped me go from band 5.5 to 8.0 in 4 months! She knew exactly what I needed to focus on.', date: 'April 2026' },
  { name: 'Yuki T.',  flag: '🇯🇵', rating: 5, text: 'The best English teacher I\'ve ever had. Patient, structured, and incredibly effective.', date: 'March 2026' },
  { name: 'Carlos M.', flag: '🇲🇽', rating: 5, text: 'Sarah\'s pronunciation coaching is outstanding. My accent improved dramatically in just 6 weeks.', date: 'March 2026' },
];

export default function TeacherProfilePage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link href="/" className="flex items-center gap-2 text-sm text-slate-500 hover:text-primary-600 dark:hover:text-primary-400 mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to teachers
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left sidebar */}
          <div className="space-y-6">
            {/* Profile card */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 text-center">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-5xl mx-auto mb-4 shadow-lg">
                {teacher.avatar}
              </div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{teacher.name}</h1>
              <div className="flex items-center justify-center gap-1 text-slate-400 text-sm mt-1 mb-3">
                <span>{teacher.flag}</span>
                <span>{teacher.nationality}</span>
                <span>·</span>
                <span>{teacher.accent}</span>
              </div>
              <div className="flex items-center justify-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />)}
                <span className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">{teacher.rating}</span>
                <span className="text-xs text-slate-400">({teacher.reviewCount})</span>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 mb-5">
                {[
                  { label: 'Students',  value: teacher.students.toLocaleString('en-US'), icon: Users },
                  { label: 'Lessons',   value: teacher.lessonsGiven.toLocaleString('en-US'), icon: Video },
                  { label: 'Exp. Yrs', value: teacher.yearsExp.toString(), icon: Clock },
                ].map(({ label, value, icon: Icon }) => (
                  <div key={label} className="bg-slate-50 dark:bg-slate-800 rounded-xl p-3">
                    <Icon className="w-4 h-4 text-primary-500 mx-auto mb-1" />
                    <div className="text-sm font-bold text-slate-900 dark:text-white">{value}</div>
                    <div className="text-[10px] text-slate-400">{label}</div>
                  </div>
                ))}
              </div>

              {/* Book button */}
              <button className="w-full btn-primary justify-center mb-3">
                <Calendar className="w-4 h-4" />
                Book a 1-on-1 Session
              </button>
              <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                <Play className="w-4 h-4" />
                Watch Intro Video
              </button>
            </div>

            {/* Expertise */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800">
              <h3 className="font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-primary-500" /> Expertise
              </h3>
              <div className="flex flex-wrap gap-2">
                {teacher.expertise.map(e => <span key={e} className="badge-primary">{e}</span>)}
              </div>
            </div>

            {/* Certificates */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800">
              <h3 className="font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                <Award className="w-4 h-4 text-yellow-500" /> Certifications
              </h3>
              <ul className="space-y-2">
                {teacher.certificates.map(cert => (
                  <li key={cert} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" /> {cert}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Bio */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">About Sarah</h2>
              {teacher.bio.split('\n\n').map((para, i) => (
                <p key={i} className="text-slate-500 dark:text-slate-400 leading-relaxed mb-3 last:mb-0 text-sm">{para}</p>
              ))}
            </div>

            {/* Availability */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-5">Book a Session</h2>
              <div className="space-y-4">
                {teacher.availability.map(({ day, slots }) => (
                  <div key={day}>
                    <div className="text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2">{day}</div>
                    <div className="flex flex-wrap gap-2">
                      {slots.map(slot => (
                        <button key={slot} className="px-4 py-2 rounded-xl border border-primary-200 dark:border-primary-700 text-primary-600 dark:text-primary-400 text-sm font-medium hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-colors">
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Student Reviews</h2>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="font-bold text-slate-900 dark:text-white">{teacher.rating}</span>
                  <span className="text-slate-400 text-sm">({teacher.reviewCount} reviews)</span>
                </div>
              </div>
              <div className="space-y-4">
                {reviews.map((r, i) => (
                  <div key={i} className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{r.flag}</span>
                        <span className="font-semibold text-sm text-slate-900 dark:text-white">{r.name}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        {[...Array(r.rating)].map((_, j) => <Star key={j} className="w-3 h-3 text-yellow-400 fill-current" />)}
                        <span className="text-xs text-slate-400 ml-1">{r.date}</span>
                      </div>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">"{r.text}"</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
