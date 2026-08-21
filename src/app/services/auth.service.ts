import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { LoginRequest, LoginResponse, RegisterRequest, Role } from '../models/user';

interface StoredUser {
  id: number; role: Role; name: string; email: string; profilePicture: string;
}
const KEY = 'its_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly base = environment.authApi;
  private user: StoredUser | null = null;

  constructor(private http: HttpClient) {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      try { this.user = JSON.parse(raw); } catch { localStorage.removeItem(KEY); }
    }
  }

  login(req: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.base}/login`, req).pipe(
      tap(res => {
        this.user = {
          id: res.id, role: res.role, name: res.name,
          email: res.email, profilePicture: res.profilePicture,
        };
        localStorage.setItem(KEY, JSON.stringify(this.user));
      })
    );
  }

  // POST /register returns 201 + UserResponseDTO (no token) → do NOT store a session.
  // RegisterComponent redirects to /login after this succeeds.
  register(req: RegisterRequest): Observable<unknown> {
    return this.http.post(`${this.base}/register`, req);
  }

  logout(): void {
    this.user = null;
    localStorage.removeItem(KEY);
  }

  userId(): number | null { return this.user?.id ?? null; }
  role(): Role | null { return this.user?.role ?? null; }
  username(): string { return this.user?.name ?? ''; }
  email(): string { return this.user?.email ?? ''; }
  photoUrl(): string {
    const p = this.user?.profilePicture;
    return p && p !== 'string' ? p : '';
  }
  isLoggedIn(): boolean { return this.user !== null; }
  isOwner(): boolean { return this.user?.role === 'OWNER'; }
  isAssignee(): boolean { return this.user?.role === 'ASSIGNEE'; }
  initials(): string {
    return this.username().split(' ').filter(Boolean)
      .map(w => w[0]).join('').slice(0, 2).toUpperCase() || '?';
  }
}
