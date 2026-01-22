import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserBookedReportComponent } from './user-booked-report.component';

describe('UserBookedReportComponent', () => {
  let component: UserBookedReportComponent;
  let fixture: ComponentFixture<UserBookedReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UserBookedReportComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserBookedReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
