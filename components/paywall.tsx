'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Lock, ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { courseConfig, getActivePriceFormatted } from '@/lib/course-config';
import { modules, getTotalLessonCount } from '@/lib/course-data';
import { COURSE_MODE } from '@/lib/site-config';

// Shown on lesson and module pages to logged-in users who have not bought the course.
// Price and counts come from config so they can never drift from the sales page.
const features = [
  `All ${modules.length} modules (${getTotalLessonCount()} lessons)`,
  'Lifetime access to course content',
  'Progress tracking dashboard',
  'Future curriculum updates included',
];

export function Paywall() {
  const live = COURSE_MODE === 'live';
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12 bg-gray-900">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-lg w-full">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Lock className="w-10 h-10 text-yellow-400" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-4">This lesson is part of the course</h1>
          <p className="text-gray-400">
            {live
              ? 'Enroll in the course to unlock every lesson.'
              : 'Enrollment is paused right now. Join the waitlist to hear when it reopens.'}
          </p>
        </div>

        <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-6 mb-8">
          {live && (
            <div className="text-center mb-6">
              <span className="text-4xl font-bold text-green-400">{getActivePriceFormatted()}</span>
              <span className="text-gray-400 ml-2">one-time payment</span>
            </div>
          )}
          <ul className="space-y-3 mb-6">
            {features.map(feature => (
              <li key={feature} className="flex items-center gap-3 text-gray-300">
                <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <Button asChild className="w-full bg-green-600 hover:bg-green-700 py-6 text-lg">
            <Link href={live ? '/course#pricing' : '/course#waitlist'}>
              {live ? 'See the course' : 'Join the waitlist'}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>

        <p className="text-center text-sm text-gray-500">
          Secure payment through Stripe. {courseConfig.refundDays}-day money-back guarantee.
        </p>
      </motion.div>
    </div>
  );
}
