import { Component, input, signal } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-account-details-card',
  standalone: true,
  imports: [MatIcon],
  template: `
    <div
      class="group w-full rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 text-left shadow-[0_4px_12px_var(--color-shadow)] transition duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(0,0,0,0.12)]"
      (mouseenter)="showDetails.set(true)"
      (mouseleave)="showDetails.set(false)"
    >
      <div class="flex items-start gap-4">
        <!-- icon -->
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

        <div
          class="ml-auto flex items-center justify-center w-8 h-8 rounded-full bg-gray-300 text-gray-600 transition duration-300 group-hover:bg-gray-200 hover:shadow-lg"
        >
          <mat-icon
            class="transition-transform duration-300 ease-out"
            [class.rotate-90]="showDetails()"
          >
            chevron_right
          </mat-icon>
        </div>
      </div>

      <div
        class="overflow-hidden transition-all duration-300 ease-out"
        [class.max-h-0]="!showDetails()"
        [class.max-h-40]="showDetails()"
      >
        <div class="mt-4 border-t pt-3 text-sm text-[var(--color-text-muted)]">
          <p><span class="font-medium">Email:</span> {{ email() }}</p>
          <p class="mt-1"><span class="font-medium">Joined:</span> {{ dateJoined() }}</p>
        </div>
      </div>
    </div>
  `,
})
export class AccountDetailsCard {
  icon = input.required<string>();
  title = input.required<string>();
  description = input.required<string>();

  // new inputs
  email = input<string>();
  dateJoined = input<string | null>();

  showDetails = signal(false);
}
