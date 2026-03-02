import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/**
 * Root bootstrap component — just mounts the router.
 * The ShellComponent is the layout route defined in app.routes.ts.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: '<router-outlet />',
})
export class App {}
