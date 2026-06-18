import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Api } from '../services/api';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',

  // ✅ FIXED HERE (must be plural & array)
  styleUrls: ['./login.css'],
})
export class Login {

  email = '';
  password = '';
  error = '';   // ✅ added error handling

  constructor(private api: Api, private router: Router) {}

  login() {

    const data = {
      email: this.email,
      password: this.password
    };

    this.api.login(data).subscribe({

      // ✅ SUCCESS
      next: (res: any) => {

        localStorage.setItem('token', res.token);

        const payload = JSON.parse(atob(res.token.split('.')[1]));
        const role = payload.role;

        // ✅ ROLE BASED REDIRECT
        if (role === 'USER') this.router.navigate(['/dashboard']);
        else if (role === 'LOAN_OFFICER') this.router.navigate(['/officer']);
        else if (role === 'ADMIN') this.router.navigate(['/admin']);
      },

      // ✅ ERROR HANDLING (VERY IMPORTANT)
      error: (err) => {
        console.log(err);
        this.error = err.error || 'Login failed';
      }
    });
  }

  // ✅ REGISTER NAVIGATION
  goRegister() {
    this.router.navigate(['/register']);
  }
  showPassword = false;

togglePassword() {
  this.showPassword = !this.showPassword;
}

}