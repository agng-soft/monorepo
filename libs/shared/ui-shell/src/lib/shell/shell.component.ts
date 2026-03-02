import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs/operators';
import { BrandLogoComponent } from '@monorepo/shared/ui';
import { SHELL_APP_ICON, SHELL_APP_TITLE, SHELL_NAV_ITEMS } from '../shell.tokens';

@Component({
  selector: 'shared-shell',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatDividerModule,
    BrandLogoComponent,
  ],
  templateUrl: './shell.component.html',
  styleUrl: './shell.component.scss',
})
export class ShellComponent {
  protected readonly navItems = inject(SHELL_NAV_ITEMS);
  protected readonly appTitle = inject(SHELL_APP_TITLE);
  protected readonly appIcon = inject(SHELL_APP_ICON);

  private readonly breakpointObserver = inject(BreakpointObserver);

  /** True when viewport is Handset (mobile). */
  protected readonly isHandset = toSignal(
    this.breakpointObserver
      .observe(Breakpoints.Handset)
      .pipe(map((result) => result.matches)),
    { initialValue: false }
  );

  /** Sidenav mode: 'side' on desktop pins it; 'over' on mobile overlays it. */
  protected readonly sidenavMode = computed(() =>
    this.isHandset() ? ('over' as const) : ('side' as const)
  );

  /** Manual toggle for mobile hamburger button. */
  protected readonly mobileOpen = signal(false);

  protected toggleSidenav(): void {
    this.mobileOpen.update((v) => !v);
  }

  protected get opened(): boolean {
    return this.isHandset() ? this.mobileOpen() : true;
  }
}
