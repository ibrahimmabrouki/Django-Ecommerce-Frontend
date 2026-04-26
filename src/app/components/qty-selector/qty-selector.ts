import { Component, input, inject } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { EcommerceStore } from '../../ecommerce.store';

@Component({
  selector: 'app-qty-selector',
  imports: [MatIconButton, MatIcon],
  template: `
    <div class="flex items-center gap-3">
      <div class="inline-flex items-center">
        <button
          matIconButton
          [disabled]="quantity() === 1"
          (click)="updateQuantity(quantity() - 1)"
        >
          <mat-icon>remove</mat-icon>
        </button>
        <div class="px-3">{{ quantity() }}</div>
        <button matIconButton (click)="updateQuantity(quantity() + 1)">
          <mat-icon>add</mat-icon>
        </button>
      </div>
    </div>
  `,
  styles: ``,
})
export class QtySelector {
  quantity = input(0);
  productId = input.required<number>();
  store = inject(EcommerceStore);

  updateQuantity(newQty: number) {
    this.store.setItemQuantity({
      productId: this.productId(),
      quantity: newQty,
    });
  }
}
