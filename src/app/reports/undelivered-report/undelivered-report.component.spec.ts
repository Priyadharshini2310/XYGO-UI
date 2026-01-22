import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UndeliveredReportComponent } from './undelivered-report.component';

describe('UndeliveredReportComponent', () => {
  let component: UndeliveredReportComponent;
  let fixture: ComponentFixture<UndeliveredReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UndeliveredReportComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UndeliveredReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
