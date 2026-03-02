import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { EnvironmentProviders, Provider } from '@angular/core';

/**
 * Provides the default Material-related providers.
 * Call this in every app's `appConfig.providers` array.
 */
export function provideSharedTheme(): (Provider | EnvironmentProviders)[] {
  return [provideAnimationsAsync()];
}
