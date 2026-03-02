import { Component, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

/**
 * Presentational brand logo / app icon.
 * Drop it into the shell's [shell-logo] slot.
 *
 * Usage:
 *   <shared-brand-logo [appName]="'My App'" [iconName]="'hub'" />
 */
@Component({
  selector: 'shared-brand-logo',
  standalone: true,
  imports: [MatIconModule],
  template: `
    <div class="brand-logo">
      <mat-icon class="brand-logo__icon">{{ iconName() }}</mat-icon>
      @if (appName()) {
        <span class="brand-logo__name">{{ appName() }}</span>
      }
    </div>
  `,
  styles: [`
    .brand-logo {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .brand-logo__icon {
      font-size: 32px;
      width: 32px;
      height: 32px;
      color: var(--mat-sys-primary);
    }
    .brand-logo__name {
      font: var(--mat-sys-title-medium);
      color: var(--mat-sys-on-surface);
      font-weight: 700;
    }
  `],
})
export class BrandLogoComponent {
  readonly appName = input('');
  readonly iconName = input('hub');
}
