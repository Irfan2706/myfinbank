import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Login } from './login/login';
import { Register } from './register/register';
import { Dashboard } from './dashboard/dashboard';
import { ApplyLoan } from './apply-loan/apply-loan';
import { MyLoans } from './my-loans/my-loans';
import { Officer } from './officer/officer';
import { Admin } from './admin/admin';
import { Profile } from './profile/profile';   // ✅ ADD

import { EmiCalculator } from './emi-calculator/emi-calculator';
import { LoanTracking } from './loan-tracking/loan-tracking';

const routes: Routes = [
  { path: '', component: Login },
  { path: 'register', component: Register },
  { path: 'dashboard', component: Dashboard },
  { path: 'apply-loan', component: ApplyLoan },
  { path: 'my-loans', component: MyLoans },
  { path: 'officer', component: Officer },
  { path: 'admin', component: Admin },
  { path: 'login' , component: Login},

{ path: 'emi-calculator', component: EmiCalculator },
  { path: 'loan-tracking', component: LoanTracking },

  { path: 'profile', component: Profile }   // ✅ ADD THIS
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
