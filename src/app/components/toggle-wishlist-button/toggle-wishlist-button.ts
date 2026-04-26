import { Component, inject, input } from '@angular/core';
import { Product } from '../../models/product.models';
import { EcommerceStore } from '../../ecommerce.store';
import { computed } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';


@Component({
  selector: 'app-toggle-wishlist-button',
  imports: [MatIconButton, MatIcon],
  template: `
    <button
      class="w-10 h-10 rounded-full !bg-white border-0 shadow-md flex items-center justify-center cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-110"
      mat-icon-button
      [class]="isInWhishlist() ? '!text-red-500' : '!text-gray-400'"
      (click)="toggleWishlist(product())"
    >
      <mat-icon>{{ isInWhishlist() ? 'favorite' : 'favorite_border' }}</mat-icon>
    </button>
  `,
  styles: ``,
})
export class ToggleWishlistButton {
  product = input.required<Product>();
  store = inject(EcommerceStore);

  isInWhishlist = computed(
    () => this.store.wishlistItems().find((p) => p.id === this.product().id) !== undefined,
  );
  toggleWishlist(product: Product) {
    if (this.isInWhishlist()) {
      this.store.removeFromWishlist(product);
    } else {
      this.store.addToWishlist(product);
    }
  }
}
