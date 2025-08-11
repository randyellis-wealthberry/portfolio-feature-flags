/**
 * Basic usage examples for portfolio feature flags
 */

import React from 'react';
import { useFeatureFlag, FLAGS } from '../lib';

// Example 1: Simple feature toggle
export function ExperimentalAnimation() {
  const showExperimental = useFeatureFlag('experimentalAnimations');
  
  if (!showExperimental) {
    return <div>Standard animation</div>;
  }
  
  return (
    <div className="experimental-animation">
      Complex WebGL animation component
    </div>
  );
}

// Example 2: Maintenance mode
export function MaintenanceCheck() {
  const isMaintenanceMode = useFeatureFlag('maintenanceMode');
  
  if (isMaintenanceMode) {
    return (
      <div className="maintenance-mode">
        <h1>Site Under Maintenance</h1>
        <p>We'll be back shortly!</p>
      </div>
    );
  }
  
  return null;
}

// Example 3: Project showcase toggle
export function ProjectSection() {
  const useNewLayout = useFeatureFlag('newProjectShowcase');
  
  return (
    <section className="projects">
      {useNewLayout ? (
        <NewProjectGrid />
      ) : (
        <ClassicProjectList />
      )}
    </section>
  );
}

// Example 4: Static flag access (no hook)
export function NewsletterSignup() {
  // Direct access without hook - useful for server components
  if (!FLAGS.newsletterEnabled) {
    return null;
  }
  
  return (
    <form className="newsletter">
      <input type="email" placeholder="Enter your email" />
      <button type="submit">Subscribe</button>
    </form>
  );
}

// Example 5: Performance mode
export function HeavyComponent() {
  const performanceMode = useFeatureFlag('performanceMode');
  
  if (performanceMode) {
    // Render lightweight version
    return <LightweightVersion />;
  }
  
  // Render full version with all features
  return <FullFeaturedVersion />;
}

// Placeholder components for examples
function NewProjectGrid() {
  return <div>New grid layout</div>;
}

function ClassicProjectList() {
  return <div>Classic list layout</div>;
}

function LightweightVersion() {
  return <div>Optimized for performance</div>;
}

function FullFeaturedVersion() {
  return <div>All features enabled</div>;
}