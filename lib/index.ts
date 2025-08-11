/**
 * Portfolio Feature Flags
 * 
 * A lightweight feature flag system for portfolio projects using Vercel
 */

// Core flag functions
export { 
  getFlags, 
  getFlag, 
  isPreviewDeployment, 
  isProduction,
  FLAGS 
} from './flags';

// React hooks
export { 
  useFeatureFlag, 
  useFeatureFlags, 
  useAnyFeatureFlag, 
  useAllFeatureFlags 
} from './hooks';

// Context provider (optional)
export { 
  FeatureFlagProvider, 
  useFeatureFlagContext,
  FeatureGate 
} from './provider';

// Types
export type { FeatureFlags } from './flags';