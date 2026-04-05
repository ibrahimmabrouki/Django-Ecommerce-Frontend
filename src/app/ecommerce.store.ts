// if we go to the product-card component class we can see that all the data and the computed are written in that file
// so these are all local to the product-card component, but in case we want to share these data of the computed data with other components we will create Ngrx signals store.

// Ngrx signals store is a state management library for Angular applications that is based on the concept of signals. it can be defined withState, withComputed that is built on another signals, withMethods that are used to define the methods that will be used to update the state of the store, also withHooks that is used to define the hooks that will update the state of the store based on the lifecycle of the component.

// this will be a common global store that will be accessable from any where in the applicaion.

// Run the following command ng add @ngrx/signals to add the ngrx signals package to our project

import { Product } from './models/product';
import {
  signalStore,
  withComputed,
  withState,
  withMethods,
  patchState,
  signalMethod,
} from '@ngrx/signals';
import { computed } from '@angular/core';
import { produce } from 'immer';
import { Toaster } from './services/toaster';
import { inject } from '@angular/core';
import { CartItem } from './models/cart';
import { MatDialog } from '@angular/material/dialog';
import { SignInDialog } from './components/sign-in-dialog/sign-in-dialog';
import { User, SignInParams, SignUpParams } from './models/user';
import { Router } from '@angular/router';
import { Order } from './models/order';
export type EcommerceState = {
  products: Product[];
  category: string;
  wishlistItems: Product[];
  //this will be of different type since here we need to store the products added to the cart and its quantity.
  cartItems: CartItem[];
  //this will be used to store the user data after the sign in process is completed successfully, and we can use this data to display the user name in the header for example, or to personalize the user experience in the application.
  //initially when no user logged in it will be undefined, but after the user logged in successfully we will update this user property with the user data that we get from the backend after the sign in process is completed successfully.
  user: User | undefined;
  laoding: boolean;

  //to keep track of the selected product in order to display the product detials
  selectedProductId: string | undefined;

  writeReview: boolean;
};

// using the comman below
//  npm install @angular-architects/ngrx-toolkit

// we can use the
import { withStorageSync } from '@angular-architects/ngrx-toolkit';
import { AddReviewParams, UserReview } from './models/user-reviews';
// by providing a specific key and the state properties that we want to sync with the local storage, this way we can persist the state of our application even after the user refreshes the page or closes the browser, and we can also specify the storage type that we want to use which can be either local storage or session storage based on our needs.
// we will only do the wishlist, cart and user data to be synced with the local storage since we want to persist these data even after the user refreshes the page, but we don't need to persist the products data since we are fetching it from the backend and it is not going to change frequently, so there is no need to persist it in the local storage.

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
    products: [
      {
        id: '1',
        name: 'Modern Chair',
        description: 'A comfortable modern chair with wooden legs.',
        imageUrl: 'https://images.unsplash.com/photo-1582582429416-8c8f8c2d7b42?w=400',
        rating: 4.5,
        reviewCount: 120,
        inStock: true,
        category: 'Furniture',
        price: 89.99,
        reviews: [
          {
            id: 'r1',
            productId: '1',
            userName: 'Sarah Mitchell',
            userImageUrl: 'https://randomuser.me/api/portraits/women/1.jpg',
            rating: 5,
            title: 'Absolutely love this chair!',
            comment:
              'Been using it for 3 months and it is still as comfortable as day one. The wooden legs give it such an elegant look.',
            reviewDate: new Date('2024-11-10'),
          },
          {
            id: 'r2',
            productId: '1',
            userName: 'James Carter',
            userImageUrl: 'https://randomuser.me/api/portraits/men/2.jpg',
            rating: 4,
            title: 'Great quality for the price',
            comment:
              'Very sturdy and looks exactly like the pictures. Assembly was straightforward. Cushion could be a bit softer.',
            reviewDate: new Date('2024-10-22'),
          },
          {
            id: 'r3',
            productId: '1',
            userName: 'Emma Davis',
            userImageUrl: 'https://randomuser.me/api/portraits/women/3.jpg',
            rating: 4,
            title: 'Stylish and comfortable',
            comment:
              'Fits perfectly in my home office and gets a lot of compliments from visitors.',
            reviewDate: new Date('2024-09-15'),
          },
        ],
      },
      {
        id: '2',
        name: 'Wireless Headphones',
        description: 'Noise-cancelling over-ear headphones with long battery life.',
        imageUrl: 'https://images.unsplash.com/photo-1518444022763-2e2b3f6a6f0e?w=400',
        rating: 4.7,
        reviewCount: 340,
        inStock: true,
        category: 'Electronics',
        price: 199.99,
        reviews: [
          {
            id: 'r4',
            productId: '2',
            userName: 'Liam Johnson',
            userImageUrl: 'https://randomuser.me/api/portraits/men/4.jpg',
            rating: 5,
            title: 'Best headphones I have ever owned',
            comment:
              'The noise cancellation is outstanding. I use them on long flights and they block everything out.',
            reviewDate: new Date('2024-11-01'),
          },
          {
            id: 'r5',
            productId: '2',
            userName: 'Olivia Brown',
            userImageUrl: 'https://randomuser.me/api/portraits/women/5.jpg',
            rating: 5,
            title: 'Crystal clear sound quality',
            comment:
              'Sound quality is incredible. The bass is deep without being overwhelming. Very comfortable for long sessions.',
            reviewDate: new Date('2024-10-18'),
          },
          {
            id: 'r6',
            productId: '2',
            userName: 'Noah Wilson',
            userImageUrl: 'https://randomuser.me/api/portraits/men/6.jpg',
            rating: 4,
            title: 'Great but a bit pricey',
            comment:
              'No complaints about the performance, it is top notch. Just feels slightly expensive but you get what you pay for.',
            reviewDate: new Date('2024-09-30'),
          },
        ],
      },
      {
        id: '3',
        name: 'Running Shoes',
        description: 'Lightweight running shoes designed for maximum comfort.',
        imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
        rating: 4.3,
        reviewCount: 210,
        inStock: false,
        category: 'Sports',
        price: 129.99,
        reviews: [
          {
            id: 'r7',
            productId: '3',
            userName: 'Ava Martinez',
            userImageUrl: 'https://randomuser.me/api/portraits/women/7.jpg',
            rating: 4,
            title: 'Very lightweight and comfy',
            comment:
              'These are my go-to shoes for morning runs. Sizing runs slightly small so order half a size up.',
            reviewDate: new Date('2024-11-05'),
          },
          {
            id: 'r8',
            productId: '3',
            userName: 'William Taylor',
            userImageUrl: 'https://randomuser.me/api/portraits/men/8.jpg',
            rating: 5,
            title: 'Perfect running shoe',
            comment:
              'I have tried many brands and these are by far the most comfortable. Great grip on both road and trail.',
            reviewDate: new Date('2024-10-12'),
          },
          {
            id: 'r9',
            productId: '3',
            userName: 'Isabella Anderson',
            userImageUrl: 'https://randomuser.me/api/portraits/women/9.jpg',
            rating: 3,
            title: 'Good but sole wears quickly',
            comment:
              'Comfortable to wear but after 2 months the sole started showing wear. Expected more durability at this price.',
            reviewDate: new Date('2024-09-20'),
          },
        ],
      },
      {
        id: '4',
        name: 'Smart Watch',
        description: 'Track your fitness and notifications with this sleek smartwatch.',
        imageUrl: 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?w=400',
        rating: 4.6,
        reviewCount: 500,
        inStock: true,
        category: 'Electronics',
        price: 249.99,
        reviews: [
          {
            id: 'r10',
            productId: '4',
            userName: 'Benjamin Thomas',
            userImageUrl: 'https://randomuser.me/api/portraits/men/10.jpg',
            rating: 5,
            title: 'Game changer for fitness tracking',
            comment:
              'Tracks everything I need — steps, heart rate, sleep. Battery lasts 3 days easily.',
            reviewDate: new Date('2024-11-08'),
          },
          {
            id: 'r11',
            productId: '4',
            userName: 'Mia Jackson',
            userImageUrl: 'https://randomuser.me/api/portraits/women/11.jpg',
            rating: 5,
            title: 'Sleek design and very accurate',
            comment:
              'Looks amazing and the health tracking is very accurate compared to my gym equipment readings.',
            reviewDate: new Date('2024-10-25'),
          },
          {
            id: 'r12',
            productId: '4',
            userName: 'Lucas White',
            userImageUrl: 'https://randomuser.me/api/portraits/men/12.jpg',
            rating: 4,
            title: 'Great smartwatch overall',
            comment:
              'Really happy with this purchase. The only minor issue is the strap could be more breathable during workouts.',
            reviewDate: new Date('2024-10-01'),
          },
        ],
      },
      {
        id: '5',
        name: 'Coffee Maker',
        description: 'Brew perfect coffee every morning with ease.',
        imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400',
        rating: 4.2,
        reviewCount: 150,
        inStock: true,
        category: 'Home',
        price: 79.99,
        reviews: [
          {
            id: 'r13',
            productId: '5',
            userName: 'Charlotte Harris',
            userImageUrl: 'https://randomuser.me/api/portraits/women/13.jpg',
            rating: 4,
            title: 'Makes great coffee every time',
            comment:
              'Simple to use and cleans up easily. The coffee comes out hot and fresh every morning.',
            reviewDate: new Date('2024-11-03'),
          },
          {
            id: 'r14',
            productId: '5',
            userName: 'Henry Martin',
            userImageUrl: 'https://randomuser.me/api/portraits/men/14.jpg',
            rating: 4,
            title: 'Solid and reliable',
            comment:
              'Been using it daily for 6 months without any issues. Does exactly what it promises.',
            reviewDate: new Date('2024-10-15'),
          },
          {
            id: 'r15',
            productId: '5',
            userName: 'Amelia Garcia',
            userImageUrl: 'https://randomuser.me/api/portraits/women/15.jpg',
            rating: 5,
            title: 'Best morning purchase ever',
            comment:
              'This coffee maker has completely replaced my cafe visits. The coffee is that good.',
            reviewDate: new Date('2024-09-28'),
          },
        ],
      },
      {
        id: '6',
        name: 'Backpack',
        description: 'Durable and spacious backpack for everyday use.',
        imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400',
        rating: 4.4,
        reviewCount: 95,
        inStock: true,
        category: 'Accessories',
        price: 59.99,
        reviews: [
          {
            id: 'r16',
            productId: '6',
            userName: 'Alexander Lee',
            userImageUrl: 'https://randomuser.me/api/portraits/men/16.jpg',
            rating: 4,
            title: 'Very spacious and well built',
            comment:
              'Fits my laptop, gym clothes and lunch with room to spare. The zippers feel solid and straps are comfortable.',
            reviewDate: new Date('2024-11-07'),
          },
          {
            id: 'r17',
            productId: '6',
            userName: 'Sofia Thompson',
            userImageUrl: 'https://randomuser.me/api/portraits/women/17.jpg',
            rating: 5,
            title: 'Perfect everyday backpack',
            comment:
              'I use this for work every day and it holds up beautifully. Lots of pockets and organizers inside.',
            reviewDate: new Date('2024-10-20'),
          },
          {
            id: 'r18',
            productId: '6',
            userName: 'Ethan Moore',
            userImageUrl: 'https://randomuser.me/api/portraits/men/18.jpg',
            rating: 4,
            title: 'Great bag, minor strap issue',
            comment:
              'Quality is excellent overall. The chest strap clip broke after a month but the bag itself is still going strong.',
            reviewDate: new Date('2024-09-10'),
          },
        ],
      },
      {
        id: '7',
        name: 'Gaming Mouse',
        description: 'High precision mouse with customizable RGB lighting.',
        imageUrl: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=400',
        rating: 4.8,
        reviewCount: 420,
        inStock: true,
        category: 'Electronics',
        price: 49.99,
        reviews: [
          {
            id: 'r19',
            productId: '7',
            userName: 'Harper Robinson',
            userImageUrl: 'https://randomuser.me/api/portraits/women/19.jpg',
            rating: 5,
            title: 'Incredibly precise and responsive',
            comment:
              'The DPI settings are perfect for both gaming and design work. RGB lighting is fully customizable.',
            reviewDate: new Date('2024-11-09'),
          },
          {
            id: 'r20',
            productId: '7',
            userName: 'Mason Clark',
            userImageUrl: 'https://randomuser.me/api/portraits/men/20.jpg',
            rating: 5,
            title: 'Best gaming mouse under $50',
            comment:
              'Smooth glide, perfect weight, and the click response is amazing. Hard to find something this good at this price.',
            reviewDate: new Date('2024-10-28'),
          },
          {
            id: 'r21',
            productId: '7',
            userName: 'Evelyn Rodriguez',
            userImageUrl: 'https://randomuser.me/api/portraits/women/21.jpg',
            rating: 4,
            title: 'Great for gaming, decent for work',
            comment:
              'Performs brilliantly in games. A bit large for everyday office use but that is a minor complaint.',
            reviewDate: new Date('2024-10-05'),
          },
        ],
      },
      {
        id: '8',
        name: 'Desk Lamp',
        description: 'LED desk lamp with adjustable brightness levels.',
        imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',
        rating: 4.1,
        reviewCount: 60,
        inStock: false,
        category: 'Home',
        price: 34.99,
        reviews: [
          {
            id: 'r22',
            productId: '8',
            userName: 'Daniel Lewis',
            userImageUrl: 'https://randomuser.me/api/portraits/men/22.jpg',
            rating: 4,
            title: 'Perfect for late night studying',
            comment:
              'The brightness levels are very well designed. Lowest setting is easy on the eyes and highest lights the whole desk.',
            reviewDate: new Date('2024-11-02'),
          },
          {
            id: 'r23',
            productId: '8',
            userName: 'Scarlett Walker',
            userImageUrl: 'https://randomuser.me/api/portraits/women/23.jpg',
            rating: 4,
            title: 'Sleek and functional',
            comment:
              'Looks great on my desk. The adjustable arm is very flexible and stays in position well.',
            reviewDate: new Date('2024-10-10'),
          },
          {
            id: 'r24',
            productId: '8',
            userName: 'Jack Hall',
            userImageUrl: 'https://randomuser.me/api/portraits/men/24.jpg',
            rating: 3,
            title: 'Good lamp, flimsy base',
            comment:
              'The light quality is excellent but the base is not heavy enough and tips over easily if you bump the cord.',
            reviewDate: new Date('2024-09-18'),
          },
        ],
      },
    ],
    category: 'all',
    wishlistItems: [] as Product[],
    cartItems: [] as CartItem[],
    user: undefined as User | undefined,
    laoding: false,
    selectedProductId: undefined as string | undefined,
    writeReview: false,
  }),

  //to keep the wishlist, cart and user data in the local storage so even after the user refreshes the page or closes the browser and comes back to the application they will find their wishlist, cart and user data as it is without losing it, this will enhance the user experience and make it more convenient for the user to use the application without worrying about losing their data.
  withStorageSync({
    key: 'modern-store',
    select: ({ wishlistItems, cartItems, user }) => ({ wishlistItems, cartItems, user }),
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
      setProductId: signalMethod((productId: string) => {
        patchState(store, { selectedProductId: productId });
      }),

      // these methods below are related to the wishlist functionality
      addToWishlist: signalMethod((product: Product) => {
        const updatedWishlistItems = produce(store.wishlistItems(), (draft) => {
          if (!draft.find((p) => p.id === product.id)) {
            draft.push(product);
          }
        });

        patchState(store, { wishlistItems: updatedWishlistItems });
        toaster.success(`Product ${product.name} added to wishlist!`);
      }),

      removeFromWishlist: signalMethod((product: Product) => {
        const updatedWishlistItems = store.wishlistItems().filter((p) => p.id !== product.id);

        patchState(store, { wishlistItems: updatedWishlistItems });
        toaster.success(`Product ${product.name} removed from wishlist!`);
      }),

      clearWishlist: signalMethod(() => {
        patchState(store, { wishlistItems: [] });
        toaster.success(`Wishlist cleared successfully!`);
      }),

      // here the methods below are for the cart functionality
      addToCart: signalMethod((product: Product, quantity = 1) => {
        // we are looking for the item in the cart and returning its index so incase we want to add the same item twice for example
        const existingItemIndex = store
          .cartItems()
          .findIndex((item) => item.product.id === product.id);
        const updatedCartItems = produce(store.cartItems(), (draft) => {
          // not equal to -1 means that this item exists and there is a value
          if (existingItemIndex !== -1) {
            draft[existingItemIndex].quantity += quantity;
            return;
          }
          // if the item doesn't exist, add it to the cart
          draft.push({ product, quantity });
        });

        patchState(store, { cartItems: updatedCartItems });
        toaster.success(
          existingItemIndex !== -1
            ? `Product ${product.name} quantity updated in cart!`
            : `Product ${product.name} added to cart!`,
        );
      }),

      setItemQuantity: signalMethod((payload: { productId: string; quantity: number }) => {
        const { productId, quantity } = payload;

        const index = store.cartItems().findIndex((item) => item.product.id === productId);

        if (index === -1) return;

        const updated = produce(store.cartItems(), (draft) => {
          draft[index].quantity = quantity;
        });

        patchState(store, { cartItems: updated });
      }),

      addAllWishlistToCart: signalMethod(() => {
        let counter = 0;
        const updatedCartItems = produce(store.cartItems(), (draft) => {
          store.wishlistItems().forEach((p) => {
            const existingItem = draft.find((c) => c.product.id === p.id);
            console.log(p.inStock);

            if (p.inStock === true) {
              if (!existingItem) {
                // add new item
                draft.push({ product: p, quantity: 1 });
                counter++;
              }
            }
          });
        });

        patchState(store, {
          cartItems: updatedCartItems,
          wishlistItems: [], //empty the wishlist
        });

        toaster.success(
          counter > 0
            ? `All items from wishlist added to cart!`
            : `No items from wishlist added to cart!`,
        );
      }),

      moveToWishlist: signalMethod((product: Product) => {
        // remove from cart
        const updatedCartItems = store.cartItems().filter((item) => item.product.id !== product.id);

        // check if already in wishlist
        const exists = store.wishlistItems().some((p) => p.id === product.id);

        const updatedWishlistItems = exists
          ? store.wishlistItems()
          : [...store.wishlistItems(), product];

        patchState(store, {
          cartItems: updatedCartItems,
          wishlistItems: updatedWishlistItems,
        });

        toaster.success(`Product ${product.name} moved to wishlist!`);
      }),

      removeFromCart: signalMethod((product: Product) => {
        const updatedCartItems = store.cartItems().filter((item) => item.product.id !== product.id);
        patchState(store, { cartItems: updatedCartItems });
        toaster.success(`Product ${product.name} removed from cart!`);
      }),

      // removeFromWishlist: signalMethod((product: Product) => {
      //   const updatedWishlistItems = store.wishlistItems().filter((p) => p.id !== product.id);

      //   patchState(store, { wishlistItems: updatedWishlistItems });
      //   toaster.success(`Product ${product.name} removed from wishlist!`);
      // }),

      // clearWishlist: signalMethod(() => {
      //   patchState(store, { wishlistItems: [] });
      //   toaster.success(`Wishlist cleared successfully!`);
      // }),

      // here the methods below are for the Authentication functionality

      proceedToCheckout: signalMethod(() => {
        if (!store.user()) {
          matDialog.open(SignInDialog, {
            // when clicking outside the dialog it will be closed, but we don't want that to happen in the checkout process, so we will disable that by setting the disableClose to true
            disableClose: true,
            data: {
              // this data property is used to indicate if this SignInDialog is opened from the checkout page or not, so based on this property we can decide where to redirect the user after the successful sign in, if the value of this property is true that means that the dialog is opened from the checkout page and we want to redirect the user to the checkout page after the successful sign in, but if the value of this property is false that means that the dialog is opened from the header section and we don't want to redirect the user to the checkout page after the successful sign in.
              checkout: true,
            },
          });
          return;
        }
        // if the user already signed in we can directly navigate to the checkout page
        router.navigate(['/checkout']);
      }),

      signIn: signalMethod(({ email, password, checkout, dialogid }: SignInParams) => {
        // here we will call the backend API to sign in the user with the provided email and password, and if the sign in process is completed successfully we will get the user data from the backend and update the user property in the store with this data, and then we can use this user data to display the user name in the header for example, or to personalize the user experience in the application.
        patchState(store, {
          user: {
            id: '1',
            name: 'John Doe',
            email: email,
            imageUrl: 'https://randomuser.me/api/portraits/men/1.jpg',
          },
        });

        const dialog = matDialog.getDialogById(dialogid)?.close();
        if (checkout) {
          router.navigate(['/checkout']);
        } else {
          router.navigate(['/']);
        }
      }),

      singOut: signalMethod(() => {
        // here we want to call the api that revoke the user access by taking its token back
        patchState(store, { user: undefined });
        router.navigate(['/']);
      }),

      signUp: signalMethod(({ name, email, password, checkout, dialogid }: SignUpParams) => {
        // here we will call the backend API to register the user, then after Success we will redirect the user to sign in page to sign
        // but in this case there is no backend we directly patch the user to pretend that the user it already signed in

        patchState(store, {
          user: {
            id: '1',
            name: name,
            email: email,
            imageUrl: 'https://randomuser.me/api/portraits/men/1.jpg',
          },
        });

        matDialog.getDialogById(dialogid)?.close();

        if (checkout) {
          router.navigate(['/checkout']);
        } else {
          router.navigate(['/']);
        }
      }),

      placeOrder: signalMethod(async () => {
        patchState(store, { laoding: true });

        const user = store.user();
        if (!user) {
          toaster.error('You need to sign in to place an order!');
          return;
        }
        const order: Order = {
          id: crypto.randomUUID(),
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
        patchState(store, { cartItems: [], laoding: false });
        router.navigate(['/order-success']);
      }),

      //here are the methods that we use them to manipulate the writeReview
      showWriteReview: signalMethod(() => {
        patchState(store, { writeReview: true });
      }),

      addReview: signalMethod(async ({ title, comment, rating }: AddReviewParams) => {
        patchState(store, { laoding: true });
        const product = store.products().find((p) => p.id === store.selectedProductId());
        if (!product) {
          toaster.error('No product selected!');
          patchState(store, { laoding: false });
          return;
        }

        const review: UserReview = {
          id: crypto.randomUUID(),
          productId: product.id,
          userName: store.user()?.name || 'Anonymous',
          userImageUrl: store.user()?.imageUrl || 'https://randomuser.me/api/portraits/lego/1.jpg',
          rating,
          title,
          comment,
          reviewDate: new Date(),
        };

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
        patchState(store, { products: updatedProducts, laoding: false, writeReview: false });
        toaster.success('Review added successfully!');
      }),

      hideWriteReview: signalMethod(() => {
        patchState(store, { writeReview: false });
      }),

      toggleWriteReview: signalMethod(() => {
        patchState(store, { writeReview: !store.writeReview() });
      }),
    }),
  ),
);

// now to use the above logic in our products-grid component we will simply import the EcommerceStore and use the category and the filteredProducts from the store instead of defining them in the component itself, we will need dependency injection to inject the store into the component, and then we can use the category and the filteredProducts from the store in our component template.
// store or services can be provided at different levels in the application
// in our case we created a global store that is provided at the root level of the application
// but theoritically we can create a store that is provided at the component level, and it is going to be a local component store that is only accessable from that component and its children.
// so different componenet has different states
