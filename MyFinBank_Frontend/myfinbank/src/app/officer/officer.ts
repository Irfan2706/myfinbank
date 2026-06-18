import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Api } from '../services/api';
import { Router } from '@angular/router';

@Component({
  selector: 'app-officer',
  standalone:false,
  templateUrl: './officer.html',
  styleUrls: ['./officer.css']
})
export class Officer implements OnInit {

  loans: any[] = [];
  allLoans: any[] = [];

  loanId: number = 0;
  submitted: any[] = [];
  required: any[] = [];

  searchText: string = '';

  constructor(
    private api: Api,
    private cd: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadLoans();
  }

  loadLoans() {
    this.api.getAllLoans().subscribe((res: any) => {
      this.loans = res;
      this.allLoans = res;
      this.cd.detectChanges();
    });
  }

  verify(id: number) {
    this.api.verifyLoan(id, 'VERIFIED').subscribe(() => {
      alert("✅ Loan Verified");
      this.loadLoans();
    });
  }

  search() {
    this.api.getDocuments(this.loanId).subscribe((res: any) => {
      this.required = res.requiredDocs || [];
      this.submitted = res.submittedDocs || [];
    });
  }

  isSubmitted(doc: string) {
    return this.submitted
      .map((d: string) => d.toLowerCase().replace(/_/g,'').replace(/\s/g,''))
      .includes(doc.toLowerCase().replace(/_/g,'').replace(/\s/g,''));
  }

  filterLoans() {
    this.loans = this.allLoans.filter(l =>
      l.userEmail.toLowerCase().includes(this.searchText.toLowerCase()) ||
      l.loanType.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
  scrollToDocs() {
  document.getElementById('doc-section')?.scrollIntoView({ behavior: 'smooth' });
}

}
