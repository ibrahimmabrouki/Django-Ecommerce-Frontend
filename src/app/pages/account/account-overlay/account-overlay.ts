import { Component, input, output, Type } from '@angular/core';
import { NgComponentOutlet } from '@angular/common';
import { MatIcon } from '@angular/material/icon';
import { MatIconButton } from '@angular/material/button';

@Component({
  selector: 'app-account-overlay',
  standalone: true,
  imports: [NgComponentOutlet, MatIcon, MatIconButton],
  template: `
    <div
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm"
      (click)="close.emit()"
    >
      <div
        class="relative flex flex-col w-full max-w-[950px] max-h-[90vh] overflow-y-auto rounded-[20px]
           border border-[var(--color-border)] bg-white/95 p-6
           shadow-[0_30px_80px_rgba(0,0,0,0.20)]"
        (click)="$event.stopPropagation()"
      >
        <!-- Close button -->
        <div
          mat-icon-button
          class="absolute top-4 right-4 flex items-center justify-center  w-8 h-8 rounded-full bg-gray-300 text-gray-600 transition duration-200 group-hover:bg-gray-200
             hover:bg-gray-200 hover:text-gray-800 transition duration-300 transform hover:scale-110 hover:shadow-lg hover:text-red-800"
          (click)="close.emit()"
        >
          <mat-icon>close</mat-icon>
        </div>

        <!-- Centered Content -->
        <div class="flex justify-center items-center pt-10">
          <ng-container *ngComponentOutlet="component()"></ng-container>
        </div>
      </div>
    </div>
  `,
})
export class AccountOverlay {
  component = input.required<Type<any>>();
  close = output<void>();
}
