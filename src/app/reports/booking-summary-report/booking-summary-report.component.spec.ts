import { ComponentFixture, TestBed } from '@angular/core/testing';
import{BookingSummaryReportComponent}from './booking-summary-report.component'

describe('SummaryBookedReportComponent', () => {
  let component: BookingSummaryReportComponent;
  let fixture: ComponentFixture<BookingSummaryReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BookingSummaryReportComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookingSummaryReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
