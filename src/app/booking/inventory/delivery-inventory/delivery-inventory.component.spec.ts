import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeliveryInventoryComponent } from './delivery-inventory.component';

describe('DeliveryInventoryComponent', () => {
  let component: DeliveryInventoryComponent;
  let fixture: ComponentFixture<DeliveryInventoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeliveryInventoryComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeliveryInventoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
