import { Component } from '@angular/core';
import { Api } from '../services/api';

@Component({
  selector: 'app-apply-loan',
  standalone:false,
  templateUrl: './apply-loan.html',
  styleUrls: ['./apply-loan.css']
})
export class ApplyLoan {

  amount = '';
  loanType = '';
  documents = '';
  requiredDocs = '';

  constructor(private api: Api) {}

  onLoanTypeChange() {
    if (this.loanType === 'CAR') {
      this.requiredDocs = 'LICENSE, RC';
    } else if (this.loanType === 'HOME') {
      this.requiredDocs = 'AADHAR, SALARY_SLIP';
    } else if (this.loanType === 'PERSONAL') {
      this.requiredDocs = 'ID_PROOF, BANK_STATEMENT';
    } else if (this.loanType === 'EDUCATION') {
      this.requiredDocs = 'COLLEGE_ID, ADMISSION_LETTER';
    } else if (this.loanType === 'BUSINESS') {
      this.requiredDocs = 'GST_CERTIFICATE, BANK_STATEMENT';
    } else if (this.loanType === 'GOLD') {
      this.requiredDocs = 'GOLD_PROOF, ID_PROOF';
    }
  }

  applyLoan() {
    const token: any = localStorage.getItem('token');
    const payload = JSON.parse(atob(token.split('.')[1]));

    const data = {
      userEmail: payload.sub,
      amount: this.amount,
      loanType: this.loanType,
      documents: this.documents
    };

    this.api.applyLoan(data).subscribe({
      next: () => alert("✅ Loan Applied Successfully"),
      error: () => alert("❌ Error applying loan")
    });
  }
}