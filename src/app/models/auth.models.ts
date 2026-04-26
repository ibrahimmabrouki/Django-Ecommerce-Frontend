import { User } from './user.models';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  user: User;
  access: string;
  refresh: string;
}

export interface RegisterPayload {
  image?: File;
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface RegisterResponse {
  message: string;
  user: User;
  access: string;
  refresh: string;
}
