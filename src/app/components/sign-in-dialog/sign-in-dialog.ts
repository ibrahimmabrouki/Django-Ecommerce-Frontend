import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { SignInParams } from '../../models/user';
import { EcommerceStore } from '../../ecommerce.store';
import { SignUpDialog } from '../sign-up-dialog/sign-up-dialog';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-sign-in-dialog',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatDialogModule,
  ],
  template: `
    <div class="p-8 max-w-[400px] w-full flex flex-col">
      <!-- Header -->
      <div class="flex justify-between items-start">
        <div>
          <h2 class="text-xl font-medium mb-1">Sign In</h2>
          <p class="text-sm text-gray-500">Sign in to your account to continue shopping</p>
        </div>

        <button mat-icon-button mat-dialog-close>
          <mat-icon class="!text-red-500 text-lg rounded-full bg-gray-240">close</mat-icon>
        </button>
      </div>

      <!-- we have different types of forms 
       1- Template Driven Forms:  which means that most of logic related to the form are defined in the template 
       for example the validation logic, binding
       
       2- Reactive Forms: most of the logic is found in the component class itself so we define it using the form group 
       
       3-Signal Forms close to the reactive approach where the logic is also found in the component class 
       
       here Iam going to implement a reactive form-->

      <!-- Form -->
      <form [formGroup]="signInForm" (ngSubmit)="signIn()" class="mt-6 flex flex-col gap-4">
        <!-- Email -->
        <mat-form-field appearance="outline">
          <mat-icon matPrefix>email</mat-icon>
          <input
            matInput
            formControlName="email"
            placeholder="Enter your email"
            type="email"
            name="email"
            id="email"
          />
        </mat-form-field>

        <!-- Password -->
        <mat-form-field appearance="outline">
          <mat-icon matPrefix>lock</mat-icon>

          <input
            matInput
            formControlName="password"
            [type]="passwordVisible() ? 'text' : 'password'"
            placeholder="Enter your password"
            name="password"
            id="password"
          />

          <button
            class="mr-2"
            mat-icon-button
            matSuffix
            type="button"
            (click)="passwordVisible.set(!passwordVisible())"
          >
            <mat-icon>
              {{ passwordVisible() ? 'visibility' : 'visibility_off' }}
            </mat-icon>
          </button>
        </mat-form-field>

        <!-- Button -->
        <button type="submit" mat-flat-button color="primary" class="w-full mt-2">Sign In</button>
      </form>

      <p class="text-sm text-gray-500 mt-2 text-center">
        Don't have an account?
        <a class="text-blue-600 cursor-pointer" (click)="openSignUpDialog()">Sign Up</a>
      </p>
    </div>
  `,
})
export class SignInDialog {
  fb = inject(NonNullableFormBuilder);
  store = inject(EcommerceStore);

  //here we are injecting the data: {checkout?: boolean} that we passed from the checkout page when we opened the dialog, and this data will be used to determine where to redirect the user after the successful sign.
  data = inject<{ checkout?: boolean }>(MAT_DIALOG_DATA);
  dialogRef = inject(MatDialogRef);

  // injecting the dialog class in order to open the sign up dialog in case the user is not already registered
  matDialog = inject(MatDialog);

  signInForm = this.fb.group({
    //these initial values will appear in the form input since we already linked the form in the template above withe the fb (form group) that we created here
    email: ['johnd@test.com', Validators.required],
    password: ['test123', Validators.required],
  });

  passwordVisible = signal(false);

  signIn() {
    // check the validation of the for fields and if the form is valid we can proceed with the sign in logic
    // check the valid property that will give the validation value base on the validators that we set in the form controls above
    if (!this.signInForm.valid) {
      // to show redoutline on the form
      this.signInForm.markAllAsTouched();
      return;
    }

    // to get the values that are entered by the user in the form that is linked to the form group that we created in the component class, we can use the getRawValue method that will return an object with the form control names as keys and the values entered by the user as values
    const { email, password } = this.signInForm.getRawValue();
    this.store.signIn({
      email,
      password,
      checkout: this.data.checkout,
      dialogid: this.dialogRef.id,
    } as SignInParams);
    // here once the sign in process successfully completed we can close the dialog and this can be done by using the mat-dialog-close directive on the button that is responsible for submitting the form, so once the sign in process is completed we want to redirect the user to the checkout page.
    // but the idea here is that this is a reusable component that could also be used in the standalone sign in page.
    // so we need to make to parameterize the dialog. so if the diaglog is called from the Sign in in the headers-section we don't want the user to be directed to the checkout after the successful sign in but if the dialog is called from the checkout page we want to direct the user to the checkout page after the successful sign in, so we can achieve this by passing a parameter to the dialog that will indicate where the dialog is called from and based on this parameter we can decide where to redirect the user after the successful sign in.
  }

  openSignUpDialog() {
    this.dialogRef.close();
    this.matDialog.open(SignUpDialog, {
      disableClose: true,
      data: {
        checkout: this.data.checkout,
      },
    });
  }
}
