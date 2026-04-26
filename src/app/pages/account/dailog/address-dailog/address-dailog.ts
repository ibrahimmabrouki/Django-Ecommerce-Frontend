import { Component, OnInit, AfterViewInit, ViewChild, ElementRef, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';
import { MatIconButton } from '@angular/material/button';
import * as L from 'leaflet';
import { Address } from '../../../../models/address.models';
import { addressService } from '../../../../client-services/address.services';

@Component({
  selector: 'app-address-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatIcon, MatIconButton],
  template: `
    <div class="w-full max-w-[900px] flex flex-col gap-6">
      <!-- Title -->
      <div class="flex items-center justify-center border-b pb-4">
        <button
          type="button"
          class="text-2xl font-semibold text-gray-800 transition hover:text-blue-600 cursor-pointer"
          (click)="loadAddresses()"
        >
          Your Addresses
        </button>
      </div>

      <!-- Address List -->
      <div class="grid gap-4 sm:grid-cols-2">
        @for (addr of addresses(); track addr.id) {
          <div
            class="relative rounded-lg border bg-white p-5 shadow-sm
                   transition duration-300 hover:shadow-md hover:border-blue-400"
          >
            @if (addr.isDefault) {
              <span
                class="absolute top-3 left-3 text-xs px-3 py-1
                       bg-green-100 text-green-700 rounded-full font-medium"
              >
                Default
              </span>
            }

            <div class="absolute top-2 right-2 flex gap-1">
              @if (!addr.isDefault) {
                <button
                  mat-icon-button
                  type="button"
                  (click)="setDefault(addr.id)"
                  class="hover:bg-gray-100 rounded"
                  title="Set as default"
                >
                  <mat-icon class="text-gray-600">star_outline</mat-icon>
                </button>
              }
              <button
                mat-icon-button
                type="button"
                (click)="removeAddress(addr.id)"
                class="hover:bg-red-100 rounded"
                title="Delete address"
              >
                <mat-icon class="text-red-600">delete</mat-icon>
              </button>
            </div>

            <div class="mt-6 flex flex-col gap-2">
              <p class="font-semibold text-gray-800 text-sm">{{ addr.name }}</p>
              <p class="text-xs text-gray-600">📱 {{ addr.phone }}</p>
              <p class="text-xs text-gray-700">📍 {{ addr.addressLine }}</p>
              <p class="text-xs text-gray-600">{{ addr.city }}, {{ addr.country }}</p>
              @if (addr.postalCode) {
                <p class="text-xs text-gray-600">{{ addr.postalCode }}</p>
              }
            </div>
          </div>
        }
      </div>

      <!-- Add Address Section -->
      @if (addresses().length < 3) {
        <div class="border-t pt-6 flex flex-col gap-4">
          <h3 class="text-lg font-semibold text-gray-800">Add New Address</h3>

          <form [formGroup]="form" (ngSubmit)="submit()" class="grid gap-3">
            <input class="input" placeholder="Full Name" formControlName="name" />
            <input class="input" placeholder="Phone" formControlName="phone" />

            <div class="grid grid-cols-2 gap-3">
              <input class="input" placeholder="Country" formControlName="country" />
              <input class="input" placeholder="City" formControlName="city" />
            </div>

            <textarea
              class="input"
              placeholder="Address Line"
              formControlName="addressLine"
              rows="2"
            ></textarea>

            <input
              class="input"
              placeholder="Postal Code (Optional)"
              formControlName="postalCode"
            />

            <!-- MAP -->
            <div class="relative border rounded-lg overflow-hidden bg-gray-50">
              <div class="mb-3 px-4 pt-4">
                <p class="text-sm font-medium text-gray-700">
                  Click or drag marker on map to select location
                </p>
              </div>

              <div #mapElement class="w-full h-80"></div>

              <div class="grid grid-cols-2 gap-3 p-4 bg-blue-50 border-t">
                <div class="flex flex-col">
                  <span class="text-xs text-gray-600 font-medium"> Latitude </span>
                  <span class="text-sm font-mono text-blue-600">
                    {{ latitude() | number: '1.4-4' }}
                  </span>
                </div>

                <div class="flex flex-col">
                  <span class="text-xs text-gray-600 font-medium"> Longitude </span>
                  <span class="text-sm font-mono text-blue-600">
                    {{ longitude() | number: '1.4-4' }}
                  </span>
                </div>
              </div>
            </div>

            <label class="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" formControlName="isDefault" />
              <span class="text-gray-700">Set as default address</span>
            </label>

            <button
              type="submit"
              class="bg-black text-white py-3 rounded-lg font-medium
                     hover:opacity-90 transition disabled:opacity-50
                     flex items-center justify-center gap-2"
              [disabled]="form.invalid"
            >
              <mat-icon class="text-lg">add</mat-icon>
              Add Address
            </button>
          </form>
        </div>
      }
    </div>
  `,
  styles: [
    `
      .input {
        border: 1px solid #e5e7eb;
        border-radius: 8px;
        padding: 12px;
        font-size: 14px;
        outline: none;
        font-family: inherit;
        transition: all 200ms ease-out;
      }

      .input:focus {
        border-color: #2563eb;
        box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
      }

      .input::placeholder {
        color: #9ca3af;
      }

      textarea.input {
        resize: vertical;
        font-family: inherit;
      }
    `,
  ],
})
export class AddressDailog implements OnInit, AfterViewInit {
  @ViewChild('mapElement') mapElement!: ElementRef<HTMLDivElement>;

  addresses = signal<Address[]>([]);
  latitude = signal<number>(33.8938);
  longitude = signal<number>(35.5018);

  private fb = new FormBuilder();

  form = this.fb.group({
    name: ['', Validators.required],
    phone: ['', Validators.required],
    city: ['', Validators.required],
    country: ['', Validators.required],
    addressLine: ['', Validators.required],
    postalCode: [''],
    isDefault: [false],
  });

  private map?: L.Map;
  private marker?: L.Marker;

  setAddresses(addresses: Address[]) {
    this.addresses.set(addresses);
  }

  async loadAddresses() {
    try {
      const addresses: Address[] = await addressService.getAddresses();
      this.setAddresses(addresses);
    } catch (error) {
      console.error('Failed to load addresses:', error);
    }
  }

  async ngOnInit() {
    await this.loadAddresses();
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.initMap();
    }, 300);
  }

  async removeAddress(id: number) {
    try {
      await addressService.deleteAddress(id);
      this.loadAddresses();
    } catch (error) {
      console.error('Failed to delete address:', error);
    }
  }

  async setDefault(id: number) {
    try {
      const updatedAddress = await addressService.setDefaultAddress(id);
      this.loadAddresses();
    } catch (error) {
      console.error('Failed to set default address:', error);
    }
  }

  private initMap() {
    if (this.map || !this.mapElement?.nativeElement) return;

    const defaultLat = this.latitude();
    const defaultLng = this.longitude();

    this.map = L.map(this.mapElement.nativeElement, {
      zoomControl: true,
      preferCanvas: true,
    }).setView([defaultLat, defaultLng], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(this.map);

    this.marker = L.marker([defaultLat, defaultLng], {
      draggable: true,
      title: 'Drag to move or click on map',
    }).addTo(this.map);

    this.marker.on('drag', () => {
      const pos = this.marker!.getLatLng();
      this.updateCoordinates(pos.lat, pos.lng);
    });

    this.marker.on('dragend', () => {
      const pos = this.marker!.getLatLng();
      this.updateCoordinates(pos.lat, pos.lng);
      this.map!.panTo([pos.lat, pos.lng]);
    });

    this.map.on('click', (e: L.LeafletMouseEvent) => {
      const { lat, lng } = e.latlng;
      this.marker!.setLatLng([lat, lng]);
      this.updateCoordinates(lat, lng);
      this.map!.panTo([lat, lng]);
    });

    setTimeout(() => {
      this.map?.invalidateSize();
    }, 150);
  }

  private updateCoordinates(lat: number, lng: number) {
    this.latitude.set(Math.round(lat * 10000) / 10000);
    this.longitude.set(Math.round(lng * 10000) / 10000);
  }

  async submit() {
    if (this.form.invalid) return;

    const formValue = this.form.getRawValue();

    const payload = {
      name: formValue.name || '',
      phone: formValue.phone || '',
      city: formValue.city || '',
      country: formValue.country || '',
      addressLine: formValue.addressLine || '',
      postalCode: formValue.postalCode || '',
      isDefault: formValue.isDefault || false,
      latitude: this.latitude(),
      longitude: this.longitude(),
    };

    try {
      const response = await addressService.addAddress(payload);

      this.loadAddresses();
      this.form.reset({
        name: '',
        phone: '',
        city: '',
        country: '',
        addressLine: '',
        postalCode: '',
        isDefault: false,
      });

      const defaultLat = 33.8938;
      const defaultLng = 35.5018;

      this.marker?.setLatLng([defaultLat, defaultLng]);
      this.map?.panTo([defaultLat, defaultLng]);
      this.latitude.set(defaultLat);
      this.longitude.set(defaultLng);
    } catch (error) {
      console.error('Failed to add address:', error);
    }
  }
}
