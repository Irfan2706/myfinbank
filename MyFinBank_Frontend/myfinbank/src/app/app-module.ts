import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { App } from './app';
import { Login } from './login/login';
import { Dashboard } from './dashboard/dashboard';
import { ApplyLoan } from './apply-loan/apply-loan';
import { Officer } from './officer/officer';
import { Admin } from './admin/admin';
import { Register } from './register/register';

import { AppRoutingModule } from './app-routing-module';
import { MyLoans } from './my-loans/my-loans';
import { Profile } from './profile/profile';
import { ApplyLoanForm } from './apply-loan-form/apply-loan-form';
import { EmiCalculator } from './emi-calculator/emi-calculator';
import { LoanTracking } from './loan-tracking/loan-tracking';

@NgModule({
  declarations: [
    App,
    Login,
    Dashboard,
    ApplyLoan,
    Officer,
    Admin,
    Register,
    MyLoans,
    Profile,
    ApplyLoanForm,
    EmiCalculator,
    LoanTracking,
  ],

  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,
    AppRoutingModule, // ✅ ONLY THIS FOR ROUTING
  ],

  providers: [],
  bootstrap: [App],
})
export class AppModule {}
