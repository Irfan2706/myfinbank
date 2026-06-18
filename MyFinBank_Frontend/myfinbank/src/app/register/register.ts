import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Api } from '../services/api';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class Register {

  name = '';
  email = '';
  password = '';
  confirmPassword = '';      // ✅ added
  role = 'USER';
  error = '';

  showPassword = false;      // ✅ FIXED (your error)
  showConfirmPassword = false; // ✅ for confirm field

  constructor(private api: Api, private router: Router) {}

  // ✅ PASSWORD TOGGLE
  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  // ✅ REGISTER FUNCTION
  register() {

    // ✅ VALIDATION
    if (this.password !== this.confirmPassword) {
      this.error = 'Passwords do not match ❌';
      return;
    }

    const data = {
      name: this.name,
      email: this.email,
      password: this.password,
      role: this.role
    };

    this.api.register(data).subscribe({

      next: () => {
        alert('Registration Successful ✅');
        this.router.navigate(['/']);   // ✅ back to login
      },

      error: (err) => {
        this.error = err.error || 'Registration failed';
      }
    });
  }

  // ✅ BACK TO LOGIN
  goLogin() {
    this.router.navigate(['/']);
  }
}