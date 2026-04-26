import { signalStore, withState, withMethods, patchState, signalMethod } from '@ngrx/signals';
import { inject } from '@angular/core';
import { produce } from 'immer';
import { Toaster } from '../services/toaster';
import { Product } from '../models/product.models';
import { WishlistService } from '../client-services/wishlist.service';

export type WishlistState = {
  wishlistItems: Product[];
  wishlistLoaded: boolean;
  wishlistSyncStatus: 'idle' | 'syncing' | 'synced';
  localWishListSnapshot: Product[];
};

export const WishlistStore = signalStore(
  { providedIn: 'root' },

  withState<WishlistState>({
    wishlistItems: [],
    wishlistLoaded: false,
    wishlistSyncStatus: 'idle',
    localWishListSnapshot: [],
  }),

  withMethods((store, toaster = inject(Toaster)) => ({

    addToWishlist: signalMethod(async (product: Product) => {
      const exists = store.wishlistItems().some((p) => p.id === product.id);
      if (exists) return;

      try {
        await WishlistService.addToWishlist(product.id);

        const updated = produce(store.wishlistItems(), (draft) => {
          draft.push(product);
        });

        patchState(store, { wishlistItems: updated });

        toaster.success(`Product ${product.name} added to wishlist!`);
      } catch {
        toaster.error('Failed to add item to wishlist.');
      }
    }),

    removeFromWishlist: signalMethod(async (product: Product) => {
      try {
        await WishlistService.removeFromWishlist(product.id);

        const updated = store.wishlistItems().filter((p) => p.id !== product.id);

        patchState(store, { wishlistItems: updated });

        toaster.success(`Product ${product.name} removed from wishlist!`);
      } catch {
        toaster.error('Failed to remove item.');
      }
    }),

    clearWishlist: signalMethod(async () => {
      try {
        await WishlistService.clearWishlist();
        patchState(store, { wishlistItems: [] });
        toaster.success('Wishlist cleared!');
      } catch {
        toaster.error('Failed to clear wishlist.');
      }
    }),

    loadWishlist: signalMethod(async () => {
      try {
        const response = await WishlistService.getWishlist();
        const backendWishlist: Product[] = response.items ?? [];

        patchState(store, {
          wishlistItems: backendWishlist,
          wishlistLoaded: true,
        });
      } catch {
        toaster.error('Failed to load wishlist.');
      }
    }),

    syncAfterLogin: signalMethod(async (localWishlist: Product[]) => {
      patchState(store, {
        localWishListSnapshot: localWishlist,
        wishlistSyncStatus: 'syncing',
      });

      try {
        const response = await WishlistService.getWishlist();
        const backendWishlist: Product[] = response.items ?? [];

        const mergedMap = new Map<number, Product>();

        backendWishlist.forEach((p) => mergedMap.set(p.id, p));
        localWishlist.forEach((p) => mergedMap.set(p.id, p));

        const finalWishlist = Array.from(mergedMap.values());

        const backendIds = new Set(backendWishlist.map((p) => p.id));

        const missingItems = localWishlist.filter((p) => !backendIds.has(p.id));

        await Promise.all(
          missingItems.map((p) => WishlistService.addToWishlist(p.id))
        );

        patchState(store, {
          wishlistItems: finalWishlist,
          wishlistSyncStatus: 'synced',
          localWishListSnapshot: [],
        });

      } catch {
        toaster.error('Wishlist sync failed.');
      }
    }),

  }))
);