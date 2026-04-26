import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    // this means that if the user navigates to the root path they will be redirected to the /products route, this is useful because we want to show the products grid as the default page when the user opens the application
    redirectTo: 'products/all',
  },
  {
    // this means that the products category

    path: 'products/:category',
    // this is for lazy loading so if the user navigates to the /products route, the products-grid component will be loaded, and this will help in reducing the initial load time of the application, because the products-grid component will only be loaded when the user navigates to the /products route
    loadComponent: () => import('./pages/products-grid/products-grid'),
  },
  {
    // this route will be used to fetch that prodct detials to display them
    path: 'product/:productId',
    loadComponent: () => import('./pages/view-product-detial/view-product-detial'),
  },
  {
    path: 'wishlist',
    // this is for lazy loading so if the user navigates to the /wishlist route, the my-wishlist component will be loaded, and this will help in reducing the initial load time of the application, because the my-wishlist component will only be loaded when the user navigates to the /wishlist route
    loadComponent: () => import('./pages/my-wishlist/my-wishlist'),
  },

  {
    path: 'cart',
    loadComponent: () => import('./pages/view-cart/view-cart'),
  },

  {
    path: 'checkout',
    loadComponent: () => import('./pages/checkout/checkout'),
  },

  {
    path: 'order-success',
    loadComponent: () => import('./pages/order-success/order-success'),
  },

  {
    path: 'account',
    loadComponent: () => import('./pages/account/account'),
  },

  {
  path: 'checkout-success',
  loadComponent: () => import('./pages/payment/checkout-success/checkout-success'),
  }
];
