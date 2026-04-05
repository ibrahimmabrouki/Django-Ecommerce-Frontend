import { Component, inject, computed } from '@angular/core';
import { ViewPanel } from '../../directives/view-panel';
import { EcommerceStore } from '../../ecommerce.store';
import { CartItem } from '../../models/cart';

@Component({
  selector: 'app-summarize-order',
  imports: [ViewPanel],
  template: `<div appViewPanel>
    <h2 class="text-2xl" font-bold mb-4>Order Summary</h2>
    
    <div class="space-y-2 pb-4">
        <ng-content select="[checkoutItems]"/>
    </div>
    <div class="space-y-3 text-lg pt-4 border-t">
      <div class="flex justify-between">
        <span>Subtotal:</span>
        <span>\${{ subtotal() }}</span>
      </div>

      <div class="flex justify-between">
        <span>Tax:</span>
        <span>\${{ tax() }}</span>
      </div>

      <div class="flex justify-between border-t pt-3 font-bold ">
        <span>Total:</span>
        <span>\${{ total() }}</span>
      </div>
    </div>

    <!-- in the product card we added the <ng.content/> where whatever content we want to displat in that place we are doing to added in the component 
     that will includes <ng-content/> and it will be taking this place dynamically. but what if we want to pass multiple contents from the parent content 
     we are going to use the same approach but this time we will have a select property that will act as default attribute in the <ng-content/> and based on that we can map the content
     being passed -->

     <ng-content select="[actionButtons]"/> 
  </div> `,
  styles: ``,
})
export class SummarizeOrder {
  store = inject(EcommerceStore);
  subtotal = computed(() =>
    this.store
      .cartItems()
      .reduce((acc: number, item: CartItem) => acc + item.product.price * item.quantity, 0)
      .toFixed(2),
  );

  tax = computed(() => (parseFloat(this.subtotal()) * 0.1).toFixed(2));

  total = computed(() => (parseFloat(this.subtotal()) + parseFloat(this.tax())).toFixed(2));
}
