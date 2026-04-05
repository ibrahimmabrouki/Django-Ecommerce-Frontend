import { Component, inject } from '@angular/core';
import { ViewPanel } from '../../../directives/view-panel';
import { EcommerceStore } from '../../../ecommerce.store';
import { ShowCartItem } from '../../show-cart-item/show-cart-item';  

@Component({
  selector: 'app-list-cart-items',
  imports: [ViewPanel, ShowCartItem],
  template: ` <div appViewPanel>
    <h2 class="text-2xl font-bold mb-4">Cart Items ({{ store.CartCount() }})</h2>
    <div class = "flex flex-col gap-6">
        @for(item of store.cartItems(); track item.product.id) {
          <app-show-cart-item [item]="item"></app-show-cart-item>
        }
    </div>
  </div> `,
  styles: ``,
})
export class ListCartItems {
  store = inject(EcommerceStore);
}

//directive are reusable pieces of logic that we can attach to the DOM element
// attribute Directive: that is used to controle the appearance of the DOM element
// strucural Directive: that is used to control the structure of the DOM element (like ngIf, ngFor) =>can change the struture of the DOM
