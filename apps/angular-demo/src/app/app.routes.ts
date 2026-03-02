import { Route } from '@angular/router';
import { ShellComponent } from '@monorepo/shared/ui-shell';

export const appRoutes: Route[] = [
  {
    path: '',
    component: ShellComponent,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/home/home.page').then((m) => m.HomePage),
      },
      // Add more child routes here:
      // { path: 'about', loadComponent: () => import('./pages/about/about.page').then(m => m.AboutPage) },
    ],
  },
  { path: '**', redirectTo: '' },
];
