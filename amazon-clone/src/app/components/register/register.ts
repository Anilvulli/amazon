import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  name = '';
  email = '';
  password = '';
  confirmPassword = '';

  constructor(
    private auth: Auth,
    private router: Router
  ) {}

  register(): void {
    if (!this.name || !this.email || !this.password || !this.confirmPassword) {
      alert('Please fill in all fields!');
      return;
    }

    if (this.password !== this.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    if (this.password.length < 6) {
      alert('Password must contain at least 6 characters!');
      return;
    }

    const success = this.auth.register(
      this.name,
      this.email,
      this.password
    );

    if (success) {
      alert('Registration successful! Please login.');
      this.router.navigate(['/login']);
    } else {
      alert('This email is already registered!');
    }
  }
}