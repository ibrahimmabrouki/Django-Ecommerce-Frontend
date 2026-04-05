import { Component, input } from '@angular/core';
import { UserReview } from '../../../models/user-reviews';
import { ViewPanel } from '../../../directives/view-panel';
import { StarRating } from '../../../components/star-rating/star-rating';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-view-review-item',
  imports: [ViewPanel, StarRating, DatePipe],
  template: `
    <div appViewPanel class="p-4 border border-gray-100 rounded-lg mb-3">
      <div class="flex items-start gap-4">
        <img
          [src]="review().userImageUrl"
          [alt]="review().userName"
          class="w-10 h-10 rounded-full object-cover shrink-0"
        />
        <div class="flex-1 min-w-0">
          <div class="flex items-center justify-between mb-1">
            <div class="text-sm font-semibold text-gray-900">{{ review().userName }}</div>
            <div class="text-xs text-gray-400">
              {{ review().reviewDate | date: 'MMM dd, yyyy' }}
            </div>
          </div>
          <div class="flex items-center gap-2 mb-2">
            <app-star-rating [rating]="review().rating"></app-star-rating>
          </div>
          <div class="text-sm font-semibold text-gray-800 mb-1">{{ review().title }}</div>
          <div class="text-sm text-gray-500 leading-relaxed">{{ review().comment }}</div>
        </div>
      </div>
    </div>
  `,
  styles: ``,
})
export class ViewReviewItem {
  review = input.required<UserReview>();
}
