import { Component, input, computed, signal, inject } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatIconButton } from '@angular/material/button';
import { profileService } from '../../../client-services/profile.service';
import { EcommerceStore } from '../../../ecommerce.store';

@Component({
  selector: 'app-profile-card',
  standalone: true,
  imports: [MatIcon, MatIconButton],
  template: `
    <div
      class="relative w-full rounded-[16px] p-10 border border-[var(--color-border)]
             bg-white/70 backdrop-blur-xl
             shadow-[0_20px_40px_rgba(0,0,0,0.12)]
             transition duration-300 ease-out
             hover:-translate-y-2 hover:shadow-[0_30px_60px_rgba(0,0,0,0.18)]"
    >
      <div
        class="absolute inset-0 rounded-[16px] bg-gradient-to-tr from-white/40 via-transparent to-white/20 pointer-events-none"
      ></div>

      <div class="relative flex flex-col items-center text-center">
        <!-- Avatar -->
        <div class="relative mb-6">
          <div class="absolute inset-0 blur-xl bg-blue-400/30 rounded-full"></div>

          <div class="w-40 h-40 rounded-full overflow-hidden bg-white">
            <img
              class="w-full h-full object-cover"
              [src]="previewImageUrl()"
              [alt]="name() || 'User image'"
            />
          </div>

          <!-- Upload -->
          <label
            class="absolute bottom-2 right-2 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full
                   border border-white bg-white text-[var(--color-primary)]
                   shadow-[0_8px_20px_rgba(0,0,0,0.15)] hover:scale-105"
          >
            <mat-icon>photo_camera</mat-icon>
            <input type="file" class="hidden" accept="image/*" (change)="onImageSelected($event)" />
          </label>
        </div>

        <!-- Confirm / Cancel image -->
        @if (isImageEditing()) {
          <div class="flex gap-3 mb-4">
            <button mat-icon-button type="button" (click)="confirmImage()">
              <mat-icon>check</mat-icon>
            </button>

            <button mat-icon-button type="button" (click)="cancelImage()">
              <mat-icon>close</mat-icon>
            </button>
          </div>
        }

        <!-- Name -->
        @if (!editingName()) {
          <div class="flex items-center gap-2">
            <h1 class="text-2xl sm:text-3xl md:text-[32px] font-bold text-[var(--color-text)]">
              {{ name() }}
            </h1>

            <button mat-icon-button type="button" (click)="startEditing()">
              <mat-icon>edit</mat-icon>
            </button>
          </div>
        } @else {
          <div class="flex w-full max-w-md items-center gap-2">
            <input
              class="w-full border px-4 py-2 rounded-md"
              [value]="editableName()"
              (input)="onNameInput($event)"
            />

            <button mat-icon-button type="button" (click)="saveName()">
              <mat-icon>save</mat-icon>
            </button>

            <button mat-icon-button type="button" (click)="cancelEditing()">
              <mat-icon>cancel</mat-icon>
            </button>
          </div>
        }

        <!-- Email -->
        <p class="mt-2 text-sm text-[var(--color-text-muted)]">
          {{ email() }}
        </p>
      </div>
    </div>
  `,
})
export class ProfileCard {
  // inputs
  name = input.required<string>();
  email = input<string>();
  imageUrl = input<string | null>(null);

  store = inject(EcommerceStore);

  // state
  editingName = signal(false);
  selectedImageUrl = signal<string | null>(null);
  selectedFile = signal<File | null>(null);
  isImageEditing = signal(false);
  editableName = signal('');

  // computed
  previewImageUrl = computed(() => {
    return this.selectedImageUrl() || this.imageUrl() || 'https://i.pravatar.cc/300?img=5';
  });

  // name logic
  onNameInput(event: Event) {
    const inputEl = event.target as HTMLInputElement;
    this.editableName.set(inputEl.value);
  }

  startEditing() {
    this.editableName.set(this.name());
    this.editingName.set(true);
  }

  async saveName() {
    try {
      const response = await profileService.updateProfile({
        name: this.editableName(),
      });

      this.store.setUser(response);
      this.editingName.set(false);
    } catch (error) {
      console.error(error);
    }
  }

  cancelEditing() {
    this.editingName.set(false);
    this.editableName.set(this.name());
  }

  // image logic
  onImageSelected(event: Event) {
    const inputEl = event.target as HTMLInputElement;
    const file = inputEl.files?.[0];
    if (!file) return;

    this.selectedFile.set(file);

    const url = URL.createObjectURL(file);
    this.selectedImageUrl.set(url);

    this.isImageEditing.set(true);
  }

  async confirmImage() {
    const file = this.selectedFile();
    if (!file) return;

    try {
      const response = await profileService.updateProfile({
        image: file,
      });

      this.store.setUser(response);

      // reset
      this.selectedFile.set(null);
      this.selectedImageUrl.set(null);
      this.isImageEditing.set(false);
    } catch (error) {
      console.error(error);
    }
  }

  cancelImage() {
    this.selectedFile.set(null);
    this.selectedImageUrl.set(null);
    this.isImageEditing.set(false);
  }
}
