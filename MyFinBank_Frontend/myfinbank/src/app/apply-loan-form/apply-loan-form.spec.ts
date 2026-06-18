import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApplyLoanForm } from './apply-loan-form';

describe('ApplyLoanForm', () => {
  let component: ApplyLoanForm;
  let fixture: ComponentFixture<ApplyLoanForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ApplyLoanForm],
    }).compileComponents();

    fixture = TestBed.createComponent(ApplyLoanForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
