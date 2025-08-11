/**
 * React Context Provider for Feature Flags
 * Optional - use this if you want centralized flag management
 */

import React, { createContext, useContext, ReactNode } from 'react';
import { getFlags, type FeatureFlags } from './flags';

interface FeatureFlagContextType {
  flags: FeatureFlags;
  isEnabled: (flag: keyof FeatureFlags) => boolean;
}

const FeatureFlagContext = createContext<FeatureFlagContextType | undefined>(undefined);

interface FeatureFlagProviderProps {
  children: ReactNode;
  overrides?: Partial<FeatureFlags>;
}

/**
 * Provider component for feature flags
 * Wrap your app with this to use the useFeatureFlagContext hook
 */
export function FeatureFlagProvider({ 
  children, 
  overrides = {} 
}: FeatureFlagProviderProps) {
  const flags = { ...getFlags(), ...overrides };

  const isEnabled = (flag: keyof FeatureFlags): boolean => {
    return flags[flag];
  };

  return (
    <FeatureFlagContext.Provider value={{ flags, isEnabled }}>
      {children}
    </FeatureFlagContext.Provider>
  );
}

/**
 * Hook to access feature flag context
 * Must be used within FeatureFlagProvider
 */
export function useFeatureFlagContext() {
  const context = useContext(FeatureFlagContext);
  
  if (!context) {
    throw new Error(
      'useFeatureFlagContext must be used within a FeatureFlagProvider'
    );
  }
  
  return context;
}

/**
 * Component that conditionally renders children based on feature flag
 */
interface FeatureGateProps {
  flag: keyof FeatureFlags;
  children: ReactNode;
  fallback?: ReactNode;
}

export function FeatureGate({ flag, children, fallback = null }: FeatureGateProps) {
  const { isEnabled } = useFeatureFlagContext();
  
  return isEnabled(flag) ? <>{children}</> : <>{fallback}</>;
}