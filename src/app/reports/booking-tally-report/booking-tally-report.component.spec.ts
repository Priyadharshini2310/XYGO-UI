import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookingTallyReportComponent } from './booking-tally-report.component';

describe('BookingTallyReportComponent', () => {
  let component: BookingTallyReportComponent;
  let fixture: ComponentFixture<BookingTallyReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BookingTallyReportComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookingTallyReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
