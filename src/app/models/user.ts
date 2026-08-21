export type Role = 'OWNER' | 'ASSIGNEE';

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
  profilePicture?: string;
}

export interface LoginRequest { email: string; password: string; role: Role; }
export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  role: Role;
  profilePicture?: string;
}

export interface LoginResponse {
  id: number;
  name: string;
  email: string;
  role: Role;
  profilePicture: string;
}