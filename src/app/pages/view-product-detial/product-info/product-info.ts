import { Component, input, signal, inject } from '@angular/core';
import { Product } from '../../../models/product';
import { TitleCasePipe } from '@angular/common';
import { StockStatus } from '../stock-status/stock-status';
import { QtySelector } from '../../../components/qty-selector/qty-selector';
import { MatAnchor, MatIconButton } from '@angular/material/button';
import { EcommerceStore } from '../../../ecommerce.store';
import { MatIcon } from '@angular/material/icon';
import { ToggleWishlistButton } from '../../../components/toggle-wishlist-button/toggle-wishlist-button';
import { StarRating } from '../../../components/star-rating/star-rating';

@Component({
  selector: 'app-product-info',
  imports: [
    TitleCasePipe,
    StockStatus,
    QtySelector,
    MatAnchor,
    MatIcon,
    ToggleWishlistButton,
    MatIconButton,
    StarRating,
  ],
  template: `
    <div class="text-xs rounded-md bg-gray-100 px-3 py-1 w-fit mb-3">
      {{ product().category | titlecase }}
    </div>

    <h1 class="text-2xl font-bold mb-2 text-gray-900">
      {{ product().name }}
    </h1>

    <app-star-rating class="text-sm " [rating]="product().rating">
      ({{ product().reviewCount }} reviews)
    </app-star-rating>

    <p class="text-2xl font-bold mb-3 text-gray-900">{{ product().price }}</p>

    <app-stock-status [instock]="product().inStock" class="mb-4"></app-stock-status>

    <p class="font-semibold mt-4 mb-1 text-sm">Description</p>
    <p class="text-sm text-gray-500 bg-gray-50 border border-gray-200 rounded-md p-3 mb-4">
      {{ product().description }}
    </p>

    <div class="flex items-center gap-3 mb-4">
      <span class="text-sm font-medium">Quantity:</span>
      <app-qty-selector
        [quantity]="store.getQuantityByProductId()"
        (qtyUpdated)="store.setItemQuantity({ productId: product().id, quantity: $event })"
      ></app-qty-selector>
    </div>

    <div class="flex items-center gap-3 border-t pt-4">
      <button
        matButton="filled"
        class="flex-1 flex justify-center items-center gap-2 rounded-md !bg-blue-600 !text-white hover:!bg-blue-700 transition
        disabled:!bg-gray-300 disabled:cursor-not-allowed"
        [disabled]="!product().inStock"
        (click)="store.addToCart(product(), quantity())"
      >
        <mat-icon>shopping_cart</mat-icon>
        {{ product().inStock ? 'Add to Cart' : 'Out of Stock' }}
      </button>

      <app-toggle-wishlist-button [product]="product()" />

      <button matIconButton class="border rounded-md">
        <mat-icon>share</mat-icon>
      </button>
    </div>

    <div class="pt-6 flex flex-col gap-2 text-gray-700 text-sm">
      <div class="flex items-center gap-2">
        <mat-icon class="text-gray-500">local_shipping</mat-icon>
        <span>Free shipping on orders over $50</span>
      </div>
      <div class="flex items-center gap-2">
        <mat-icon class="text-gray-500">autorenew</mat-icon>
        <span>30-day return policy</span>
      </div>
      <div class="flex items-center gap-2">
        <mat-icon class="text-gray-500">verified_user</mat-icon>
        <span>1-year warranty included</span>
      </div>
    </div>
  `,
  styles: ``,
})
export class ProductInfo {
  store: any = inject(EcommerceStore);
  product = input.required<Product>();
  quantity = signal(this.store.getQuantityByProductId());
  onQtyUpdated(value: number) {
    console.log('Quantity updated:', this.quantity(), '->', value);
    this.quantity.set(value);
  }
}
