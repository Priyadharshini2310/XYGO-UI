import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VehicleAllotmentComponent } from './vehicle-allotment.component';

describe('VehicleAllotmentComponent', () => {
  let component: VehicleAllotmentComponent;
  let fixture: ComponentFixture<VehicleAllotmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VehicleAllotmentComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VehicleAllotmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
