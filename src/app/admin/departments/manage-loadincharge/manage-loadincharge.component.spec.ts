import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageLoadinchargeComponent } from './manage-loadincharge.component';

describe('ManageLoadinchargeComponent', () => {
  let component: ManageLoadinchargeComponent;
  let fixture: ComponentFixture<ManageLoadinchargeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ManageLoadinchargeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageLoadinchargeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
