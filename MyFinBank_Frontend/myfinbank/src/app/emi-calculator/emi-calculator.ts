import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-emi-calculator',
  standalone: false,
  styleUrls: ['./emi-calculator.css'],
  templateUrl: './emi-calculator.html'
})
export class EmiCalculator {

  constructor(private router: Router) {}  // ✅ THIS WAS MISSING

  amount: number = 25000;
  interest: number = 7.5;
  tenure: number = 24;

  get emi() {
    const r = this.interest / 12 / 100;
    const n = this.tenure;

    return Math.round(
      (this.amount * r * Math.pow(1 + r, n)) /
      (Math.pow(1 + r, n) - 1)
    );
  }

  get totalPayment() {
    return this.emi * this.tenure;
  }

  get totalInterest() {
    return this.totalPayment - this.amount;
  }

  goApplyLoan() {
    this.router.navigate(['/apply-loan']);  // ✅ NOW WORKS
  }
}
