# Portfolio Feature Flags 🏳️

A lightweight, zero-dependency feature flag system designed specifically for portfolio projects using Next.js and Vercel.

## ✨ Features

- **Simple**: Just environment variables, no complex SDKs
- **Type-safe**: Full TypeScript support with autocompletion
- **Lightweight**: Zero runtime dependencies
- **Vercel-native**: Works perfectly with Vercel's deployment system
- **React hooks**: Easy integration with React components
- **Performance-focused**: No API calls, instant flag checks

## 🚀 Quick Start

### Installation

```bash
npm install portfolio-feature-flags
# or
yarn add portfolio-feature-flags
# or
pnpm add portfolio-feature-flags
```

### Basic Usage

```tsx
import { useFeatureFlag } from 'portfolio-feature-flags';

function MyComponent() {
  const showNewFeature = useFeatureFlag('experimentalAnimations');
  
  return showNewFeature ? <NewFeature /> : <OldFeature />;
}
```

## 📋 Available Flags

| Flag | Description | Default | Environment Variable |
|------|-------------|---------|---------------------|
| `experimentalAnimations` | Enable experimental animations | `false` | `NEXT_PUBLIC_EXPERIMENTAL_ANIMATIONS` |
| `maintenanceMode` | Show maintenance page | `false` | `NEXT_PUBLIC_MAINTENANCE_MODE` |
| `newProjectShowcase` | Use new project layout | `false` | `NEXT_PUBLIC_NEW_PROJECT_SHOWCASE` |
| `newsletterEnabled` | Show newsletter signup | `true` | `NEXT_PUBLIC_NEWSLETTER_ENABLED` |
| `analyticsEnhanced` | Enable detailed analytics | `false` | `NEXT_PUBLIC_ANALYTICS_ENHANCED` |
| `betaFeatures` | Enable beta features | `false` (true in dev) | `NEXT_PUBLIC_BETA_FEATURES` |
| `performanceMode` | Enable performance optimizations | `true` | `NEXT_PUBLIC_PERFORMANCE_MODE` |

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file in your project root:

```bash
# Enable experimental animations
NEXT_PUBLIC_EXPERIMENTAL_ANIMATIONS=true

# Disable newsletter
NEXT_PUBLIC_NEWSLETTER_ENABLED=false

# Enable enhanced analytics
NEXT_PUBLIC_ANALYTICS_ENHANCED=true
```

### Vercel Deployment

Set environment variables in the Vercel dashboard or use the CLI:

```bash
# Deploy with specific flags
vercel --build-env NEXT_PUBLIC_EXPERIMENTAL_ANIMATIONS=true

# Production deployment with flags
vercel --prod \
  --build-env NEXT_PUBLIC_NEW_PROJECT_SHOWCASE=true \
  --build-env NEXT_PUBLIC_ANALYTICS_ENHANCED=true
```

## 🎯 Usage Examples

### Simple Feature Toggle

```tsx
import { useFeatureFlag } from 'portfolio-feature-flags';

export function ProjectSection() {
  const useNewLayout = useFeatureFlag('newProjectShowcase');
  
  return useNewLayout ? <GridLayout /> : <ListLayout />;
}
```

### Multiple Flags

```tsx
import { useFeatureFlags } from 'portfolio-feature-flags';

export function Dashboard() {
  const flags = useFeatureFlags();
  
  return (
    <div>
      {flags.analyticsEnhanced && <AnalyticsDashboard />}
      {flags.betaFeatures && <BetaSection />}
      {flags.newsletterEnabled && <Newsletter />}
    </div>
  );
}
```

### Server Components (Next.js 13+)

```tsx
import { FLAGS } from 'portfolio-feature-flags';

export default function Page() {
  // Direct access without hooks for server components
  if (FLAGS.maintenanceMode) {
    return <MaintenancePage />;
  }
  
  return <NormalPage />;
}
```

### With Context Provider (Optional)

```tsx
import { FeatureFlagProvider, FeatureGate } from 'portfolio-feature-flags';

export function App() {
  return (
    <FeatureFlagProvider>
      <FeatureGate flag="betaFeatures">
        <BetaFeature />
      </FeatureGate>
      
      <FeatureGate 
        flag="newsletterEnabled"
        fallback={<div>Newsletter disabled</div>}
      >
        <NewsletterSignup />
      </FeatureGate>
    </FeatureFlagProvider>
  );
}
```

## 🛠 Deployment Scripts

### Using the Deploy Script

```bash
# Preview deployment with flags
./scripts/deploy.sh preview experimentalAnimations=true newsletterEnabled=false

# Production deployment
./scripts/deploy.sh production performanceMode=true

# Check current flags
node scripts/check-flags.js
```

## 🏗 Project Integration

### 1. Install in Your Portfolio

```bash
cd your-portfolio-project
npm install ../portfolio-feature-flags
```

### 2. Add to Your Layout

```tsx
// app/layout.tsx
import { FLAGS } from 'portfolio-feature-flags';

export default function RootLayout({ children }) {
  if (FLAGS.maintenanceMode) {
    return <MaintenanceMode />;
  }
  
  return (
    <html>
      <body>{children}</body>
    </html>
  );
}
```

### 3. Use in Components

```tsx
// components/Projects.tsx
import { useFeatureFlag } from 'portfolio-feature-flags';

export function Projects() {
  const newShowcase = useFeatureFlag('newProjectShowcase');
  const enhanced = useFeatureFlag('analyticsEnhanced');
  
  useEffect(() => {
    if (enhanced) {
      trackEvent('projects_viewed', { layout: newShowcase ? 'grid' : 'list' });
    }
  }, [enhanced, newShowcase]);
  
  return newShowcase ? <ModernGrid /> : <ClassicList />;
}
```

## 📊 Analytics Integration

Track feature flag exposure in your analytics:

```tsx
import { useFeatureFlag } from 'portfolio-feature-flags';
import { trackEvent } from '@/lib/analytics';

function Component() {
  const flagValue = useFeatureFlag('experimentalAnimations');
  
  useEffect(() => {
    trackEvent('feature_flag_exposed', {
      flag: 'experimentalAnimations',
      value: flagValue
    });
  }, [flagValue]);
  
  return <div>...</div>;
}
```

## 🧪 Testing

### With Environment Variables

```bash
# Run tests with specific flags
NEXT_PUBLIC_BETA_FEATURES=true npm test

# Development with all flags
NEXT_PUBLIC_EXPERIMENTAL_ANIMATIONS=true \
NEXT_PUBLIC_NEW_PROJECT_SHOWCASE=true \
npm run dev
```

### In Tests

```tsx
// __tests__/component.test.tsx
import { FeatureFlagProvider } from 'portfolio-feature-flags';

test('renders with beta features', () => {
  render(
    <FeatureFlagProvider overrides={{ betaFeatures: true }}>
      <Component />
    </FeatureFlagProvider>
  );
  
  expect(screen.getByText('Beta')).toBeInTheDocument();
});
```

## 🔄 Migration Strategy

### Phase 1: Setup (Day 1)
1. Install package
2. Add environment variables
3. Test with one component

### Phase 2: Gradual Rollout (Week 1)
1. Wrap experimental features
2. Add maintenance mode check
3. Control newsletter visibility

### Phase 3: Production (Week 2+)
1. Deploy with flags to preview
2. Test with real users
3. Gradually enable in production

### Phase 4: Cleanup
1. Remove flags for stable features
2. Clean up environment variables
3. Update documentation

## 🎯 Best Practices

1. **Start Simple**: Begin with 1-2 flags, add more as needed
2. **Clean Up**: Remove flags once features are stable
3. **Document**: Keep README updated with active flags
4. **Test**: Always test flag combinations before production
5. **Monitor**: Track flag usage in analytics

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT © Randy Ellis

## 🔗 Links

- [GitHub Repository](https://github.com/randyellis-wealthberry/portfolio-feature-flags)
- [Example Portfolio](https://work.randyellis.design)

---

Built with ❤️ for the modern web developer who values simplicity over complexity.