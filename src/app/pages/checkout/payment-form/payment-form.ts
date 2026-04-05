import { Component } from '@angular/core';
import { ViewPanel } from '../../../directives/view-panel';

// ✅ Correct Angular Material Modules
import { MatIconModule } from '@angular/material/icon';
import { MatRadioModule } from '@angular/material/radio';

@Component({
  selector: 'app-payment-form',
  standalone: true,
  imports: [ViewPanel, MatIconModule, MatRadioModule],
  template: `
    <div appViewPanel>
      <!-- Title -->
      <h2 class="text-2xl font-bold mb-6 flex items-center gap-2">
        <mat-icon>credit_card</mat-icon>
        Payment Options
      </h2>

      <div>
        <p class="text-gray-500 mb-4">Select your preferred payment method:</p>

        <mat-radio-group class="flex flex-col gap-4" [value]="'stripe'">
          <mat-radio-button value="stripe" class="flex items-center gap-3">
            <div class="flex items-center gap-2">
              <mat-icon>credit_card</mat-icon>
              <p>Credit/Debit Card (Stripe)</p>
            </div>
          </mat-radio-button>

          <!-- Optional extra option -->
          <mat-radio-button value="cash" class="flex items-center gap-3">
            <div class="flex items-center gap-2">
              <mat-icon>money</mat-icon>
              <p>Cash on Delivery</p>
            </div>
          </mat-radio-button>
        </mat-radio-group>
      </div>
    </div>
  `,
})
export class PaymentForm {}
