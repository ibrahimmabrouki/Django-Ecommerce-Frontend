import { Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { EcommerceStore } from '../../../ecommerce.store';

@Component({
  selector: 'app-checkout-success',
  standalone: true,
  imports: [MatIconModule, MatButtonModule, RouterLink],
  template: `
    <div class="flex justify-center items-center min-h-[calc(100vh-64px)] bg-gray-50 px-4">
      <div class="bg-white rounded-xl shadow-md p-8 max-w-md w-full text-center">
        <!-- Icon -->
        <div class="flex justify-center mb-4">
          <mat-icon class="!text-green-500 text-[64px] w-[64px] h-[64px]"> check_circle </mat-icon>
        </div>

        <!-- Title -->
        <h2 class="text-2xl font-bold text-green-600 mb-2">Order Successful!</h2>

        <!-- Description -->
        <p class="text-gray-600 text-sm leading-relaxed mb-4">
          Thank you for your purchase! Your order has been confirmed and will be shipped soon.
        </p>

        <!-- Secondary text -->
        <p class="text-gray-500 text-sm mb-6">
          You will receive an email confirmation shortly with your order details and tracking
          information.
        </p>

        <!-- Button -->
        <button mat-flat-button color="primary" class="w-full" routerLink="/">
          Continue Shopping
        </button>
      </div>
    </div>
  `,
})
export default class CheckoutSuccess {
  store: any = inject(EcommerceStore);
  ngOnInit() {
    this.store.clearCart();
    const params = new URLSearchParams(window.location.search);

    const sessionId = params.get('session_id');

    console.log('Payment success, session:', sessionId);
  }
}
