# Vercel Speed Insights Integration

This project has been configured with Vercel Speed Insights to monitor and analyze web performance metrics.

## What is Vercel Speed Insights?

Vercel Speed Insights is a lightweight performance monitoring tool that measures Core Web Vitals and other key metrics on your website:
- **Largest Contentful Paint (LCP)** - Page load performance
- **First Input Delay (FID)** - Interactivity
- **Cumulative Layout Shift (CLS)** - Visual stability

For more information, visit: https://vercel.com/docs/speed-insights

## Installation

The `@vercel/speed-insights` package has been installed in this project:

```bash
npm install @vercel/speed-insights
```

Check `package.json` for the current version.

## Integration

### Implementation

Speed Insights is integrated via a client-side wrapper component located at `/components/SpeedInsights.tsx`:

```tsx
'use client'

import { SpeedInsights } from '@vercel/speed-insights/next'

export function SpeedInsightsWrapper() {
  return <SpeedInsights />
}
```

### Usage

The component is imported and used in `/app/layout.tsx` (the root layout):

```tsx
import { SpeedInsightsWrapper } from "@/components/SpeedInsights"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <SpeedInsightsWrapper />
      </body>
    </html>
  )
}
```

## Client-Side Only

The Speed Insights component is marked with the `'use client'` directive to ensure it only runs in the browser. This is essential because:

1. Speed Insights needs to measure real user interactions
2. It collects runtime performance data
3. It cannot run on the server during SSR/SSG

## Configuration

### Automatic Configuration (Vercel Deployments)

When deployed on Vercel, Speed Insights automatically uses your project's analytics ID. No additional configuration is needed.

### Local Development

For local development testing, you can configure the analytics ID via environment variables:

```bash
# In .env.local
NEXT_PUBLIC_VERCEL_ANALYTICS_ID=your-analytics-id-here
```

See `.env.local.example` for reference.

## How to View Metrics

1. Deploy your application to Vercel
2. Visit your Vercel project dashboard
3. Navigate to the "Speed Insights" tab
4. View real user performance data and web vitals

## Best Practices

1. **Monitor continuously** - Check metrics regularly to identify performance regressions
2. **Optimize based on data** - Use real user data to prioritize optimizations
3. **Track metrics over time** - Look for trends to understand the impact of changes
4. **Focus on Core Web Vitals** - These are the key metrics that matter for user experience

## Next Steps

1. Deploy the application to Vercel
2. Wait for real user traffic data to accumulate (typically 24-48 hours)
3. Review the Speed Insights dashboard to see performance metrics
4. Identify areas for improvement and optimize accordingly

## References

- [Vercel Speed Insights Documentation](https://vercel.com/docs/speed-insights)
- [Web Vitals Guide](https://web.dev/vitals/)
- [@vercel/speed-insights NPM Package](https://www.npmjs.com/package/@vercel/speed-insights)
