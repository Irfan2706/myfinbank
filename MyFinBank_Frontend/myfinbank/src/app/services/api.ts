import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Api {

  // ✅ FIXED BASE URL
  baseUrl = 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  // ✅ LOGIN
  login(data: any) {
    return this.http.post(this.baseUrl + '/auth/login', data);
  }

  // ✅ APPLY LOAN
  applyLoan(data: any) {
    const token = localStorage.getItem('token');

    return this.http.post(
      this.baseUrl + '/loan/apply',
      data,
      {
        headers: { Authorization: 'Bearer ' + token }
      }
    );
  }

  // ✅ USER LOANS
  getUserLoans(email: string) {
    const token = localStorage.getItem('token');

    return this.http.get(
      this.baseUrl + '/loan/status/' + email,
      {
        headers: { Authorization: 'Bearer ' + token }
      }
    );
  }

  // ✅ ALL LOANS (FIX ONLY HERE ✅)
  getAllLoans() {
    const token = localStorage.getItem('token');

    return this.http.get(
      this.baseUrl + '/officer/all',   // ✅ CHANGED
      {
        headers: { Authorization: 'Bearer ' + token }
      }
    );
  }

  // ✅ VERIFY (FIX ONLY HERE ✅)
  verifyLoan(id: number, status: string) {
    const token = localStorage.getItem('token');

    return this.http.put(
      this.baseUrl + '/officer/verify/' + id + '?status=' + status, // ✅ CHANGED
      {},
      {
        headers: { Authorization: 'Bearer ' + token }
      }
    );
  }

  // ✅ APPROVE (FIX ONLY HERE ✅)
  approveLoan(id: number) {
    const token = localStorage.getItem('token');

    return this.http.put(
      this.baseUrl + '/admin/approve/' + id, // ✅ CHANGED
      {},
      {
        headers: { Authorization: 'Bearer ' + token }
      }
    );
  }

  // ✅ REJECT (FIX ONLY HERE ✅)
  rejectLoan(id: number) {
    const token = localStorage.getItem('token');

    return this.http.put(
      this.baseUrl + '/admin/reject/' + id, // ✅ CHANGED
      {},
      {
        headers: { Authorization: 'Bearer ' + token }
      }
    );
  }

  // ✅ REGISTER
  register(data: any) {
    return this.http.post(this.baseUrl + '/auth/register', data);
  }
  // ✅ ADMIN → GET ALL LOANS
getAdminLoans() {
  const token = localStorage.getItem('token');

  return this.http.get(
    this.baseUrl + '/admin/all',
    {
      headers: { Authorization: 'Bearer ' + token }
    }
  );
}
// ✅ HOLD LOAN (ADMIN)
holdLoan(id: number) {
  const token = localStorage.getItem('token');

  return this.http.put(
    this.baseUrl + '/admin/hold/' + id,
    {},
    {
      headers: { Authorization: 'Bearer ' + token }
    }
  );
}
getDocuments(id: number) {
  const token = localStorage.getItem('token');

  return this.http.get(
    this.baseUrl + '/officer/document/' + id,
    {
      headers: { Authorization: 'Bearer ' + token }
    }
  );
}
}
