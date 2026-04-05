import { Component } from '@angular/core';
import { MatToolbar } from '@angular/material/toolbar';
import { HeaderActions } from '../header-actions/header-actions';

@Component({
  selector: 'app-header',
  imports: [MatToolbar, HeaderActions],
  // w-full means that the toolbar will take the full width of the screen, elevated adds a shadow to the toolbar (customized class), and py-2 adds padding to the top and bottom of the toolbar
  template: `
    <mat-toolbar class="w-full elevated py-2">
      <div class="max-w-[1200px] mx-auto w-full flex items-center justify-between">
        <span>Modern Store</span>
        <app-header-actions/>
      </div>
    </mat-toolbar>
  `,
  styles: ``,
})
export class Header {}
