import { Product } from '../models/product.models';
import { Order } from '../models/order';
import { CartItem } from '../models/cart';
import { Category } from '../models/category.model';

import { authService } from '../client-services/auth.service';
import { productService } from '../client-services/product.service';
import { categoryService } from '../client-services/categories';
import { WishlistService } from '../client-services/wishlist.service';

import { withStorageSync } from '@angular-architects/ngrx-toolkit';
import { AddReviewParams, UserReview } from '../models/user-reviews';

import {
  signalStore,
  withComputed,
  withState,
  withMethods,
  patchState,
  signalMethod,
  withHooks,
} from '@ngrx/signals';

import { EcommerceStore } from '../ecommerce.store';
import { computed } from '@angular/core';
import { produce } from 'immer';
import { Toaster } from '../services/toaster';
import { inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { SignInDialog } from '../components/sign-in-dialog/sign-in-dialog';
import { User, SignInParams, SignUpParams } from '../models/user.models';
import { Router } from '@angular/router';

export type CartState = {
  cartItems: CartItem[];
};

export const CartStore = signalStore(
  {
    providedIn: 'root',
  },

  withState({
    cartItems: [] as CartItem[],
  }),

  withMethods(
    (
      store,
      toaster = inject(Toaster),
      router = inject(Router),
      ecommerceStore = inject(EcommerceStore),
    ) => ({
      // here the methods below are for the cart functionality
    //   addToCart: signalMethod((product: Product, quantity = 1) => {
    //     // we are looking for the item in the cart and returning its index so incase we want to add the same item twice for example
    //     const existingItemIndex = store
    //       .cartItems()
    //       .findIndex((item) => item.product.id === product.id);
    //     const updatedCartItems = produce(store.cartItems(), (draft) => {
    //       // not equal to -1 means that this item exists and there is a value
    //       if (existingItemIndex !== -1) {
    //         draft[existingItemIndex].quantity += quantity;
    //         return;
    //       }
    //       // if the item doesn't exist, add it to the cart
    //       draft.push({ product, quantity });
    //     });

    //     patchState(store, { cartItems: updatedCartItems });
    //     toaster.success(
    //       existingItemIndex !== -1
    //         ? `Product ${product.name} quantity updated in cart!`
    //         : `Product ${product.name} added to cart!`,
    //     );
    //   }),

      // setting the item quantity by sending the whole updated number
      setItemQuantity: signalMethod((payload: { productId: number; quantity: number }) => {
        const { productId, quantity } = payload;

        const index = store.cartItems().findIndex((item) => item.product.id === productId);

        if (index === -1) return;

        const updated = produce(store.cartItems(), (draft) => {
          draft[index].quantity = quantity;
        });

        patchState(store, { cartItems: updated });
      }),

      moveToWishlist: signalMethod((product: Product) => {
        // remove from cart
        const updatedCartItems = store.cartItems().filter((item) => item.product.id !== product.id);

        ecommerceStore.addToWishlist(product);

        patchState(store, { cartItems: updatedCartItems });

        toaster.success(`Product ${product.name} moved to wishlist!`);
      }),

      removeFromCart: signalMethod((product: Product) => {
        const updatedCartItems = store.cartItems().filter((item) => item.product.id !== product.id);
        patchState(store, { cartItems: updatedCartItems });
        toaster.success(`Product ${product.name} removed from cart!`);
      }),
    }),
  ),

  withHooks({
    onInit(store) {},
  }),
);
