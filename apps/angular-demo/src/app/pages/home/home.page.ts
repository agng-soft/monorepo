import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [MatCardModule, MatButtonModule],
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title>Welcome</mat-card-title>
        <mat-card-subtitle>angular-demo application</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <p>This is the home page. Add your content here.</p>
      </mat-card-content>
      <mat-card-actions>
        <button mat-button color="primary">Get Started</button>
      </mat-card-actions>
    </mat-card>
  `,
  styles: [`
    mat-card { max-width: 480px; margin: 32px auto; }
  `],
})
export class HomePage {}
