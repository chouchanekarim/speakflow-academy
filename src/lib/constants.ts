export const SITE_NAME = 'SpeakFlow Academy';
export const SITE_URL  = 'https://speakflowacademy.com';
export const SITE_DESC = 'Master English with live classes, AI-powered practice, IELTS prep, and personalised learning paths.';

export const SUPPORT_EMAIL = 'hello@speakflowacademy.com';
export const SUPPORT_PHONE = '+1 (888) 123-4567';

export const STRIPE_PLANS = {
  silver:  'price_silver_monthly',
  premium: 'price_premium_monthly',
  ultimate:'price_ultimate_monthly',
} as const;

export const PLAN_LIMITS = {
  free:    { aiSessions: 5,    liveClasses: 3  },
  silver:  { aiSessions: 30,   liveClasses: 8  },
  premium: { aiSessions: -1,   liveClasses: -1 }, // unlimited
  ultimate:{ aiSessions: -1,   liveClasses: -1 },
} as const;
