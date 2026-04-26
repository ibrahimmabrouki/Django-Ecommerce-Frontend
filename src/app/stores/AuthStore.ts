import { signalStore, withState, withMethods, patchState, signalMethod } from '@ngrx/signals';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { Toaster } from '../services/toaster';
import { User, SignInParams } from '../models/user.models';
import { authService } from '../client-services/auth.service';
import { WishlistStore } from './WishlistStore';

export type AuthState = {
  user: User | undefined;
  loading: boolean;
};

export const AuthStore = signalStore(
  { providedIn: 'root' },

  withState<AuthState>({
    user: undefined,
    loading: false,
  }),

  withMethods((store,
    toaster = inject(Toaster),
    router = inject(Router),
    wishlistStore = inject(WishlistStore)
  ) => ({

    // 🔹 LOGIN
    signIn: signalMethod(async ({ email, password, checkout }: SignInParams) => {
      patchState(store, { loading: true });

      try {
        const user = await authService.login({ email, password });

        if (!user) throw new Error();

        patchState(store, { user, loading: false });

        // 🔥 trigger wishlist sync
        const localWishlist = wishlistStore.wishlistItems();
        await wishlistStore.syncAfterLogin(localWishlist);

        router.navigate([checkout ? '/checkout' : '/']);
        toaster.success('Login successful!');

      } catch {
        patchState(store, { loading: false });
        toaster.error('Sign in failed!');
      }
    }),

    signOut: signalMethod(async () => {
      await authService.logout();

      patchState(store, { user: undefined });

      wishlistStore.clearWishlist(undefined);

      router.navigate(['/']);
      toaster.success('Logged out!');
    }),

    loadCurrentUser: signalMethod(async () => {
      try {
        const user = await authService.getCurrentUser();

        if (user) {
          patchState(store, { user });

          await wishlistStore.loadWishlist(undefined);
        } else {
          patchState(store, { user: undefined });
        }

      } catch {
        patchState(store, { user: undefined });
      }
    }),

  }))
);