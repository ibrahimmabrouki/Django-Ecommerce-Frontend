import { Component, inject } from '@angular/core';
import { BackButton } from '../../components/back-button/back-button';
import { ShippingForm } from './shipping-form/shipping-form';
import { PaymentForm } from './payment-form/payment-form';
import { SummarizeOrder } from '../../components/summarize-order/summarize-order';
import { EcommerceStore } from '../../ecommerce.store';
import { MatAnchor } from '@angular/material/button';

import { orderService } from '../../client-services/order.service';
@Component({
  selector: 'app-checkout',
  imports: [BackButton, ShippingForm, PaymentForm, SummarizeOrder, MatAnchor],
  template: `
    <div class="mx-auto max-w-[1200px] py-6 px-4">
      <app-back-button class="mb-6" navigateTo="/cart">Back to Cart </app-back-button>

      <h1 class="text-2xl font-bold mb-6">Checkout</h1>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 items-stretch">
        <app-shipping-form class="h-full" />
        <app-payment-form class="h-full" />
      </div>

      <div>
        <app-summarize-order>
          <ng-container checkoutItems>
            @for (item of store.cartItems(); track item.product.id) {
              <div class="flex text-sm justify-between ">
                <span>{{ item.product.name }} x {{ item.quantity }}</span>
                <span>\${{ (item.product.price * item.quantity).toFixed(2) }}</span>
              </div>
            }
          </ng-container>
          <ng-container actionButtons>
            <button
              matButton="filled"
              class="w-full mt-6 py-3"
              [disabled]="!store.cartItems().length"
              (click)="store.placeOrder()"
            >
              {{ store.loading() ? 'Placing Order...' : 'Place Order' }}
            </button>
          </ng-container>
        </app-summarize-order>
      </div>
    </div>
  `,
  styles: ``,
})
export default class Checkout {
  store: any = inject(EcommerceStore);
}
