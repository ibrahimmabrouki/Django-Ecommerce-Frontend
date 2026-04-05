import { Component, effect, inject, input, signal } from '@angular/core';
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
            @for (cat of categories(); track cat) {
              <a
                mat-list-item
                class="my-2 cursor-pointer rounded-md"
                [routerLink]="['/products', cat.toLowerCase()]"
                [activated]="cat.toLowerCase() === category().toLowerCase()"
              >
                <span
                  matListItemTitle
                  class="font-medium"
                  [style.color]="cat.toLowerCase() === category().toLowerCase() ? 'white' : null"
                >
                  {{ cat | titlecase }}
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
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: ``,
})
export default class ProductsGrid {
  // this will be passed from the route parameter, so when we navigate to /products/:category, the value of the category parameter in the route will be automatically bound to the category input of this component, and we can use this category input to filter the products based on the selected category
  category = input<string>('All');

  // we dont need all of the following because we are injecting the ngrx/signal global store.

  // // we are going to use signals to set the products data since signals acts as containers for reactive data, and they are designed to work seamlessly with Angular's change detection mechanism, making it easier to manage and update the state of our application in a reactive way.
  // // angular is going to track the changes in the products signal and update the UI accordingly whenever there is a change in the products data, this way we can ensure that our UI is always in sync with the underlying data without having to manually trigger change detection or worry about performance issues that can arise from unnecessary updates.
  // products = signal<Product[]>([
  //   {
  //     id: '1',
  //     name: 'Modern Chair',
  //     description: 'A comfortable modern chair with wooden legs.',
  //     imageUrl: 'https://images.unsplash.com/photo-1582582429416-8c8f8c2d7b42?w=400',
  //     rating: 4.5,
  //     reviewCount: 120,
  //     inStock: true,
  //     category: 'Furniture',
  //     price: 89.99,
  //   },
  //   {
  //     id: '2',
  //     name: 'Wireless Headphones',
  //     description: 'Noise-cancelling over-ear headphones with long battery life.',
  //     imageUrl: 'https://images.unsplash.com/photo-1518444022763-2e2b3f6a6f0e?w=400',
  //     rating: 4.7,
  //     reviewCount: 340,
  //     inStock: true,
  //     category: 'Electronics',
  //     price: 199.99,
  //   },
  //   {
  //     id: '3',
  //     name: 'Running Shoes',
  //     description: 'Lightweight running shoes designed for maximum comfort.',
  //     imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
  //     rating: 4.3,
  //     reviewCount: 210,
  //     inStock: false,
  //     category: 'Sports',
  //     price: 129.99,
  //   },
  //   {
  //     id: '4',
  //     name: 'Smart Watch',
  //     description: 'Track your fitness and notifications with this sleek smartwatch.',
  //     imageUrl: 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?w=400',
  //     rating: 4.6,
  //     reviewCount: 500,
  //     inStock: true,
  //     category: 'Electronics',
  //     price: 249.99,
  //   },
  //   {
  //     id: '5',
  //     name: 'Coffee Maker',
  //     description: 'Brew perfect coffee every morning with ease.',
  //     imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400',
  //     rating: 4.2,
  //     reviewCount: 150,
  //     inStock: true,
  //     category: 'Home',
  //     price: 79.99,
  //   },
  //   {
  //     id: '6',
  //     name: 'Backpack',
  //     description: 'Durable and spacious backpack for everyday use.',
  //     imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400',
  //     rating: 4.4,
  //     reviewCount: 95,
  //     inStock: true,
  //     category: 'Accessories',
  //     price: 59.99,
  //   },
  //   {
  //     id: '7',
  //     name: 'Gaming Mouse',
  //     description: 'High precision mouse with customizable RGB lighting.',
  //     imageUrl: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=400',
  //     rating: 4.8,
  //     reviewCount: 420,
  //     inStock: true,
  //     category: 'Electronics',
  //     price: 49.99,
  //   },
  //   {
  //     id: '8',
  //     name: 'Desk Lamp',
  //     description: 'LED desk lamp with adjustable brightness levels.',
  //     imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',
  //     rating: 4.1,
  //     reviewCount: 60,
  //     inStock: false,
  //     category: 'Home',
  //     price: 34.99,
  //   },
  // ]);

  // //computed is read only signal the is derived from other signals and it will be updated whenever the signals that it depends on are updated, so we can use computed to create a filtered list of products based on the selected category, and this way we can ensure that our UI is always showing the correct products based on the selected category without having to manually filter the products in the template or trigger change detection.
  // // so in this case, the filteredProducts computed signal will automatically update whenever the category input or the products signal changes, and it will return a new array of products that match the selected category, this way we can easily display the filtered products in our template by simply using the filteredProducts signal.
  // filteredProducts = computed(() => {
  //   if (this.category() === 'all') {
  //     return this.products();
  //   }
  //   return this.products().filter(
  //     (p) => p.category.toLowerCase() === this.category().toLowerCase(),
  //   );
  // });

  store: any = inject(EcommerceStore);
  // now we will have access to the filteredProducts and category as computed and signal from the store, so we can use them in our template to display the products based on the selected category

  categories = signal<string[]>([
    'All',
    'Furniture',
    'Electronics',
    'Sports',
    'Home',
    'Accessories',
  ]);

  constructor() {
    effect(() => {
      this.store.setCategory(this.category().toLowerCase());
    });
  }
}
