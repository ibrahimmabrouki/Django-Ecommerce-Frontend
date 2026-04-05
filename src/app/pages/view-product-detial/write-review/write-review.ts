import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { OptionItem } from '../../../models/option-item';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { EcommerceStore } from '../../../ecommerce.store';
import { AddReviewParams } from '../../../models/user-reviews';

@Component({
  selector: 'app-write-review',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
  ],
  template: `
    <div class="mb-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div class="mb-5 border-b border-gray-100 pb-4">
        <h2 class="text-xl font-semibold text-gray-900">Write a Review</h2>
        <p class="mt-1 text-sm text-gray-500">Help others by sharing your experience.</p>
      </div>

      <form [formGroup]="reviewForm" (ngSubmit)="submitReview()" class="grid gap-4" novalidate>
        <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <mat-form-field appearance="outline" floatLabel="always">
            <mat-label class="w-full">Review Title</mat-label>
            <input
              formControlName="title"
              matInput
              placeholder="Summarize your review in a few words"
              type="text"
              class="w-full"
            />
          </mat-form-field>

          <mat-form-field appearance="outline" floatLabel="always">
            <mat-label class="w-full">Rating</mat-label>
            <mat-select formControlName="rating">
              @for (option of ratingOptions(); track option.value) {
                <mat-option [value]="option.value">{{ option.label }}</mat-option>
              }
            </mat-select>
          </mat-form-field>
        </div>

        <mat-form-field appearance="outline" floatLabel="always">
          <mat-label class="w-full">Review</mat-label>
          <textarea
            formControlName="comment"
            matInput
            placeholder="Share your experience with this product"
            rows="4"
            class="w-full"
          ></textarea>
        </mat-form-field>

        <div class="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
          <button
            matButton="filled"
            type="submit"
            [disabled]="store.laoding()"
            class="w-full !py-3 !text-white"
          >
            {{ store.laoding() ? 'Submitting...' : 'Submit Review' }}
          </button>

          <button
            matButton="outlined"
            type="button"
            (click)="store.toggleWriteReview()"
            class="w-full !py-3"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  `,
  styles: `
    mat-form-field {
      width: 100%;
    }

    textarea[matinput],
    textarea[matInput] {
      min-height: 96px;
      resize: vertical;
    }
  `,
})
export class WriteReview {
  fb = inject(NonNullableFormBuilder);
  store: any = inject(EcommerceStore);

  ratingOptions = signal<OptionItem[]>([
    { label: '5 Stars - Excellent', value: 5 },
    { label: '4 Stars - Good', value: 4 },
    { label: '3 Stars - Average', value: 3 },
    { label: '2 Stars - Poor', value: 2 },
    { label: '1 Star - Terrible', value: 1 },
  ]);

  reviewForm = this.fb.group({
    title: ['', Validators.required],
    comment: ['', Validators.required],
    rating: [0, [Validators.required, Validators.min(1), Validators.max(5)]],
  });

  submitReview() {
    if (this.reviewForm.invalid) {
      this.reviewForm.markAllAsTouched();
      return;
    }

    const { title, comment, rating } = this.reviewForm.value;
    this.store.addReview({ title, comment, rating } as AddReviewParams);
  }
}
