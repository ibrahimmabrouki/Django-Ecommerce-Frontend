import { Component, input, computed } from '@angular/core';
import { Product } from '../../../models/product.models';
import { StarRating } from '../../../components/star-rating/star-rating';

@Component({
  selector: 'app-rating-summary',
  imports: [StarRating],
  template: `
    <div class="flex gap-8 p-4 bg-gray-50 rounded-lg mb-6">
      <!-- Average score -->
      <div class="flex flex-col items-center justify-center w-1/3">
        <div class="text-5xl font-bold text-gray-900 mb-1">{{ product().rating }}</div>
        <app-star-rating [rating]="product().rating" class="text-sm mb-1"></app-star-rating>
        <div class="text-sm text-gray-500">Based on {{ totalReviews() }} reviews</div>
      </div>

      <!-- Breakdown bars -->
      <div class="flex-1 flex flex-col justify-center gap-2">
        @for (breakdown of ratingBreakdown(); track $index) {
          <div class="flex items-center gap-2">
            <span class="text-sm text-gray-600 w-10 shrink-0 flex flex-row items-center gap-1">
              <div class="w-3 text-center">{{ breakdown.stars }}</div>
              <div class="text-yellow-400">★</div>
            </span>
            <div class="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
              <div
                class="bg-yellow-400 h-2 rounded-full transition-all duration-300 ease-out"
                [style.width.%]="breakdown.percentage"
              ></div>
            </div>
            <span class="text-sm text-gray-500 w-6 text-right shrink-0">{{ breakdown.count }}</span>
          </div>
        }
      </div>
    </div>
  `,
  styles: ``,
})
export class RatingSummary {
  product = input.required<Product>();

  totalReviews = computed(() => this.product().reviews?.length ?? 0);

  // what we want to show horizantally is the percentage of each rating (1-5) and the count of each rating.
  ratingBreakdown = computed(() => {
    const reviews = this.product().reviews ?? [];
    const total = reviews.length;
    if (total === 0) {
      return [5, 4, 3, 2, 1].map((stars) => ({
        stars,
        count: 0,
        percentage: 0,
      }));
    }

    const counts = [5, 4, 3, 2, 1].map((stars) => {
      const count = reviews.filter((review) => review.rating === stars).length;
      return { stars, count, percentage: (count / total) * 100 };
    });
    return counts;
  });
}
