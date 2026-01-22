import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OgplSettelmentComponent } from './ogpl-settelment.component';

describe('OgplSettelmentComponent', () => {
  let component: OgplSettelmentComponent;
  let fixture: ComponentFixture<OgplSettelmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OgplSettelmentComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OgplSettelmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
