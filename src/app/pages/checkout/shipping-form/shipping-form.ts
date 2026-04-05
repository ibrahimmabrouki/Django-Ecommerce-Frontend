import { Component } from '@angular/core';
import { ViewPanel } from '../../../directives/view-panel';

import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-shipping-form',
  standalone: true,
  imports: [ViewPanel, MatIconModule, MatFormFieldModule, MatInputModule],
  template: `
    <div appViewPanel>
      <!-- Title -->
      <h2 class="text-2xl font-bold mb-6 flex items-center gap-2">
        <mat-icon>local_shipping</mat-icon>
        Shipping Information
      </h2>

      <!-- Form -->
      <form class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <!-- First Name -->
        <mat-form-field appearance="outline" class="w-full">
          <mat-icon matPrefix>person</mat-icon>
          <input matInput type="text" placeholder="First Name" name="firstName" />
        </mat-form-field>

        <!-- Last Name -->
        <mat-form-field appearance="outline" class="w-full">
          <mat-icon matPrefix>person</mat-icon>
          <input matInput type="text" placeholder="Last Name" name="lastName" />
        </mat-form-field>

        <!-- Address -->
        <mat-form-field appearance="outline" class="w-full col-span-2">
          <mat-icon matPrefix>home</mat-icon>
          <input matInput type="text" placeholder="Address" name="address" />
        </mat-form-field>

        <!-- City -->
        <mat-form-field appearance="outline" class="w-full">
          <mat-icon matPrefix>location_city</mat-icon>
          <input matInput type="text" placeholder="City" name="city" />
        </mat-form-field>

        <!-- State -->
        <mat-form-field appearance="outline" class="w-full">
          <mat-icon matPrefix>map</mat-icon>
          <input matInput type="text" placeholder="State" name="state" />
        </mat-form-field>

        <!-- Zip Code -->
        <mat-form-field appearance="outline" class="w-full col-span-2">
          <mat-icon matPrefix>markunread_mailbox</mat-icon>
          <input matInput type="text" placeholder="Zip Code" name="zip" />
        </mat-form-field>
      </form>
    </div>
  `,
})
export class ShippingForm {}
