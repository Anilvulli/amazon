import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.css'
})
export class ForgotPassword {

  email = '';
  newPassword = '';
  confirmPassword = '';

  constructor(
    private auth: Auth,
    private router: Router
  ) {}

  resetPassword(): void {
    if (!this.email || !this.newPassword || !this.confirmPassword) {
      alert('Please fill in all fields!');
      return;
    }

    if (this.newPassword.length < 6) {
      alert('Password must contain at least 6 characters!');
      return;
    }

    if (this.newPassword !== this.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    const success = this.auth.resetPassword(
      this.email,
      this.newPassword
    );

    if (success) {
      alert('Password reset successful!');
      this.router.navigate(['/login']);
    } else {
      alert('Email address not found!');
    }
  }
}
