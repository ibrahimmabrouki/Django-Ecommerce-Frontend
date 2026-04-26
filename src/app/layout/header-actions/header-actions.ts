import { Component } from '@angular/core';
import { MatButton, MatIconButton } from '@angular/material/button';
// we are importing the MatIcon module to use the mat-icon to use it in the mat-icon-button, we will use the mat-icon-button to create a button with an icon in it, and the matButton is used to create a regular button
import { MatIcon } from '@angular/material/icon';
// we need to import the RouterLink directive to be able to use it in the template, we will use it to navigate to the different pages of our application when the user clicks on the buttons in the header
import { RouterLink } from '@angular/router';
import { MatBadge } from '@angular/material/badge';
import { inject } from '@angular/core';
import { EcommerceStore } from '../../ecommerce.store';
import { NotificationStore } from '../../stores/notification.store';
import { Notification } from '../../components/notification/notification';

import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { MatDivider } from '@angular/material/divider';
import { MatDialog } from '@angular/material/dialog';
import { SignInDialog } from '../../components/sign-in-dialog/sign-in-dialog';
import { SignUpDialog } from '../../components/sign-up-dialog/sign-up-dialog';

@Component({
  selector: 'app-header-actions',
  imports: [
    MatButton,
    MatIconButton,
    MatIcon,
    RouterLink,
    MatBadge,
    MatMenu,
    MatMenuItem,
    MatMenuTrigger,
    MatDivider,
    Notification,
  ],
  template: `
    <div class="flex items-center gap-2">
      <!-- matButton here is simply a directive that is used to style the button 
       based on the Material Design specifications -->
      <button
        matIconButton
        routerLink="/wishlist"
        class="group"
        [matBadge]="store.wishlistCount()"
        [matBadgeHidden]="store.wishlistCount() === 0"
      >
        <mat-icon
          class="transition duration-200 group-hover:!text-[var(--color-primary)] group-hover:scale-110"
        >
          favorite
        </mat-icon>
      </button>

      <button
        matIconButton
        routerLink="/cart"
        class="group"
        [matBadge]="store.CartCount()"
        [matBadgeHidden]="store.CartCount() === 0"
      >
        <mat-icon
          class="transition duration-200 group-hover:!text-[var(--color-primary)] group-hover:scale-110"
        >
          shopping_cart</mat-icon
        >
      </button>

      <button
        matIconButton
        (click)="notificationStore.togglePanel()"
        class="group"
        [matBadge]="notificationStore.unreadCount()"
        [matBadgeHidden]="notificationStore.unreadCount() === 0"
      >
        <mat-icon
          class="transition duration-200 group-hover:!text-[var(--color-primary)] group-hover:scale-110"
        >
          notifications</mat-icon
        >
      </button>
      <app-notification />
      @if (store.user()) {
        <!-- matMenTriggerFor is used to link the material button with the material menu -->
        <button matIconButton [matMenuTriggerFor]="userMenu">
          <img
            [src]="store.user()?.imageUrl"
            [alt]="store.user()?.name"
            class="w-8 h-8 rounded-full object-cover shadow-sm border-2 border-gray-300"
          />
        </button>

        <!-- userMenu="matMenu":  is used to link the menu with the trigger in the above button -->
        <mat-menu #userMenu="matMenu" xPosition="before">
          <div class="flex flex-col px-3 min-w-[200px]">
            <span class="text-sm font-meduim">{{ store.user()?.name }}</span>
            <span class="text-xs text-gray-500">{{ store.user()?.email }}</span>
          </div>

          <mat-divider> </mat-divider>
          <button
            class="!min-h-[32px] border-b border-gray-200"
            mat-menu-item
            (click)="store.singOut()"
          >
            <mat-icon>logout</mat-icon>
            <span>Sign Out</span>
          </button>
          <mat-divider> </mat-divider>

          <button class="!min-h-[32px]" mat-menu-item routerLink="/account">
            <mat-icon>person</mat-icon>
            <span>Account</span>
          </button>
        </mat-menu>
      } @else {
        <button matButton (click)="openSignInDialog()">Sign In</button>
        <!-- here we are giving the matButton directive an input which is filled -->
        <button matButton="filled" (click)="openSignUpDialog()">Sign Up</button>
      }
    </div>
  `,
  styles: ``,
})
export class HeaderActions {
  //we are using the inject function to inject the EcommerceStore into our component, this will allow us to access the state of the store and use it to display the number of items in the wishlist and the cart in the header-section

  store: any = inject(EcommerceStore);
  notificationStore: any = inject(NotificationStore);

  matDialog = inject(MatDialog);

  openSignInDialog() {
    this.matDialog.open(SignInDialog, {
      disableClose: true,
      data: {
        checkout: false, // here we are passing the data to the sign in dialog to let it know that the user is not coming from the checkout page, so after the successful sign in we will redirect the user to the home page instead of the checkout page
      },
    });
  }

  openSignUpDialog() {
    this.matDialog.open(SignUpDialog, {
      disableClose: true,
      data: {
        checkout: false, // here we are passing the data to the sign up dialog to let it know that the user is not coming from the checkout page, so after the successful sign up we will redirect the user to the home page instead of the checkout page
      },
    });
  }
}
