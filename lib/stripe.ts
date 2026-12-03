import Stripe from 'stripe';
import { courseConfig, getActivePrice } from '@/lib/course-config';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-06-20' as any,
  typescript: true,
});

/**
 * Price charged at checkout, in cents. Read from course-config.ts so Stripe always
 * matches the price shown on the site ($47 founding price until the deadline, then $97).
 */
export function getCoursePriceCents(): number {
  return Math.round(getActivePrice() * 100);
}

export const COURSE_CURRENCY = courseConfig.currency.toLowerCase();
export const COURSE_NAME = courseConfig.productName;
export const COURSE_DESCRIPTION = `${courseConfig.moduleCount} modules, ${courseConfig.lessonCount} lessons. Lifetime access and future curriculum updates.`;
