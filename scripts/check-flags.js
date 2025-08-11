#!/usr/bin/env node

/**
 * Script to check current feature flag values
 * Usage: node scripts/check-flags.js
 */

const flags = {
  experimentalAnimations: process.env.NEXT_PUBLIC_EXPERIMENTAL_ANIMATIONS === 'true',
  maintenanceMode: process.env.NEXT_PUBLIC_MAINTENANCE_MODE === 'true',
  newProjectShowcase: process.env.NEXT_PUBLIC_NEW_PROJECT_SHOWCASE === 'true',
  newsletterEnabled: process.env.NEXT_PUBLIC_NEWSLETTER_ENABLED !== 'false',
  analyticsEnhanced: process.env.NEXT_PUBLIC_ANALYTICS_ENHANCED === 'true',
  betaFeatures: process.env.NEXT_PUBLIC_BETA_FEATURES === 'true',
  performanceMode: process.env.NEXT_PUBLIC_PERFORMANCE_MODE !== 'false'
};

console.log('🏳️  Current Feature Flags:');
console.log('========================');

Object.entries(flags).forEach(([key, value]) => {
  const emoji = value ? '✅' : '❌';
  const status = value ? 'enabled' : 'disabled';
  console.log(`${emoji} ${key}: ${status}`);
});

console.log('\n📊 Summary:');
const enabledCount = Object.values(flags).filter(v => v).length;
const totalCount = Object.keys(flags).length;
console.log(`${enabledCount}/${totalCount} flags enabled`);

// Check environment
const env = process.env.NEXT_PUBLIC_VERCEL_ENV || process.env.NODE_ENV || 'development';
console.log(`\n🌍 Environment: ${env}`);