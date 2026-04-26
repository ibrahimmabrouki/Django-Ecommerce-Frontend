import { Component, input, inject, computed } from '@angular/core';
import { Product } from '../../../models/product.models';
import { ViewPanel } from '../../../directives/view-panel';
import { RatingSummary } from '../rating-summary/rating-summary';
import { ViewReviewItem } from '../view-review-item/view-review-item';
import { MatAnchor } from '@angular/material/button';
import { EcommerceStore } from '../../../ecommerce.store';
import { WriteReview } from '../write-review/write-review';

@Component({
  selector: 'app-view-review',
  imports: [ViewPanel, RatingSummary, ViewReviewItem, MatAnchor, WriteReview],
  template: `
    <div appViewPanel>
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-xl font-semibold">Customer Reviews</h2>
        @if (store.user()) {
          <button matButton="filled" (click)="store.toggleWriteReview()">
            {{ store.writeReview() ? 'Cancel' : 'Add Review' }}
          </button>
        }
      </div>
      <div>
        @if (store.writeReview()) {
          <app-write-review class="mb-6" />
        }
      </div>
      <app-rating-summary [product]="product()"></app-rating-summary>
      <div class="flex flex-col gap-6">
        @for (review of sortedReviews(); track review.id) {
          <app-view-review-item [review]="review"></app-view-review-item>
        }
      </div>
    </div>
  `,
  styles: ``,
})
export class ViewReview {
  store: any = inject(EcommerceStore);
  product = input.required<Product>();

  sortedReviews = computed(() => {
    return [...(this.product().reviews ?? [])].sort(
      (a, b) => b.reviewDate.getTime() - a.reviewDate.getTime(),
    );
  });
}
