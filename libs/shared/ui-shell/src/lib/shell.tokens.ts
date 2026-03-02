import { InjectionToken } from '@angular/core';
import { NavItem } from './nav-item.model';

/**
 * Provide navigation items for the app shell.
 *
 * Usage in app config:
 *   { provide: SHELL_NAV_ITEMS, useValue: myNavItems }
 */
export const SHELL_NAV_ITEMS = new InjectionToken<NavItem[]>('SHELL_NAV_ITEMS', {
  factory: () => [],
});

/**
 * Application title shown in the shell toolbar and sidenav brand area.
 * Defaults to empty string — apps should override this.
 */
export const SHELL_APP_TITLE = new InjectionToken<string>('SHELL_APP_TITLE', {
  factory: () => '',
});

/**
 * Material icon name for the brand logo in the sidenav.
 * Defaults to 'hub'.
 */
export const SHELL_APP_ICON = new InjectionToken<string>('SHELL_APP_ICON', {
  factory: () => 'hub',
});
