import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OgplSettelmentReportComponent } from './ogpl-settelment-report.component';

describe('OgplSettelmentReportComponent', () => {
  let component: OgplSettelmentReportComponent;
  let fixture: ComponentFixture<OgplSettelmentReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OgplSettelmentReportComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OgplSettelmentReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
