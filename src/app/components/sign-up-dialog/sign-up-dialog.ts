import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';

import {
  MatDialogModule,
  MAT_DIALOG_DATA,
  MatDialogRef,
  MatDialog,
} from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

import { EcommerceStore } from '../../ecommerce.store';
import { SignUpParams } from '../../models/user';
import { SignInDialog } from '../sign-in-dialog/sign-in-dialog';

@Component({
  selector: 'app-sign-up-dialog',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
  ],
  template: `
    <div class="min-w-[400px] flex flex-col">
      <!-- Header -->
      <div class="p-8 flex justify-between items-start">
        <div>
          <h2 class="text-xl font-medium mb-1">Sign Up</h2>
          <p class="text-sm text-gray-500">Join us and start shopping today!</p>
        </div>

        <button mat-icon-button mat-dialog-close>
          <mat-icon class="!text-red-500 text-lg rounded-full bg-gray-240">close</mat-icon>
        </button>
      </div>

      <!-- Form -->
      <form [formGroup]="signUpForm" (ngSubmit)="signUp()" class="px-8 pb-6 flex flex-col gap-4">
        <!-- Name -->
        <mat-form-field appearance="outline">
          <mat-icon matPrefix>person</mat-icon>
          <input matInput formControlName="name" placeholder="Enter your name" />
        </mat-form-field>

        <!-- Email -->
        <mat-form-field appearance="outline">
          <mat-icon matPrefix>email</mat-icon>
          <input matInput formControlName="email" placeholder="Enter your email" />
        </mat-form-field>

        <!-- Password -->
        <mat-form-field appearance="outline">
          <mat-icon matPrefix>lock</mat-icon>
          <input matInput type="password" formControlName="password" placeholder="Enter password" />
        </mat-form-field>

        <!-- Confirm Password -->
        <mat-form-field appearance="outline">
          <mat-icon matPrefix>lock</mat-icon>
          <input
            matInput
            type="password"
            formControlName="confirmPassword"
            placeholder="Confirm password"
          />
        </mat-form-field>

        <!-- Button -->
        <button type="submit" mat-flat-button color="primary" class="w-full">Sign Up</button>
      </form>

      <!-- Footer -->
      <p class="text-sm text-gray-500 text-center mb-4">
        Already have an account?
        <a class="text-blue-600 cursor-pointer" (click)="openSignInDialog()"> Sign In </a>
      </p>
    </div>
  `,
})
export class SignUpDialog {
  fb = inject(NonNullableFormBuilder);
  store = inject(EcommerceStore);

  // in the method this method in the sign in
  //  openSignUpDialog() {
  //   this.matDialog.open(SignUpDialog, {
  //     disableClose: true,
  //     data: {
  //       checkout: this.data.checkout,
  //     },
  //   });
  // }

  // we assigned the checkout property in the data of the signUpDialog upon opening it
  // the value of the checkout to the value that we already have since the button (click) = "store.proceedToCheckout()" in the view-cart page we called the proceedToCheckout method in the store and in this method we set the value of the checkout signal to true, so when we open the sign up dialog from the checkout page, the value of the checkout will be true and we can use this value to determine where to redirect the user after the successful sign up.

  data = inject<{ checkout?: boolean }>(MAT_DIALOG_DATA);
  dialogRef = inject(MatDialogRef<SignUpDialog>);
  matDialog = inject(MatDialog);

  signUpForm = this.fb.group({
    name: ['John D', Validators.required],
    email: ['johnd@test.com', Validators.required],
    password: ['test123', Validators.required],
    confirmPassword: ['test123', Validators.required],
  });

  signUp() {
    if (!this.signUpForm.valid) {
      this.signUpForm.markAllAsTouched();
      return;
    }

    const { name, email, password, confirmPassword } = this.signUpForm.getRawValue();

    if (password !== confirmPassword) {
      this.signUpForm.get('confirmPassword')?.setErrors({ passwordMismatch: true });
      return;
    }

    this.store.signUp({
      name,
      email,
      password,
      checkout: this.data?.checkout,
      dialogid: this.dialogRef.id,
    } as SignUpParams);
  }

  openSignInDialog() {
    this.dialogRef.close();
    this.matDialog.open(SignInDialog, {
      disableClose: true,
      data: { checkout: this.data?.checkout },
    });
  }
}
