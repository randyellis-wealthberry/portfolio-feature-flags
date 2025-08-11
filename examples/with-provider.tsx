/**
 * Examples using the FeatureFlagProvider for centralized management
 */

import React from 'react';
import { 
  FeatureFlagProvider, 
  FeatureGate, 
  useFeatureFlagContext 
} from '../lib';

// Example: App wrapper with provider
export function App() {
  // You can override flags for testing
  const overrides = {
    betaFeatures: true, // Force beta features on
  };
  
  return (
    <FeatureFlagProvider overrides={overrides}>
      <Header />
      <MainContent />
      <Footer />
    </FeatureFlagProvider>
  );
}

// Example: Using FeatureGate component
function Header() {
  return (
    <header>
      <h1>My Portfolio</h1>
      
      {/* Only show beta badge if beta features are enabled */}
      <FeatureGate flag="betaFeatures">
        <span className="beta-badge">BETA</span>
      </FeatureGate>
      
      {/* Show different nav based on flag with fallback */}
      <FeatureGate 
        flag="newProjectShowcase"
        fallback={<ClassicNav />}
      >
        <ModernNav />
      </FeatureGate>
    </header>
  );
}

// Example: Using context hook
function MainContent() {
  const { flags, isEnabled } = useFeatureFlagContext();
  
  return (
    <main>
      {/* Check multiple flags */}
      {isEnabled('analyticsEnhanced') && (
        <AnalyticsDashboard />
      )}
      
      {/* Access all flags */}
      <div className="debug-info">
        Current flags: {JSON.stringify(flags, null, 2)}
      </div>
      
      {/* Conditional rendering based on multiple flags */}
      {flags.experimentalAnimations && flags.performanceMode && (
        <OptimizedAnimations />
      )}
    </main>
  );
}

// Example: Nested feature gates
function Footer() {
  return (
    <footer>
      <FeatureGate flag="newsletterEnabled">
        <div className="newsletter-section">
          <h3>Stay Updated</h3>
          <FeatureGate flag="analyticsEnhanced">
            <p>Join 1,000+ subscribers!</p>
          </FeatureGate>
          <NewsletterForm />
        </div>
      </FeatureGate>
    </footer>
  );
}

// Placeholder components
function ClassicNav() {
  return <nav>Classic Navigation</nav>;
}

function ModernNav() {
  return <nav>Modern Navigation</nav>;
}

function AnalyticsDashboard() {
  return <div>Analytics Dashboard</div>;
}

function OptimizedAnimations() {
  return <div>Optimized Animations</div>;
}

function NewsletterForm() {
  return <form>Newsletter Form</form>;
}