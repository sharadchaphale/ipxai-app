'use client'

import { SpeedInsights } from '@vercel/speed-insights/next'

/**
 * SpeedInsights component wrapper
 * 
 * This component is marked with 'use client' to ensure it only runs on the client side.
 * Vercel Speed Insights requires client-side execution to track and report web vitals.
 * 
 * For more information:
 * @see https://vercel.com/docs/speed-insights
 */
export function SpeedInsightsWrapper() {
  return <SpeedInsights />
}
