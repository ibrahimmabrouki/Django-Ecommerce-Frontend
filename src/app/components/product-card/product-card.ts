import { Component, computed, inject, input } from '@angular/core';
import { Product } from '../../models/product';
import { MatAnchor, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { EcommerceStore } from '../../ecommerce.store';
import { RouterLink } from '@angular/router';
import { StarRating } from '../star-rating/star-rating';

@Component({
  selector: 'app-product-card',
  imports: [MatAnchor, MatIcon, MatIconButton, RouterLink, StarRating],
  template: `
    <div
      class="relative bg-white cursor-pointer rounded-xl shadow-lg overflow-hidden flex flex-col h-full 
      transition:all duration-200 ease-out hover:translate-y-1 hover:shadow-xl"
    >
      <!-- we use the []because the image has a binding attribute -->
      <img
        [src]="product().imageUrl"
        [alt]="product().name"
        class="w-full h-[300px] object-cover rounded-top"
        [routerLink]="['/product', product().id]"
        [style.view-transition-name]="'product-image-' + product().id"
      />

      <!-- this means that anything that we project from outside will be displayed here -->
      <ng-content />

      <div class="p-5 flex flex-col flex-1">
        <h3 class="text-lg font-semibold text-gray-900 mb-2 leading-tight">
          {{ product().name }}
        </h3>
        <p class="text-sm text-gray-600 mb-4 flex-1 leading-relaxed">
          {{ product().description }}
        </p>

        <app-star-rating class="text-sm " [rating]="product().rating">
          ({{ product().reviewCount }})
        </app-star-rating>

        <!-- add the rating component later here -->
        <div class="text-sm font-medium mb-4">
          {{ product().inStock ? 'In Stock' : 'Out of Stock' }}
        </div>
        <div class="flex items-center justify-between mt-auto">
          <span class="text-2xl font-bold text-gray-900">\${{ product().price.toFixed(2) }}</span>
          <button
            matButton="filled"
            class="flex item-center gap-2"
            [disabled]="!product().inStock"
            (click)="addToCart(product())"
          >
            <mat-icon>add_shopping_cart</mat-icon>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  `,
  styles: ``,
})
export class ProductCard {
  product = input.required<Product>();
  store = inject(EcommerceStore);

  addToCart(product: Product) {
    this.store.addToCart(product);
  }
}
