export type User = {
  id: number;
  name: string;
  email: string;
  imageUrl: string;
  createdAt: Date;
};

export type SignUpParams = {
  name: string;
  email: string;
  password: string;
  confirmPassword?:string,
  checkout?: boolean;
  dialogid: string;
};

export type SignInParams = Omit<SignUpParams, 'name'>;
