/**
 * Simple feature flag definitions for portfolio projects
 * Uses environment variables for zero-dependency flag management
 */

export interface FeatureFlags {
  experimentalAnimations: boolean;
  maintenanceMode: boolean;
  newProjectShowcase: boolean;
  newsletterEnabled: boolean;
  analyticsEnhanced: boolean;
  betaFeatures: boolean;
  performanceMode: boolean;
}

/**
 * Get all feature flags from environment variables
 * Defaults to safe values in production
 */
export function getFlags(): FeatureFlags {
  const isDevelopment = process.env.NODE_ENV === 'development';
  
  return {
    // Animation experiments - default off in production
    experimentalAnimations: 
      process.env.NEXT_PUBLIC_EXPERIMENTAL_ANIMATIONS === 'true',
    
    // Maintenance mode - default off
    maintenanceMode: 
      process.env.NEXT_PUBLIC_MAINTENANCE_MODE === 'true',
    
    // New project layout - default off
    newProjectShowcase: 
      process.env.NEXT_PUBLIC_NEW_PROJECT_SHOWCASE === 'true',
    
    // Newsletter signup - default on
    newsletterEnabled: 
      process.env.NEXT_PUBLIC_NEWSLETTER_ENABLED !== 'false',
    
    // Enhanced analytics - default off
    analyticsEnhanced: 
      process.env.NEXT_PUBLIC_ANALYTICS_ENHANCED === 'true',
    
    // Beta features - only in development by default
    betaFeatures: 
      process.env.NEXT_PUBLIC_BETA_FEATURES === 'true' || isDevelopment,
    
    // Performance optimizations - default on
    performanceMode: 
      process.env.NEXT_PUBLIC_PERFORMANCE_MODE !== 'false'
  };
}

/**
 * Get a single feature flag value
 */
export function getFlag(flag: keyof FeatureFlags): boolean {
  const flags = getFlags();
  return flags[flag];
}

/**
 * Check if we're in a preview deployment
 */
export function isPreviewDeployment(): boolean {
  return process.env.NEXT_PUBLIC_VERCEL_ENV === 'preview';
}

/**
 * Check if we're in production
 */
export function isProduction(): boolean {
  return process.env.NEXT_PUBLIC_VERCEL_ENV === 'production';
}

/**
 * Export all flags as a constant for static access
 */
export const FLAGS = getFlags();