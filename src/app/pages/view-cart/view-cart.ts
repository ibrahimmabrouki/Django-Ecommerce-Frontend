import { Component, inject } from '@angular/core';
import { BackButton } from '../../components/back-button/back-button';
import { ListCartItems } from './list-cart-items/list-cart-items';
import { TeaseWishlist } from './tease-wishlist/tease-wishlist';
import { SummarizeOrder } from '../../components/summarize-order/summarize-order';
import { MatAnchor } from '@angular/material/button';
import { EcommerceStore } from '../../ecommerce.store';

import { CartService } from '../../client-services/cart.service';
import { CartItem } from '../../models/cart';

@Component({
  selector: 'app-view-cart',
  imports: [BackButton, ListCartItems, TeaseWishlist, SummarizeOrder, MatAnchor],
  template: `
    <div class="mx-auto max-w-[1200px] py-6 px-6 sm:px-6 lg:px-8 md:px-9">
      <app-back-button class="mb-6" navigateTo="/products/all">Continue Shopping</app-back-button>
      <h1 class="text-3xl font-extrabold mb-4">Shopping Cart</h1>

      <app-tease-wishlist class="mb-6 block" />
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2">
          <app-list-cart-items></app-list-cart-items>
        </div>
        <div>
          <app-summarize-order>
            <!-- here we pass it in the ng-container in order to map it to the ng-content 
               and the ng-container is empty container that will be used to hold the content only and not being rendered -->
            <ng-container actionButtons>
              <button
                matButton="filled"
                class="w-full mt-6 py-3"
                (click)="store.proceedToCheckout()"
              >
                Proceed to Checkout
              </button>
            </ng-container>
          </app-summarize-order>
        </div>
      </div>
    </div>
  `,
  styles: ``,
})
export default class ViewCart {
  store: any = inject(EcommerceStore);

  ngOnInit() {
    const params = new URLSearchParams(window.location.search);

    const canceled = params.get('canceled');
    const orderId = params.get('order_id');

    if (canceled && orderId) {
      this.store.cancelOrder(+orderId);

      window.history.replaceState({}, '', window.location.pathname);
    }
  }
}
