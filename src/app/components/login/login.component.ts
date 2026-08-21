import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LoginRequest, Role } from '../../models/user';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  password = '';
  role: Role = 'ASSIGNEE';
  errorMessage = '';
  loading = false;

  constructor(private auth: AuthService, private router: Router) {}

  onLogin(): void {
    this.errorMessage = '';
    if (!this.email || !this.password) {
      this.errorMessage = 'Please enter email and password.';
      return;
    }
    this.loading = true;
    const req: LoginRequest = { email: this.email, password: this.password, role: this.role };
    this.auth.login(req).subscribe({
      next: () => {
        this.loading = false;
        // FIX: match the real route strings in app-routing.module.ts
        this.router.navigate([
          this.auth.isOwner() ? '/project-owner-dashboard' : '/assignee-dashboard'
        ]);
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = (err.status === 401 || err.status === 400)
          ? 'Invalid credentials.'
          : 'Login failed. Is the backend running?';
      }
    });
  }
}
