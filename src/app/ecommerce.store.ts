// if we go to the product-card component class we can see that all the data and the computed are written in that file
// so these are all local to the product-card component, but in case we want to share these data of the computed data with other components we will create Ngrx signals store.

// Ngrx signals store is a state management library for Angular applications that is based on the concept of signals. it can be defined withState, withComputed that is built on another signals, withMethods that are used to define the methods that will be used to update the state of the store, also withHooks that is used to define the hooks that will update the state of the store based on the lifecycle of the component.

// this will be a common global store that will be accessable from any where in the applicaion.

// Run the following command ng add @ngrx/signals to add the ngrx signals package to our project

import { Product } from './models/product.models';
import { Order } from './models/order';
import { CartItem } from './models/cart';
import { Category } from './models/category.model';

import { authService } from './client-services/auth.service';
import { productService } from './client-services/product.service';
import { categoryService } from './client-services/categories';
import { WishlistService } from './client-services/wishlist.service';
import { CartService } from './client-services/cart.service';
import { reviewService } from './client-services/review.services';

// using the comman below
//  npm install @angular-architects/ngrx-toolkit

// we can use the
import { payload, withStorageSync } from '@angular-architects/ngrx-toolkit';
import { AddReviewParams, UserReview } from './models/user-reviews';
// by providing a specific key and the state properties that we want to sync with the local storage, this way we can persist the state of our application even after the user refreshes the page or closes the browser, and we can also specify the storage type that we want to use which can be either local storage or session storage based on our needs.
// we will only do the wishlist, cart and user data to be synced with the local storage since we want to persist these data even after the user refreshes the page, but we don't need to persist the products data since we are fetching it from the backend and it is not going to change frequently, so there is no need to persist it in the local storage.

import {
  signalStore,
  withComputed,
  withState,
  withMethods,
  patchState,
  signalMethod,
  withHooks,
} from '@ngrx/signals';
import { NotificationStore } from './stores/notification.store';

import { computed } from '@angular/core';
import { produce } from 'immer';
import { Toaster } from './services/toaster';
import { inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { SetProfileImageDailog } from './components/set-profile-image-dailog/set-profile-image-dailog';
import { SignInDialog } from './components/sign-in-dialog/sign-in-dialog';
import { User, SignInParams, SignUpParams } from './models/user.models';
import { Router } from '@angular/router';
import { paymentService } from './client-services/payment';
import { orderService } from './client-services/order.service';

export type EcommerceState = {
  products: Product[];
  page: number; // to track the current page
  hasMore: boolean; // to track if there are more products
  totalCount: number; // to track the total count of the products in the backend

  categories: Category[];
  category: string;

  // these are the states used to manipulate the wishlist whether the user is logged in or not
  wishlistItems: Product[];
  wishlistLoaded: boolean;
  wishlistSyncStatus: 'idle' | 'syncing' | 'synced';
  localWishListSnapshot: Product[];

  //this will be of different type since here we need to store the products added to the cart and its quantity.
  cartItems: CartItem[];
  cartLoaded: boolean;
  cartSyncStatus: 'idle' | 'syncing' | 'synced';
  localCartSnapshot: CartItem[];
  //this will be used to store the user data after the sign in process is completed successfully, and we can use this data to display the user name in the header for example, or to personalize the user experience in the application.
  //initially when no user logged in it will be undefined, but after the user logged in successfully we will update this user property with the user data that we get from the backend after the sign in process is completed successfully.

  user: User | undefined;
  loading: boolean;

  //to keep track of the selected product in order to display the product detials
  selectedProductId: number | undefined;

  writeReview: boolean;

  onCancelDeleteOrderId: number;
};

// here Iam creating the EcommerceStore that is going to be a global store and accessed from any component in the app. not as defining the state and the methods in the component itself.
// the main idea behind creating the store is to have a centralized place to manage the state of the application, and to be able to share the state and the methods that update the state across different components in the application without having to pass data through multiple levels of the component tree, and also to have a better organization of the code by separating the state management logic from the component logic.
export const EcommerceStore = signalStore(
  {
    // means that this store is going to be provided at the root level of the application, so it is going to be a singleton store that is shared across the entire application,
    // and we can inject this store into any component or service in our application and access the state and the methods defined in this store, this is useful because it allows us to have a centralized state management for our application,
    // and we can easily share data between different components without having to pass data through multiple levels of the component tree.
    providedIn: 'root',
  },

  // here we are defining the initial state of the store by using the withState function, and this initial state is going to be used when the store is first created, and we can update this state later by using the methods that we will define in the withMethods function below.
  withState({
    products: [] as Product[],
    page: 1,
    hasMore: true,
    totalCount: 0,

    categories: [{ id: 0, name: 'All' }] as Category[],
    category: 'all',

    wishlistItems: [] as Product[],
    wishlistLoaded: false,
    wishlistSyncStatus: 'idle',
    localWishListSnapshot: [] as Product[],

    cartItems: [] as CartItem[],
    cartLoaded: false,
    cartSyncStatus: 'idle',
    localCartSnapshot: [] as CartItem[],

    user: undefined as User | undefined,

    loading: false,
    selectedProductId: undefined as number | undefined,
    writeReview: false,
    onCancelDeleteOrderId: undefined as number | undefined,
  }),

  //to keep the wishlist, cart and user data in the local storage so even after the user refreshes the page or closes the browser and comes back to the application they will find their wishlist, cart and user data as it is without losing it, this will enhance the user experience and make it more convenient for the user to use the application without worrying about losing their data.
  withStorageSync({
    key: 'modern-store',
    select: ({ wishlistItems, cartItems }) => ({ wishlistItems, cartItems }),
  }),

  //Computed properties basically defined as functions that are derived from the state properties, and they are used to compute some values based on the state properties
  //that are defined above in the signalSore, and these computed properties are going to be automatically updated whenever the state of the store changes (values in the EcommerceStore above),
  //to define the computed properties that are derived from the state properties
  withComputed(({ category, products, wishlistItems, cartItems, selectedProductId }) => ({
    filteredProducts: computed(() => {
      if (category().toLocaleLowerCase() === 'all') {
        return products();
      }
      return products().filter(
        (p) => p.category.toLocaleLowerCase() === category().toLocaleLowerCase(),
      );
    }),

    // here the computed properties below are for the wishlist functionality
    wishlistCount: computed(() => wishlistItems().length),

    // here the computed properties below are for the cart functionality
    CartCount: computed(() => cartItems().reduce((total, item) => total + item.quantity, 0)),

    // here the computed below are for the selected product functionality
    selectedProduct: computed(() => {
      return products().find((p) => p.id === selectedProductId());
      console.log('Selected product updated is called');
    }),

    getQuantityByProductId: computed(() => {
      const productId = selectedProductId();
      const item = cartItems().find((c) => c.product.id === productId);
      return item ? item.quantity : 1;
    }),
  })),

  //here are the definitions of the methods that will be used to update the state of the store and to perform the actions that are related to the wishlist, cart and authentication functionalities
  //and I am using the immer library to update the state of the store in an immutable way, so I can easliy update the state without worrying about the immutability and without having to create a new copy of the state every time i want to update it
  withMethods(
    (store, toaster = inject(Toaster), matDialog = inject(MatDialog), router = inject(Router)) => ({
      //this method is used to update the category state property in the store, and it is called when the user selects a category from the category filter in the products grid page, and by updating the category state property the filteredProducts computed property will be automatically updated and the products displayed in the UI will be updated based on the selected category.
      setCategory: signalMethod((category: string) => {
        patchState(store, { category });
      }),

      // these methods below are related to the selected product functionality
      setProductId: signalMethod((productId: number) => {
        patchState(store, { selectedProductId: productId });
      }),

      setUser: signalMethod((user: User | undefined) => {
        if (user) {
          patchState(store, { user });
        }

        return user;
      }),

      // these methods below are related to the wishlist functionality
      addToWishlist: signalMethod(async (product: Product) => {
        // prevent duplicates first
        const exists = store.wishlistItems().some((p) => p.id === product.id);
        if (exists) return;

        try {
          if (store.user()) {
            await WishlistService.addToWishlist(product.id);
          }

          const updatedWishlistItems = produce(store.wishlistItems(), (draft) => {
            draft.push(product);
          });

          patchState(store, { wishlistItems: updatedWishlistItems });

          toaster.success(`Product ${product.name} added to wishlist!`);
        } catch (error) {
          toaster.error('Failed to add item to wishlist.');
        }
      }),

      removeFromWishlist: signalMethod(async (product: Product) => {
        try {
          if (store.user()) {
            await WishlistService.removeFromWishlist(product.id);
            console.log('Item removed from wishlist in the backend and frontend');
          }
          const updatedWishlistItems = store.wishlistItems().filter((p) => p.id !== product.id);
          patchState(store, { wishlistItems: updatedWishlistItems });
          toaster.success(`Product ${product.name} removed from wishlist!`);
        } catch (error) {
          toaster.error('Failed to remove item from wishlist.');
          return;
        }
      }),

      clearWishlist: signalMethod(async () => {
        if (store.user()) {
          await WishlistService.clearWishlist();
          console.log('Wishlist cleared in the backend and frontend');
        }
        patchState(store, { wishlistItems: [] });
        toaster.success(`Wishlist cleared successfully!`);
      }),

      // Load wishlist just for testing
      loadWishlist: signalMethod(async () => {
        try {
          const response = await WishlistService.getWishlist();
          patchState(store, { wishlistItems: response.items ?? [], wishlistLoaded: true });
        } catch (error) {
          toaster.error('Failed to load wishlist from server.');
        }
      }),

      // here the methods below are for the cart functionality
      addToCart: signalMethod(async (product: Product, quantity = 1) => {
        const existingItemIndex = store
          .cartItems()
          .findIndex((item) => item.product.id === product.id);

        try {
          // item already exists in the cart, we need to update the quantity
          if (existingItemIndex !== -1) {
            const currentQty = store.cartItems()[existingItemIndex].quantity;
            const newQuantity = currentQty + quantity;

            if (newQuantity > 5) {
              toaster.error('Maximum quantity allowed is 5.');
              return;
            }

            // first appraoch when the user loggedIn
            if (store.user()) {
              await CartService.updateCartItem(product.id, newQuantity);
            }

            // excuted regardless of the user login status to update the quantity in the frontend
            const updatedCartItems = produce(store.cartItems(), (draft) => {
              draft[existingItemIndex].quantity = newQuantity;
            });

            patchState(store, { cartItems: updatedCartItems });

            toaster.success(`Product ${product.name} quantity updated in cart!`);
            return;
          }

          // totaly new item in the cart if the user loggedIn
          if (store.user()) {
            await CartService.addToCart(product.id, quantity);
          }
          // update the cart in the frontend
          const updatedCartItems = produce(store.cartItems(), (draft) => {
            draft.push({
              product,
              quantity,
              priceAtTime: product.price,
            });
          });

          patchState(store, { cartItems: updatedCartItems });

          toaster.success(`Product ${product.name} added to cart!`);
        } catch (error) {
          toaster.error('Failed to update cart.');
        }
      }),

      removeFromCart: signalMethod(async (product: Product) => {
        try {
          if (store.user()) {
            await CartService.removeFromCart(product.id);
          }
          const updatedCartItems = store
            .cartItems()
            .filter((item) => item.product.id !== product.id);
          patchState(store, { cartItems: updatedCartItems });
          toaster.success(`Product ${product.name} removed from cart!`);
        } catch (error) {
          toaster.error('Failed to remove item from cart.');
        }
      }),

      setItemQuantity: signalMethod(async (payload: { productId: number; quantity: number }) => {
        const { productId, quantity } = payload;

        const index = store.cartItems().findIndex((item) => item.product.id === productId);

        if (index === -1) return;

        const oldQuantity = store.cartItems()[index].quantity;

        const updated = produce(store.cartItems(), (draft) => {
          draft[index].quantity = quantity;
        });

        patchState(store, { cartItems: updated });

        try {
          if (store.user()) {
            await CartService.updateCartItem(productId, quantity);
          }
        } catch (error) {
          const rollback = produce(store.cartItems(), (draft) => {
            draft[index].quantity = oldQuantity;
          });

          patchState(store, { cartItems: rollback });

          toaster.error('Failed to update quantity');
        }
      }),

      addAllWishlistToCart: signalMethod(async () => {
        try {
          if (!store.user()) {
            toaster.error('You must be logged in');
            return;
          }

          patchState(store, { loading: true });

          const response = await WishlistService.moveWishlistToCart();

          if (response.cart) {
            patchState(store, {
              cartItems: response.cart,
              wishlistItems: [],
              loading: false,
            });
          } else {
            // fallback (if backend doesn't return cart)
            patchState(store, {
              wishlistItems: [],
              loading: false,
            });

            const CartResponse = await CartService.getCartItems();
            const backendCart: CartItem[] = CartResponse.items ?? [];
            patchState(store, { cartItems: backendCart });
          }

          toaster.success('Wishlist moved to cart successfully');
        } catch (error) {
          patchState(store, { loading: false });
          toaster.error('Failed to move wishlist to cart');
        }
      }),

      moveToWishlist: signalMethod(async (product: Product) => {
        try {
          if (store.user()) {
            await CartService.moveToWishlist(product.id);
          }

          const updatedCartItems = store
            .cartItems()
            .filter((item) => item.product.id !== product.id);

          const exists = store.wishlistItems().some((p) => p.id === product.id);

          const updatedWishlistItems = exists
            ? store.wishlistItems()
            : [...store.wishlistItems(), product];

          patchState(store, {
            cartItems: updatedCartItems,
            wishlistItems: updatedWishlistItems,
          });

          toaster.success(`Product ${product.name} moved to wishlist!`);
        } catch (error) {
          toaster.error('Failed to move item to wishlist.');
        }
      }),

      clearCart: signalMethod(async () => {
        try {
          if (store.user()) {
            patchState(store, { cartItems: [] });
          }
        } catch (error) {
          toaster.error('Failed to clear cart.');
        }
      }),

      // here the methods below are for the Authentication functionality

      // proceedToCheckout: signalMethod(() => {
      //   if (!store.user()) {
      //     matDialog.open(SignInDialog, {
      //       // when clicking outside the dialog it will be closed, but we don't want that to happen in the checkout process, so we will disable that by setting the disableClose to true
      //       disableClose: true,
      //       data: {
      //         // this data property is used to indicate if this SignInDialog is opened from the checkout page or not, so based on this property we can decide where to redirect the user after the successful sign in, if the value of this property is true that means that the dialog is opened from the checkout page and we want to redirect the user to the checkout page after the successful sign in, but if the value of this property is false that means that the dialog is opened from the header section and we don't want to redirect the user to the checkout page after the successful sign in.
      //         checkout: true,
      //       },
      //     });
      //     return;
      //   }
      //   // if the user already signed in we can directly navigate to the checkout page
      //   router.navigate(['/checkout']);
      // }),

      proceedToCheckout: signalMethod(async () => {
        try {
          if (!store.user()) {
            matDialog.open(SignInDialog, {
              disableClose: true,
              data: {
                checkout: true,
              },
            });
            return;
          }

          const currentUrl = `${window.location.origin}/cart`;

          console.log('Current URL for checkout session:', currentUrl);
          const checkoutUrl = await paymentService.createCheckoutSession(currentUrl);

          window.location.href = checkoutUrl;
        } catch (error) {
          console.error('Failed to proceed to checkout:', error);
        }
      }),

      signIn: signalMethod(async ({ email, password, checkout, dialogid }: SignInParams) => {
        patchState(store, { loading: true });
        try {
          const user: User = await authService.login({ email, password });
          // update the store with the real user

          if (!user) {
            throw new Error('Invalid credentials');
          }

          patchState(store, {
            user,
            loading: false,
            localWishListSnapshot: store.wishlistItems(),
            wishlistSyncStatus: 'syncing',
            localCartSnapshot: store.cartItems(),
            cartSyncStatus: 'syncing',
          });

          const WishlistResponse = await WishlistService.getWishlist();
          const backendWishlist: Product[] = WishlistResponse.items ?? [];
          const localWishlist = store.localWishListSnapshot();

          const mergedWishlistMap = new Map<number, Product>();

          backendWishlist.forEach((p) => mergedWishlistMap.set(p.id, p));
          localWishlist.forEach((p) => mergedWishlistMap.set(p.id, p));

          const finalWishlist = Array.from(mergedWishlistMap.values());

          const backendIds = new Set(backendWishlist.map((p) => p.id));

          const missingItems = localWishlist.filter((p) => !backendIds.has(p.id));

          await Promise.all(missingItems.map((p) => WishlistService.addToWishlist(p.id)));

          // handle the cart merge

          const CartResponse = await CartService.getCartItems();
          const backendCart: CartItem[] = CartResponse.items ?? [];
          console.log('Backend cart items:', backendCart);
          const localCart = store.localCartSnapshot();

          const mergedCartMap = new Map<number, CartItem>();
          backendCart.forEach((c) => mergedCartMap.set(c.product.id, c));
          localCart.forEach((c) => {
            if (mergedCartMap.has(c.product.id)) {
              const existing = mergedCartMap.get(c.product.id)!;
              mergedCartMap.set(c.product.id, {
                ...existing,
                quantity: existing.quantity + c.quantity,
              });
            } else {
              mergedCartMap.set(c.product.id, c);
            }
          });
          const finalCart = Array.from(mergedCartMap.values());

          const backendCartIds = new Set(backendCart.map((c) => c.product.id));
          const missingCartItems = localCart.filter((c) => !backendCartIds.has(c.product.id));

          await Promise.all(
            missingCartItems.map((c) => CartService.addToCart(c.product.id, c.quantity)),
          );

          patchState(store, {
            wishlistItems: finalWishlist,
            wishlistSyncStatus: 'synced',
            localWishListSnapshot: [],
            cartItems: finalCart,
            cartSyncStatus: 'synced',
            localCartSnapshot: [],
            loading: false,
          });

          const dialog = matDialog.getDialogById(dialogid)?.close();
          setTimeout(() => {
            if (checkout) {
              router.navigate(['/cart']);
            } else {
              router.navigate(['/']);
            }
          }, 100);

          toaster.success('Login successful!');
        } catch (error) {
          toaster.error('Sign in failed! Please try again.');
          patchState(store, { loading: false });
          return;
        }
      }),

      singOut: signalMethod(async () => {
        await authService.logout();

        patchState(store, {
          user: undefined,
          wishlistItems: [],
          cartItems: [],
        });

        const notificationStore = inject(NotificationStore);
        notificationStore.onLogout();

        router.navigate(['/']);
        toaster.success('Logged out successfully!');
      }),
      signUp: signalMethod(
        async ({ name, email, password, confirmPassword, checkout, dialogid }: SignUpParams) => {
          // here we will call the backend API to register the user, then after Success we will redirect the user to sign in page to sign in
          //but in this case there is no backend we directly patch the user to pretend that the user it already signed in
          const payload = {
            image: undefined,
            name: name,
            email: email,
            password: password,
            confirmPassword: confirmPassword || '',
          };
          const response = await authService.register(payload);

          const user = response;

          patchState(store, {
            user: user,
          });

          const dailogRef = matDialog.getDialogById(dialogid);

          dailogRef?.addPanelClass('slide-out-left');

          setTimeout(() => {
            dailogRef?.close();

            // SetPrefrenceDailog
            const ref = matDialog.open(SetProfileImageDailog, {
              disableClose: true,
              panelClass: 'slide-in-right',
            });

            // since this e-commerce handles both the vistor and the loggedin user
            // some users may choose some items and then decide to add to cart which is also possible
            // in this sign up code, i already created the user and autheticate the user upon signing up
            // so the user can have data in the data base so i will just copy the data from here to the data base

            const cartIiemsIds = store.cartItems().map((c) => c.product.id);
            const wishlistItemsIds = store.wishlistItems().map((p) => p.id);

            // add the cart items to the backend
            Promise.all(
              cartIiemsIds.map((id) =>
                CartService.addToCart(
                  id,
                  store.cartItems().find((c) => c.product.id === id)?.quantity || 1,
                ),
              ),
            );

            // add the wishlist items to the backend
            Promise.all(wishlistItemsIds.map((id) => WishlistService.addToWishlist(id)));

            ref.afterClosed().subscribe(() => {
              if (checkout) {
                router.navigate(['/checkout']);
              } else {
                router.navigate(['/']);
              }
            });
          }, 100);
        },
      ),

      cancelOrder: signalMethod(async (orderId: number) => {
        try {
          await orderService.cancelOrder(orderId);
          toaster.success('Order cancelled successfully');
        } catch (error) {
          toaster.error('Failed to cancel order');
        }
      }),

      placeOrder: signalMethod(async () => {
        patchState(store, { loading: true });

        const user = store.user();
        if (!user) {
          toaster.error('You need to sign in to place an order!');
          return;
        }
        const order: Order = {
          id: Date.now(),
          userId: user.id,
          total:
            Math.round(
              store
                .cartItems()
                .reduce((total, item) => total + item.product.price * item.quantity, 0) * 100,
            ) / 100,
          items: store.cartItems(),
          paymentStatus: 'success',
        };

        await new Promise((resolve) => setTimeout(resolve, 2000));
        patchState(store, { cartItems: [], loading: false });
        router.navigate(['/order-success']);
      }),

      //here are the methods that we use them to manipulate the writeReview
      showWriteReview: signalMethod(() => {
        patchState(store, { writeReview: true });
      }),

      addReview: signalMethod(async ({ title, comment, rating }: AddReviewParams) => {
        patchState(store, { loading: true });
        const product = store.products().find((p) => p.id === store.selectedProductId());
        if (!product) {
          toaster.error('No product selected!');
          patchState(store, { loading: false });
          return;
        }
        const review = await reviewService.submitReview(
          { title, comment, rating },
          store.selectedProductId()!,
        );

        const updatedProducts = produce(store.products(), (draft) => {
          const index = draft.findIndex((p) => p.id === product.id);
          draft[index].reviews.unshift(review);
          draft[index].rating =
            Math.round(
              (draft[index].reviews.reduce((total, r) => total + r.rating, 0) /
                draft[index].reviews.length) *
                10,
            ) / 10;
          draft[index].reviewCount = draft[index].reviews.length;
        });

        await new Promise((resolve) => setTimeout(resolve, 1000));
        patchState(store, { products: updatedProducts, loading: false, writeReview: false });
        toaster.success('Review added successfully!');
      }),

      hideWriteReview: signalMethod(() => {
        patchState(store, { writeReview: false });
      }),

      toggleWriteReview: signalMethod(() => {
        patchState(store, { writeReview: !store.writeReview() });
      }),

      // to load the current user
      loadCurrentUser: signalMethod(async () => {
        try {
          const user = await authService.getCurrentUser();
          if (user) {
            const response = await WishlistService.getWishlist();
            const backendWishlist: Product[] = response.items ?? [];
            const responseCart = await CartService.getCartItems();
            const backendCart: CartItem[] = responseCart.items ?? [];
            patchState(store, {
              user,
              wishlistItems: backendWishlist,
              wishlistLoaded: true,
              cartItems: backendCart,
              cartLoaded: true,
            });
          } else {
            patchState(store, { user: undefined });
          }
        } catch {
          patchState(store, { user: undefined });
        }
      }),

      // to load the products (fetch the backend)
      loadProducts: signalMethod(async () => {
        if (store.loading() || !store.hasMore()) {
          return;
        }
        patchState(store, { loading: true });
        try {
          const response = await productService.getProducts(store.page());
          patchState(store, {
            products: [...store.products(), ...response.results],
            page: store.page() + 1,
            hasMore: response.next !== null,
            totalCount: response.count,
            loading: false,
          });
        } catch (error) {
          patchState(store, { loading: false });
          toaster.error('Failed to load products from server.');
        }
      }),

      // to load the categories (fetch the backend) , which are displayed as filters
      loadCategories: signalMethod(async () => {
        try {
          const response = await categoryService.getCategories();

          const categoriesFromApi = response ?? [];

          patchState(store, {
            categories: [{ id: 0, name: 'All' }, ...categoriesFromApi],
          });
        } catch (error) {
          toaster.error('Failed to load categories from server.');
        }
      }),
    }),
  ),

  // the withHooks is used since this code should run automatically when the store is initilized
  // so i want to load the current user data from the backend API and update the user state property in the store
  withHooks({
    onInit(store) {
      store.loadCurrentUser(undefined);
      store.loadProducts(undefined);
      store.loadCategories(undefined);
      // store.loadWishlist(undefined);
    },
  }),
);
