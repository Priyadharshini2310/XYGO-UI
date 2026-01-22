import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OGplTallyReportComponent } from './ogpl-tally-report.component';

describe('OGplTallyReportComponent', () => {
  let component: OGplTallyReportComponent;
  let fixture: ComponentFixture<OGplTallyReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OGplTallyReportComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OGplTallyReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
