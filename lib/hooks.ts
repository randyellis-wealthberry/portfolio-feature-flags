/**
 * React hooks for feature flags
 */

import { useEffect, useState } from 'react';
import { getFlag, getFlags, type FeatureFlags } from './flags';

/**
 * Hook to get a single feature flag value
 * @param flag - The flag name to check
 * @returns boolean value of the flag
 */
export function useFeatureFlag(flag: keyof FeatureFlags): boolean {
  const [value, setValue] = useState(() => getFlag(flag));

  useEffect(() => {
    // Re-evaluate on mount in case of client/server mismatch
    setValue(getFlag(flag));
  }, [flag]);

  return value;
}

/**
 * Hook to get all feature flags
 * @returns All feature flags as an object
 */
export function useFeatureFlags(): FeatureFlags {
  const [flags, setFlags] = useState(() => getFlags());

  useEffect(() => {
    // Re-evaluate on mount in case of client/server mismatch
    setFlags(getFlags());
  }, []);

  return flags;
}

/**
 * Hook to check if any of the provided flags are enabled
 * @param flags - Array of flag names to check
 * @returns true if any flag is enabled
 */
export function useAnyFeatureFlag(flags: (keyof FeatureFlags)[]): boolean {
  const [value, setValue] = useState(() => 
    flags.some(flag => getFlag(flag))
  );

  useEffect(() => {
    setValue(flags.some(flag => getFlag(flag)));
  }, [flags]);

  return value;
}

/**
 * Hook to check if all of the provided flags are enabled
 * @param flags - Array of flag names to check
 * @returns true if all flags are enabled
 */
export function useAllFeatureFlags(flags: (keyof FeatureFlags)[]): boolean {
  const [value, setValue] = useState(() => 
    flags.every(flag => getFlag(flag))
  );

  useEffect(() => {
    setValue(flags.every(flag => getFlag(flag)));
  }, [flags]);

  return value;
}