import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParcelBookingComponent } from './parcel-booking.component';

describe('ParcelBookingComponent', () => {
  let component: ParcelBookingComponent;
  let fixture: ComponentFixture<ParcelBookingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ParcelBookingComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ParcelBookingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
