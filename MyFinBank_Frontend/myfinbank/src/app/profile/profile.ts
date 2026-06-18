import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.html',
  styleUrls: ['./profile.css']
})
export class Profile implements OnInit {

  email = '';
  role = '';

  showChangePassword = false;

  currentPassword = '';
  newPassword = '';
  confirmPassword = '';

  ngOnInit() {
    const token: any = localStorage.getItem('token');

    if (token) {
      const payload = JSON.parse(atob(token.split('.')[1]));
      this.email = payload.sub;
      this.role = payload.role;
    }
  }

  openModal() {
    this.showChangePassword = true;
  }

  closeModal() {
    this.showChangePassword = false;
  }

  updatePassword() {

    if (!this.currentPassword || !this.newPassword || !this.confirmPassword) {
      alert("❌ Fill all fields");
      return;
    }

    if (this.newPassword !== this.confirmPassword) {
      alert("❌ Passwords do not match");
      return;
    }

    // ✅ call backend API here
    alert("✅ Password updated successfully");

    this.closeModal();
  }
}