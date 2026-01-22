import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookingInventoryComponent } from './booking-inventory.component';

describe('BookingInventoryComponent', () => {
  let component: BookingInventoryComponent;
  let fixture: ComponentFixture<BookingInventoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BookingInventoryComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookingInventoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
