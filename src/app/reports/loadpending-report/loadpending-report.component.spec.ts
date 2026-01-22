import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoadpendingReportComponent } from './loadpending-report.component';

describe('LoadpendingReportComponent', () => {
  let component: LoadpendingReportComponent;
  let fixture: ComponentFixture<LoadpendingReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LoadpendingReportComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoadpendingReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
