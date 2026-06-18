import { Api } from '../services/api';
import { Component, OnInit, ChangeDetectorRef, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-my-loans',
  standalone:false,
  templateUrl: './my-loans.html',
  styleUrls: ['./my-loans.css'],
  encapsulation: ViewEncapsulation.None
})
export class MyLoans implements OnInit {

  loans: any[] = [];
  role = '';

  constructor(private api: Api, private cd: ChangeDetectorRef) {}

  ngOnInit() {

    const token: any = localStorage.getItem('token');
    const payload = JSON.parse(atob(token.split('.')[1]));

    const email = payload.sub;
    this.role = payload.role;   // ✅ GET ROLE

    // ✅ ROLE BASED API CALL

    if (this.role === 'USER') {
      this.api.getUserLoans(email).subscribe(this.handleResponse);
    }
    else if (this.role === 'LOAN_OFFICER') {
      this.api.getAllLoans().subscribe(this.handleResponse);   // ✅ officer API
    }
    else if (this.role === 'ADMIN') {
      this.api.getAllLoans().subscribe(this.handleResponse);   // ✅ reuse (or create admin API)
    }
  }

  // ✅ COMMON HANDLER
  handleResponse = (res: any) => {
    console.log("DATA:", res);
    this.loans = res ? [...res] : [];
    this.cd.detectChanges();
  };

}
