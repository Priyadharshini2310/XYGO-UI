import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserLoginReportComponent } from './user-login-report.component';

describe('UserLoginReportComponent', () => {
  let component: UserLoginReportComponent;
  let fixture: ComponentFixture<UserLoginReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UserLoginReportComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserLoginReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
