import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { RegisterRequest, Role } from '../../models/user';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  form: FormGroup;
  errorMessage = '';
  loading = false;

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.form = this.fb.group({
      name:           ['', [Validators.required, Validators.minLength(2)]],
      email:          ['', [Validators.required, Validators.email]],
      password:       ['', [Validators.required, Validators.minLength(6)]],
      confirm:        ['', [Validators.required]],
      profilePicture: ['', [Validators.pattern(/^https?:\/\/.+/i)]],   // ← NEW: optional, must be a URL if provided
      role:           ['ASSIGNEE' as Role, [Validators.required]],
    }, { validators: RegisterComponent.passwordsMatch });
  }

  static passwordsMatch(group: AbstractControl): ValidationErrors | null {
    const pw = group.get('password')?.value;
    const cf = group.get('confirm')?.value;
    return pw && cf && pw !== cf ? { mismatch: true } : null;
  }

  invalid(ctrl: string): boolean {
    const c = this.form.get(ctrl);
    return !!c && c.invalid && (c.dirty || c.touched);
  }

  onRegister(): void {
    this.errorMessage = '';
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.errorMessage = this.form.hasError('mismatch')
        ? 'Passwords do not match.'
        : 'Please fix the highlighted fields.';
      return;
    }
    this.loading = true;
    const { name, email, password, role, profilePicture } = this.form.value;
    const req: RegisterRequest = { name, email, password, role };
    // only send the field if the user actually typed a URL
    if (profilePicture?.trim()) { req.profilePicture = profilePicture.trim(); }

    this.auth.register(req).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/login']);   // 201, no session → log in through the working flow
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = (err.status === 400 || err.status === 409)
          ? 'That email may already be registered.'
          : 'Sign up failed. Is the backend running?';
      }
    });
  }
}

