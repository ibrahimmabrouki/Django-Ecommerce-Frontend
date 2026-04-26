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
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
  ],
  template: `
    <div
      class="w-full rounded-[16px] border border-[var(--color-border)]
             bg-white/70 backdrop-blur-xl p-8
             shadow-[0_20px_40px_rgba(0,0,0,0.12)]"
    >
      <!-- Header -->
      <div class="mb-6">
        <h2 class="text-xl font-semibold text-[var(--color-text)]">Write a Review</h2>
        <p class="text-sm text-[var(--color-text-muted)] mt-1">
          Share your experience with this product
        </p>
      </div>

      <!-- Form -->
      <form
        [formGroup]="reviewForm"
        (ngSubmit)="submitReview()"
        class="flex flex-col gap-5"
        novalidate
      >
        <!-- Row -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- Title -->
          <mat-form-field appearance="outline">
            <mat-label>Review Title</mat-label>
            <input matInput formControlName="title" placeholder="Summarize your review" />
          </mat-form-field>

          <!-- Rating -->
          <mat-form-field appearance="outline">
            <mat-label>Rating</mat-label>
            <mat-select formControlName="rating">
              @for (option of ratingOptions(); track option.value) {
                <mat-option [value]="option.value"> ⭐ {{ option.label }} </mat-option>
              }
            </mat-select>
          </mat-form-field>
        </div>

        <!-- Comment -->
        <mat-form-field appearance="outline">
          <mat-label>Review</mat-label>
          <textarea
            matInput
            formControlName="comment"
            rows="4"
            placeholder="Write your experience..."
          ></textarea>
        </mat-form-field>

        <!-- Actions -->
        <div class="flex gap-3 mt-2">
          <button
            mat-flat-button
            color="primary"
            type="submit"
            class="flex-1 !py-6 !rounded-xl"
            [disabled]="store.loading()"
          >
            {{ store.loading() ? 'Submitting...' : 'Submit Review' }}
          </button>

          <button
            mat-stroked-button
            type="button"
            class="flex-1 !py-6 !rounded-xl"
            (click)="store.toggleWriteReview()"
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

    textarea[matInput] {
      min-height: 100px;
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

    const { title, comment, rating } = this.reviewForm.getRawValue();

    this.store.addReview({
      title,
      comment,
      rating,
    } as AddReviewParams);
  }
}
