import { Component, inject } from '@angular/core';
import { MatToolbar } from '@angular/material/toolbar';
import { HeaderActions } from '../header-actions/header-actions';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [MatToolbar, HeaderActions],
  // w-full means that the toolbar will take the full width of the screen, elevated adds a shadow to the toolbar (customized class), and py-2 adds padding to the top and bottom of the toolbar
  template: `
    <mat-toolbar class="w-full elevated py-2">
      <div class="max-w-[1200px] mx-auto w-full flex items-center justify-between">
        <button
          class="cursor-pointer text-2xl font-semibold text-gray-800 transition-all duration-300
                 hover:text-blue-600 hover:scale-105 active:scale-95"
        >
          <span (click)="refresh()">Modern Store</span>
        </button>
        <app-header-actions />
      </div>
    </mat-toolbar>
  `,
  styles: ``,
})
export class Header {
  router = inject(Router);
  refresh() {
    this.router.navigate(['/']);
  }
}
