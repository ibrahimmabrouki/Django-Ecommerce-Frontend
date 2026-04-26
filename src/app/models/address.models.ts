export interface Address {
  id: number;
  name: string;
  phone: string;
  city: string;
  country: string;
  addressLine: string;
  postalCode?: string;
  isDefault: boolean;
  latitude: number;
  longitude: number;
}