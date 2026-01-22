import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeliveryTallyReportComponent } from './delivery-tally-report.component';

describe('DeliveryTallyReportComponent', () => {
  let component: DeliveryTallyReportComponent;
  let fixture: ComponentFixture<DeliveryTallyReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeliveryTallyReportComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeliveryTallyReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
