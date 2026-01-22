import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserSummaryBookedReportComponent } from './user-summary-booked-report.component';

describe('BookingSummaryReportComponent', () => {
  let component:UserSummaryBookedReportComponent;
  let fixture: ComponentFixture<UserSummaryBookedReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UserSummaryBookedReportComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserSummaryBookedReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
