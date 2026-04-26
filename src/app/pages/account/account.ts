import { Component, inject, signal, Type } from '@angular/core';
import { BackButton } from '../../components/back-button/back-button';
import { EcommerceStore } from '../../ecommerce.store';
import { AccountOptionCard } from './account-option-card/account-option-card';
import { ProfileCard } from './profile-card/profile-card';
import { AccountDetailsCard } from './account-details-card/account-details-card';
import { DatePipe } from '@angular/common';

import { AccountOverlay } from './account-overlay/account-overlay';
import { AddressDailog } from './dailog/address-dailog/address-dailog';
import { PreferenceDailog } from './dailog/preference-dailog/preference-dailog';

@Component({
  selector: 'app-account',
  standalone: true,
  imports: [BackButton, AccountOptionCard, ProfileCard, AccountDetailsCard, DatePipe, AccountOverlay, PreferenceDailog],
  template: `
    <div class="relative min-h-screen bg-[var(--color-bg)] overflow-hidden">
      <div class="relative mx-auto max-w-[1200px] px-4 py-6 md:px-6">
        <app-back-button class="mb-6" navigateTo="/products/all">
          Continue Shopping
        </app-back-button>

        <div class="mx-auto max-w-[900px] w-full">
          <div class="mb-14">
            <app-profile-card
              class="w-full"
              [name]="store.user()?.name || 'Guest User'"
              [email]="store.user()?.email || ''"
              [imageUrl]="store.user()?.imageUrl ?? null"
            />
          </div>

          <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
            <app-account-details-card
              icon="person"
              title="Account Details"
              description="View your personal details."
              [email]="store.user()?.email || ''"
              [dateJoined]="
                store.user()?.createdAt ? (store.user()!.createdAt | date: 'mediumDate') : ''
              "
            />

            <app-account-option-card
              icon="receipt_long"
              title="Orders"
              description="Track your orders."
            />

            <app-account-option-card
              icon="notifications"
              title="Notifications"
              description="Manage notifications."
            />

            <app-account-option-card
              icon="location_on"
              title="Location"
              description="Manage addresses."
              (cardClick)="openOverlay(AddressDailog)"
            />

            <app-account-option-card
              icon="tune"
              title="Preferences"
              description="Control preferences."
              (cardClick)="openOverlay(PreferenceDailog)"
            />
          </div>
        </div>
      </div>

      @if (overlaySet()) {
        <app-account-overlay
          [component]="overlay()!.component"
          (close)="closeOverlay()"
        ></app-account-overlay>
      }
    </div>
  `,
})
export default class Account {
  store = inject(EcommerceStore);

  readonly AddressDailog = AddressDailog;
  readonly PreferenceDailog = PreferenceDailog;

  overlay = signal<{ component: Type<any> } | null>(null);
  overlaySet = signal(false);

  openOverlay(component: Type<any>) {
    this.overlay.set({ component });
    this.overlaySet.set(true);
  }

  closeOverlay() {
    this.overlay.set(null);
    this.overlaySet.set(false);
  }
}
