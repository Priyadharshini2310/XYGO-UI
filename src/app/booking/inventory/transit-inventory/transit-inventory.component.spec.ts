import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TransitInventoryComponent } from './transit-inventory.component';

describe('TransitInventoryComponent', () => {
  let component: TransitInventoryComponent;
  let fixture: ComponentFixture<TransitInventoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TransitInventoryComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TransitInventoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
