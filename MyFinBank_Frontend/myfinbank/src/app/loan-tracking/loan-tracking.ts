import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Api } from '../services/api';

@Component({
  selector: 'app-loan-tracking',
  standalone:false,
  templateUrl: './loan-tracking.html',
  styleUrls: ['./loan-tracking.css']
})
export class LoanTracking implements OnInit {

  loan: any;

  constructor(private api: Api, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    const token: any = localStorage.getItem('token');

    if (token) {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const email = payload.sub;

      this.api.getUserLoans(email).subscribe({
        next: (res: any) => {
          console.log("API DATA:", res);

          if (res && res.length > 0) {
            this.loan = res[0];
            console.log("FINAL LOAN:", this.loan);

            this.cdr.detectChanges();  // ✅ FIX
          }
        },
        error: (err) => {
          console.error("API ERROR:", err);
        }
      });
    }
  }

  get progress(): number {
    if (!this.loan) return 0;

    if (this.loan.status === 'PENDING') return 30;
    if (this.loan.status === 'VERIFIED') return 70;
    if (this.loan.status === 'APPROVED') return 100;

    return 10;
  }
}