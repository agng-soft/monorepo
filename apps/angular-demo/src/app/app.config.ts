import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideSharedTheme } from '@monorepo/shared/theme';
import { SHELL_APP_ICON, SHELL_APP_TITLE, SHELL_NAV_ITEMS } from '@monorepo/shared/ui-shell';
import { appRoutes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(appRoutes, withComponentInputBinding()),
    ...provideSharedTheme(),

    // ── Shell configuration ──────────────────────────────────────────
    { provide: SHELL_APP_TITLE, useValue: 'Angular Demo' },
    { provide: SHELL_APP_ICON, useValue: 'dashboard' },
    {
      provide: SHELL_NAV_ITEMS,
      useValue: [
        { label: 'Home', route: '/', icon: 'home' },
        // Add more nav items here as you create new pages
      ],
    },
  ],
};
