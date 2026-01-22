import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddDeliveryDiscountComponent } from './add-delivery-discount.component';

describe('AddDeliveryDiscountComponent', () => {
  let component: AddDeliveryDiscountComponent;
  let fixture: ComponentFixture<AddDeliveryDiscountComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddDeliveryDiscountComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddDeliveryDiscountComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
