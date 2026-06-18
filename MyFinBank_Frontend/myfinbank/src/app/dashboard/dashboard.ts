import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Api } from '../services/api';   // ✅ IMPORTANT
import { ChangeDetectorRef } from '@angular/core';

// ✅ Chart
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard implements OnInit {

  totalAmount = 0;
  totalEmi = 0;
  activeLoans = 0;

  role = '';

  constructor(private router: Router, private api: Api , private cd: ChangeDetectorRef) {}
ngOnInit(): void {

  const token: any = localStorage.getItem('token');

  console.log("TOKEN:", token);   // ✅ debug

 if (token) {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));

    if (!payload || !payload.sub) {
      console.log("❌ Invalid payload");
      return;
    }

    const email = payload.sub;

    this.api.getUserLoans(email).subscribe({
      next: (data: any) => {

        this.totalAmount = 0;
        this.totalEmi = 0;
        this.activeLoans = 0;

        for (let loan of data) {
          this.totalAmount += Number(loan.amount);
          this.totalEmi += Number(loan.emi);

          if (loan.status === 'APPROVED' || loan.status === 'PENDING') {
            this.activeLoans++;
          }
        }
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error("API ERROR:", err);
      }
    });

  } catch (e) {
    console.error("Token parse error:", e);
  }
}
  setTimeout(() => {
    this.loadCharts();
  }, 300);
}

  // ✅ GRAPH FUNCTION
  loadCharts() {

    new Chart('barChart', {
      type: 'bar',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
        datasets: [{
          label: 'Loan Amount',
          data: [20000, 9000, 50000, 25000, 26000],
          backgroundColor: '#0f96ef'
        }]
      }
    });

    new Chart('lineChart', {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
        datasets: [{
          label: 'Repayments',
          data: [4000, 9000, 6000, 19000, 26000],
          borderColor: '#02f647',
          fill: false
        }]
      }
    });
  }

  // ✅ NAVIGATION
  goDashboard() { this.router.navigate(['/dashboard']); }
  goApplyLoan() { this.router.navigate(['/apply-loan']); }
  goMyLoans() { this.router.navigate(['/my-loans']); }
  goProfile() { this.router.navigate(['/profile']); }
  goTracking() { this.router.navigate(['/loan-tracking']); }
  goEmiCalculator() { this.router.navigate(['/emi-calculator']); }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/']);
  }
}
