import { Component, inject, signal } from '@angular/core';
import { MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { SetPrefrenceDailog } from '../../components/set-prefrence-dailog/set-prefrence-dailog';
import { profileService } from '../../client-services/profile.service';
import { EcommerceStore } from '../../ecommerce.store';

@Component({
  selector: 'app-set-profile-image-dailog',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule, MatIconModule],
  template: `
    <div class="p-8 max-w-[420px] w-full flex flex-col">
      <!-- Header -->
      <div class="flex justify-between items-start">
        <div>
          <h2 class="text-xl font-medium mb-1">Profile Image</h2>
          <p class="text-sm text-gray-500">Choose your profile image or set it later</p>
        </div>
      </div>

      <!-- Avatar -->
      <div class="relative mb-6 flex justify-center">
        <div class="absolute inset-0 blur-xl bg-blue-400/30 rounded-full"></div>

        <div class="w-40 h-40 rounded-full overflow-hidden bg-white relative">
          <img
            class="w-full h-full object-cover"
            [src]="selectedImageUrl() || 'https://i.pravatar.cc/300?img=5'"
            alt="Profile Image"
          />
        </div>

        <!-- Upload -->
        <label
          class="absolute bottom-2 right-[calc(50%-5rem)] translate-x-1/2 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full
                 border border-white bg-white text-[var(--color-primary)]
                 shadow-[0_8px_20px_rgba(0,0,0,0.15)] hover:scale-105"
        >
          @if (!isImageEditing()) {
            <mat-icon>photo_camera</mat-icon>
            <input type="file" class="hidden" accept="image/*" (change)="onImageSelected($event)" />
          } @else {
            <button
              class="!text-red-500 text-lg rounded-full"
              mat-icon-button
              type="button"
              (click)="cancelImage(); $event.stopPropagation()"
            >
              <mat-icon>close</mat-icon>
            </button>
          }
        </label>
      </div>

      <!-- Actions -->
      <div class="flex flex-row gap-3 mt-6">
        <button mat-flat-button color="primary" class="w-full whitespace-nowrap" (click)="save()">
          Save Image
        </button>
        <button mat-stroked-button class="w-full" (click)="skip()">Skip</button>
      </div>
    </div>
  `,
})
export class SetProfileImageDailog {
  dialogRef = inject(MatDialogRef<SetProfileImageDailog>);
  matDialog = inject(MatDialog);
  store = inject(EcommerceStore);

  selectedFile = signal<File | null>(null);
  isImageEditing = signal(false);
  selectedImageUrl = signal<string | null>(null);

  onImageSelected(event: Event) {
    const inputEl = event.target as HTMLInputElement;
    const file = inputEl.files?.[0];
    if (!file) return;

    this.selectedFile.set(file);

    const url = URL.createObjectURL(file);
    this.selectedImageUrl.set(url);
    this.isImageEditing.set(true);
  }

  skip() {
    this.dialogRef.addPanelClass('slide-out-left');

    setTimeout(() => {
      this.dialogRef.close();
      this.matDialog.open(SetPrefrenceDailog, {
        disableClose: true,
        panelClass: 'slide-in-right',
      });
    }, 100);
  }

  async save() {
    const file = this.selectedFile();
    if (!file) return;

    try {
      const response = await profileService.updateProfile({
        image: file,
      });

      this.store.setUser(response);

      this.selectedFile.set(null);
      this.selectedImageUrl.set(null);
      this.isImageEditing.set(false);

      this.dialogRef.addPanelClass('slide-out-left');

      setTimeout(() => {
        this.dialogRef.close();
        this.matDialog.open(SetPrefrenceDailog, {
          disableClose: true,
          panelClass: 'slide-in-right',
        });
      }, 100);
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
