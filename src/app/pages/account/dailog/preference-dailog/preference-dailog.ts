import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIcon } from '@angular/material/icon';
import { MatIconButton } from '@angular/material/button';

import { preferenceService } from '../../../../client-services/preference.service';
import { categoryService } from '../../../../client-services/categories';
import { Preference } from '../../../../models/preference.models';
import { Category } from '../../../../models/category.model';

@Component({
  selector: 'app-preference-dailog',
  standalone: true,
  imports: [CommonModule, MatIcon, MatIconButton],
  template: `
    <div class="w-full max-w-[900px] flex flex-col gap-8">
      <!-- Title -->
      <div class="flex items-center justify-center border-b pb-4">
        <button
          class="text-2xl font-semibold text-gray-800 transition-all duration-300
                 hover:text-blue-600 hover:scale-105 active:scale-95"
          (click)="loadPreferences()"
        >
          Your Preferences
        </button>
      </div>

      <!-- Selected Preferences -->
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        @for (pre of preferences(); track pre.id) {
          <div
            class="group flex items-center justify-between px-4 py-3 rounded-xl border bg-white
                   shadow-sm transition-all duration-300
                   hover:shadow-md hover:-translate-y-1 hover:border-blue-400"
          >
            <span class="text-sm font-medium text-gray-700">
              {{ pre.categoryName }}
            </span>

            <button
              mat-icon-button
              class="opacity-70 transition duration-200 group-hover:opacity-100
                     hover:bg-red-100 rounded-full"
              (click)="removePreference(pre.id)"
            >
              <mat-icon class="text-red-500 transition hover:scale-110"> close </mat-icon>
            </button>
          </div>
        }
      </div>

      <!-- Categories -->
      <div class="border-t pt-6 flex flex-col gap-5">
        <h3 class="text-lg font-semibold text-gray-800 text-center">Choose Preferences</h3>

        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          @for (cat of categories(); track cat.id) {
            <button
              class="relative px-4 py-3 rounded-xl border text-sm font-medium
                     transition-all duration-300 ease-out
                     hover:shadow-md hover:-translate-y-1
                     active:scale-95"
              [class.bg-blue-100]="isSelected(cat.id)"
              [class.border-blue-500]="isSelected(cat.id)"
              [class.text-blue-700]="isSelected(cat.id)"
              [class.shadow-inner]="isSelected(cat.id)"
              (click)="toggleCategory(cat)"
            >
              {{ cat.name }}

              <!-- Selected indicator -->
              @if (isSelected(cat.id)) {
                <mat-icon class="absolute top-2 right-2 text-blue-600 text-base"> check </mat-icon>
              }
            </button>
          }
        </div>

        <!-- Actions -->
        <div class="flex items-center justify-between gap-6 mt-6">
          <button
            class="px-5 py-2 rounded-xl border text-sm font-medium
                   transition-all duration-200
                   hover:bg-gray-100 hover:shadow-sm active:scale-95"
            (click)="clearLocal()"
          >
            Clear
          </button>

          <button
            class="px-5 py-2 rounded-xl bg-black text-white text-sm font-medium
                   transition-all duration-200
                   hover:opacity-90 hover:shadow-md hover:-translate-y-[1px]
                   active:scale-95"
            (click)="addPreferences()"
          >
            Save Preferences
          </button>
        </div>
      </div>
    </div>
  `,
})
export class PreferenceDailog implements OnInit {
  preferences = signal<Preference[]>([]);
  categories = signal<Category[]>([]);
  selectedCategoryIds = signal<number[]>([]);

  async ngOnInit() {
    await this.loadPreferences();
    await this.loadCategories();
  }

  async loadPreferences() {
    try {
      const data = await preferenceService.getPreferences();
      this.preferences.set(data);
      this.selectedCategoryIds.set(data.map((p) => p.categoryId));
    } catch (e) {
      console.error(e);
    }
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

  async addPreferences() {
    try {
      await preferenceService.addPreference(this.selectedCategoryIds());
      await this.loadPreferences();
    } catch (e) {
      console.error('Add failed', e);
    }
  }

  async removePreference(prefId: number) {
    try {
      await preferenceService.deletePreferences(prefId);
      await this.loadPreferences();
    } catch (e) {
      console.error('Delete failed', e);
    }
  }

  clearLocal() {
    this.selectedCategoryIds.set([]);
  }
}
