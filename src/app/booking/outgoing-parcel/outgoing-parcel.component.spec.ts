import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OutgoingParcelComponent } from './outgoing-parcel.component';

describe('OutgoingParcelComponent', () => {
  let component: OutgoingParcelComponent;
  let fixture: ComponentFixture<OutgoingParcelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OutgoingParcelComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OutgoingParcelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
