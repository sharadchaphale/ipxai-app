# Components

This directory contains reusable React components for the ipxai application.

## SpeedInsights

The `SpeedInsights.tsx` component wraps the Vercel Speed Insights library and ensures it runs only on the client side.

### Usage

Import and use the component in your client-side components:

```tsx
import { SpeedInsightsWrapper } from '@/components/SpeedInsights'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>
        {children}
        <SpeedInsightsWrapper />
      </body>
    </html>
  )
}
```

### Configuration

Speed Insights is automatically configured when deployed on Vercel. No additional setup is required.

For local development testing, you can set the `NEXT_PUBLIC_VERCEL_ANALYTICS_ID` environment variable in your `.env.local` file.

Refer to `.env.local.example` for example configuration.
