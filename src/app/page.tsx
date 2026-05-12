import type { Metadata } from 'next';
import HeroSection from '@/components/home/HeroSection';
import StatsSection from '@/components/home/StatsSection';
import FeaturesSection from '@/components/home/FeaturesSection';
import CourseLevelsSection from '@/components/home/CourseLevelsSection';
import LiveClassesSection from '@/components/home/LiveClassesSection';
import AITutorSection from '@/components/home/AITutorSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import PricingSection from '@/components/home/PricingSection';
import MobileAppSection from '@/components/home/MobileAppSection';
import TeachersSection from '@/components/home/TeachersSection';
import BlogSection from '@/components/home/BlogSection';
import FAQSection from '@/components/home/FAQSection';

export const metadata: Metadata = {
  title: 'SpeakFlow Academy — Learn English Online with AI & Live Classes',
  description:
    'Master English from beginner to IELTS 8+ with live classes, AI-powered speaking practice, personalised study plans, and 120+ expert teachers. Join 100,000+ students.',
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <CourseLevelsSection />
      <LiveClassesSection />
      <AITutorSection />
      <TestimonialsSection />
      <PricingSection />
      <TeachersSection />
      <MobileAppSection />
      <BlogSection />
      <FAQSection />
    </>
  );
}
