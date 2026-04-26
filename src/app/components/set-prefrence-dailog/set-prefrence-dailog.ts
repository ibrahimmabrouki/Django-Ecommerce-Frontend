import { Component, inject, signal } from '@angular/core';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Category } from '../../models/category.model';
import { categoryService } from '../../client-services/categories';
import { preferenceService } from '../../client-services/preference.service';

@Component({
  selector: 'app-set-prefrence-dailog',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule, MatIconModule],
  template: `
    <div class="p-8 max-w-[420px] w-full flex flex-col">
      <!-- Header -->
      <div class="flex justify-between items-start">
        <div>
          <h2 class="text-xl font-medium mb-1">Set Your Preferences</h2>
          <p class="text-sm text-gray-500">Choose your preferences or skip and start shopping</p>
        </div>

        <!-- Close (Skip) -->
        <button mat-icon-button (click)="close()">
          <mat-icon class="!text-red-500 text-lg">close</mat-icon>
        </button>
      </div>

      <div class="flex flex-wrap pt-6 gap-3">
        @for (cat of categories(); track cat.id) {
          <button
            class="flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium
         transition-all duration-300 ease-out
         hover:shadow-md hover:-translate-y-1
         active:scale-95"
            [class.bg-blue-100]="isSelected(cat.id)"
            [class.border-blue-500]="isSelected(cat.id)"
            [class.text-blue-700]="isSelected(cat.id)"
            [class.shadow-inner]="isSelected(cat.id)"
            (click)="toggleCategory(cat)"
          >
            <span>{{ cat.name }}</span>

            @if (isSelected(cat.id)) {
              <mat-icon class="text-blue-600 text-base">check</mat-icon>
            }
          </button>
        }
      </div>

      <!-- Placeholder
      <div class="mt-6 text-sm text-gray-500 text-center">
        Preferences UI will be implemented here
      </div> -->

      <!-- Actions -->
      <div class="flex flex-row gap-3 mt-6">
        <button mat-stroked-button class="w-full" (click)="clearLocal()">Clear</button>
        <button mat-flat-button color="primary" class="w-full" (click)="save()">
          Save Preferences
        </button>
      </div>
    </div>
  `,
})
export class SetPrefrenceDailog {
  dialogRef = inject(MatDialogRef<SetPrefrenceDailog>);
  categories = signal<Category[]>([]);
  selectedCategoryIds = signal<number[]>([]);

  async ngOnInit() {
    await this.loadCategories();
  }

  async loadCategories() {
    try {
      const data = await categoryService.getCategories();
      this.categories.set(data);
    } catch (e) {
      console.error(e);
    }
  }

  isSelected(id: number) {
    return this.selectedCategoryIds().includes(id);
  }

  toggleCategory(cat: Category) {
    const selected = this.selectedCategoryIds();

    if (selected.includes(cat.id)) {
      this.selectedCategoryIds.set(selected.filter((i) => i !== cat.id));
    } else {
      this.selectedCategoryIds.set([...selected, cat.id]);
    }
  }

  // save preferences (placeholder)
  async save() {
    try {
      await preferenceService.addPreference(this.selectedCategoryIds());
      this.dialogRef.addPanelClass('slide-out-left');
      this.dialogRef.close();
    } catch (e) {
      console.error('Add failed', e);
    }
  }

  clearLocal() {
    this.selectedCategoryIds.set([]);
  }

  close() {
    this.dialogRef.close(false);
  }
}
