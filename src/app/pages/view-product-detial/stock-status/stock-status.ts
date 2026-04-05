import { Component, input } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-stock-status',
  imports: [MatIcon],
  template: `
    @if (instock()) {
      <div
        class="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-md px-3 py-2 mb-3"
      >
        <mat-icon class="text-green-600 text-base">check_circle</mat-icon>
        <span class="text-sm text-gray-700">In stock and ready to ship</span>
      </div>
    } @else {
      <div
        class="flex items-center gap-2 bg-red-50 border border-red-200 rounded-md px-3 py-2 mb-3"
      >
        <mat-icon class="text-red-600 text-base">warning</mat-icon>
        <span class="text-sm text-red-700"> Out of stock. Add to wishlist to get notified. </span>
      </div>
    }
  `,
  styles: ``,
  host: {
    class: 'block',
  }
})
export class StockStatus {
  instock = input.required<boolean>();
}
