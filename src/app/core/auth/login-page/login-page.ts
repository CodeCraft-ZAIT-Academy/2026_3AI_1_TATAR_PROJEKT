import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { AuthService, UserRole } from '../../../core/auth/auth.service';
@Component({
  imports: [FormsModule, MatButtonModule, MatFormFieldModule, MatInputModule, MatSelectModule],
  selector: 'app-login-page', styleUrl: './login-page.css', templateUrl: './login-page.html',
})
export class LoginPage {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  email = '';
  password = '';
  role: UserRole = 'customer';
  readonly errorMessage = signal('');
  submit(): void {
    if (!this.auth.login(this.email, this.password, this.role)) {
      this.errorMessage.set('Zadaj e-mail a heslo.');
      return;
    }
    void this.router.navigateByUrl(this.role === 'admin' ? '/admin' : '/account/bookings');
  }
}