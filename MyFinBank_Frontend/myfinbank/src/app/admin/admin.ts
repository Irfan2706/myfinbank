import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Api } from '../services/api';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin',
  standalone:false,
  templateUrl: './admin.html',
  styleUrls: ['./admin.css']
})
export class Admin implements OnInit {

  loans: any[] = [];

  // ✅ Loader state
  loadingId: number | null = null;

  constructor(
    private api: Api,
    private cd: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadLoans();
  }

  loadLoans() {
    this.api.getAdminLoans().subscribe({
      next: (res: any) => {
        this.loans = Array.isArray(res) ? res : Object.values(res);
        this.cd.detectChanges();
      },
      error: () => {
        this.loans = [];
      }
    });
  }

  approve(id: number) {
    this.loadingId = id;

    this.api.approveLoan(id).subscribe(() => {
      alert("✅ Approved");
      this.loadingId = null;
      this.loadLoans();
    });
  }

  reject(id: number) {
    this.loadingId = id;

    this.api.rejectLoan(id).subscribe(() => {
      alert("❌ Rejected");
      this.loadingId = null;
      this.loadLoans();
    });
  }

  hold(id: number) {
    this.loadingId = id;

    this.api.holdLoan(id).subscribe(() => {
      alert("⏸ On Hold");
      this.loadingId = null;
      this.loadLoans();
    });
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
