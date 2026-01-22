import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExpirationConfigurationComponent } from './expiration-configuration.component';

describe('ExpirationConfigurationComponent', () => {
  let component: ExpirationConfigurationComponent;
  let fixture: ComponentFixture<ExpirationConfigurationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ExpirationConfigurationComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExpirationConfigurationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
