import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserOgplReportComponent } from './user-ogpl-report.component';

describe('UserOgplReportComponent', () => {
  let component: UserOgplReportComponent;
  let fixture: ComponentFixture<UserOgplReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UserOgplReportComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserOgplReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
