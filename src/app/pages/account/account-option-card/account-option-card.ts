import { Component, input, output } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-account-option-card',
  imports: [MatIcon],
  template: `
    <button
      type="button"
      class="group w-full rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 text-left shadow-[0_4px_12px_var(--color-shadow)] transition duration-200 ease-out hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(0,0,0,0.12)]"
      (click)="cardClick.emit()"
    >
      <!-- the emit above is used to create a custom event(click-event) and send it (emit it) to the parent component -->
      <div class="flex items-start gap-4">
        <div
          class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-100 text-[var(--color-primary)] shadow-sm transition duration-200 group-hover:scale-105"
        >
          <mat-icon>{{ icon() }}</mat-icon>
        </div>

        <div class="min-w-0 flex-1">
          <h3 class="text-[18px] font-semibold text-[var(--color-text)]">
            {{ title() }}
          </h3>

          <p class="mt-2 text-[12px] leading-5 text-[var(--color-text-muted)]">
            {{ description() }}
          </p>
        </div>

        <div class="ml-auto flex items-center justify-center w-8 h-8 rounded-full bg-gray-300 text-gray-600 transition duration-200 group-hover:bg-gray-200">
          <mat-icon
            class="text-[var(--color-text-muted)] transition duration-200 group-hover:translate-x-1"
          >
            chevron_right
          </mat-icon>
        </div>
      </div>
    </button>
  `,
  styles: ``,
})
export class AccountOptionCard {
  icon = input.required<string>();
  title = input.required<string>();
  description = input.required<string>();

  // when this child is clicked it emits and event to the parent in output form
  // then the parent can listen to this event and
  cardClick = output<void>();
  // incase data passed => cardClick.emit('orders'); and cardClick = output<string>();
}
