import { Component, inject, input, computed, numberAttribute } from '@angular/core';
import { EcommerceStore } from '../../ecommerce.store';
import { BackButton } from '../../components/back-button/back-button';
import { ProductInfo } from './product-info/product-info';
import { ViewReview } from './view-review/view-review';

@Component({
  selector: 'app-view-product-detial',
  imports: [BackButton, ProductInfo, ViewReview],
  template: `
    <div class="mx-auto max-w-[1200px] py-6 px-4">
      <app-back-button class="mb-6" [navigateTo]="backRoute()"> Continue Shopping </app-back-button>

      @if (store.selectedProduct(); as product) {
        <div class="flex flex-col lg:flex-row gap-8 mb-8">
          <!-- Image -->
          <img
            [src]="product.imageUrl"
            [alt]="product.name"
            class="w-full lg:w-[500px] h-auto lg:h-[500px] object-cover rounded-lg"
            [style.view-transition-name]="'product-image-' + product.id"
          />

          <!-- Info -->
          <div class="flex-1">
            <app-product-info [product]="product"></app-product-info>
          </div>
        </div>
        <app-view-review [product]="product"></app-view-review>
      }
    </div>
  `,
  styles: ``,
})
export default class ViewProductDetial {
  // this will be passed directly from the router when the user navigated to the product details page
  // since we are using the provideRouter(routes, withComponentInputBinding()),so we can directly bing the route parameter to the component input property
  // this attribute is string by default => we need to transform it to a number.
  productId = input.required({ transform: numberAttribute });
  store = inject(EcommerceStore);

  // this constructor is used to some thing similar to the useEffect in react, so we can fetch the product details when the component is initialized, and we can also set the selected product id in the store, so we can use it in other components like the add to cart and add to wishlist buttons to know which product is currently selected
  constructor() {
    // when we use this.productId we are seding the signal itself and this different from using this.productId() because when we use this.productId() we are getting the value of the signal, but when we use this.productId we are getting the signal itself, and this is useful because we can subscribe to the signal in other components and get the updated value whenever it changes, so by setting the product id in the store we can make sure that all the components that are using the selected product id will get the updated value whenever it changes
    this.store.setProductId(this.productId);
    // after setting this id we will call the backend to update the product details in the store, and this way the computed which will be called whenver the state of the store changes will refetch the selected product details from the backend and then update the selectedProduct signal.
  }

  // when the user wants to navigate back i want to let them navigate to the previous page on the same category
  // so i want to create a computed to compute the route

  backRoute = computed(() => {
    return '/products/' + this.store.category().toLowerCase();
  });
}
