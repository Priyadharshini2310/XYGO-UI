import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserDeliveryReportComponent } from './user-delivery-report.component';

describe('UserDeliveryReportComponent', () => {
  let component: UserDeliveryReportComponent;
  let fixture: ComponentFixture<UserDeliveryReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UserDeliveryReportComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserDeliveryReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
