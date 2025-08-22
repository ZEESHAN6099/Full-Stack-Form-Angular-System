
export interface DummyUser {
  id: number;
  email: string;
  password: string; // only for dummy/testing; never store plaintext in real apps
 
}

export interface LoginModel{
  email:string;
  password:string;
}

export interface SignupModel{
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}
export const DUMMY_USERS: DummyUser[] = [
  { id: 1, email: 'zees@gmail.com', password: 'p123' },
  { id: 2, email: 'ali@gmail.com', password: 'Password1234!' },
  { id: 3, email: 'ahmed@gmail.com', password: 'Password12345!' },
  { id: 4, email: 'adil@gmail.com', password: 'Password12345!'}
];


export interface AuthResponse {
  success: boolean;
  user?: DummyUser;
  message: string;
}
