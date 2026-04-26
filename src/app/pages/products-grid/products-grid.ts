import { Component, effect, inject, input, signal, viewChild, ElementRef } from '@angular/core';
import { ProductCard } from '../../components/product-card/product-card';
import { MatSidenavContainer, MatSidenavContent, MatSidenav } from '@angular/material/sidenav';
import { MatNavList, MatListItem, MatListItemTitle } from '@angular/material/list';
import { RouterLink } from '@angular/router';
import { TitleCasePipe } from '@angular/common';
import { EcommerceStore } from '../../ecommerce.store';
import { ToggleWishlistButton } from '../../components/toggle-wishlist-button/toggle-wishlist-button';

@Component({
  selector: 'app-products-grid',
  host: {
    class: 'block h-full',
  },
  imports: [
    ProductCard,
    MatSidenavContainer,
    MatSidenavContent,
    MatSidenav,
    MatNavList,
    MatListItem,
    MatListItemTitle,
    RouterLink,
    TitleCasePipe,
    ToggleWishlistButton,
  ],
  template: `
    <mat-sidenav-container class="h-full">
      <mat-sidenav mode="side" opened="true">
        <div class="p-6">
          <h2 class="text-lg text-gray-900">Categories</h2>
          <mat-nav-list>
            @for (cat of store.categories(); track cat) {
              <a
                mat-list-item
                class="my-2 cursor-pointer rounded-md"
                [routerLink]="['/products', cat.name.toLowerCase()]"
                [activated]="cat.name.toLowerCase() === category().toLowerCase()"
              >
                <span
                  matListItemTitle
                  class="font-medium"
                  [style.color]="cat.name.toLowerCase() === category().toLowerCase() ? 'white' : null"
                >
                  {{ cat.name | titlecase }}
                </span>
              </a>
            }
          </mat-nav-list>
        </div>
      </mat-sidenav>
      <mat-sidenav-content class="bg-gray-100 p-6 h-full">
        <h1 class="text-2xl font-bold text-gray-900 mb-1">{{ category() | titlecase }}</h1>
        <p class="text-base text-gray-600 mb-6">
          {{ store.filteredProducts().length }} products found
        </p>
        <div class="responsive-grid">
          @for (product of store.filteredProducts(); track product.id) {
            <app-product-card [product]="product">
              <app-toggle-wishlist-button
                class="!absolute z-10 top-3 right-3"
                [product]="product"
                [style.view-transition-name]="'wishlist-button-' + product.id"
              />
            </app-product-card>
          }
        </div>
        @if (store.hasMore()) {
          <div #scrollSentinel class="flex justify-center p-8 w-full">
            @if (store.loading()) {
              <p>Loading more amazing products...</p>
            }
          </div>
        } @else if (store.products().length > 0) {
          <p class="text-center text-gray-500 p-8">You've reached the end of the list!</p>
        }
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: ``,
})
export default class ProductsGrid {
  // this will be passed from the route parameter, so when we navigate to /products/:category, the value of the category parameter in the route will be automatically bound to the category input of this component, and we can use this category input to filter the products based on the selected category
  category = input<string>('All');

  store: any = inject(EcommerceStore);
  // now we will have access to the filteredProducts and category as computed and signal from the store, so we can use them in our template to display the products based on the selected category

  sentinel = viewChild('scrollSentinel', { read: ElementRef });

  constructor() {
    effect(() => {
      this.store.setCategory(this.category().toLowerCase());
    });

    effect((onCleanup) => {
      const element = this.sentinel()?.nativeElement;
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) this.store.loadProducts();
        },
        { threshold: 0.1 },
      );
      observer.observe(element);

      onCleanup(() => {
        observer.disconnect();
      });
    });
  }
}
