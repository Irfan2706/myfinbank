import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoanTracking } from './loan-tracking';

describe('LoanTracking', () => {
  let component: LoanTracking;
  let fixture: ComponentFixture<LoanTracking>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LoanTracking],
    }).compileComponents();

    fixture = TestBed.createComponent(LoanTracking);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
