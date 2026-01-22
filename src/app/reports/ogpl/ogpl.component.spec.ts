import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OgplComponent } from './ogpl.component';

describe('OgplComponent', () => {
  let component: OgplComponent;
  let fixture: ComponentFixture<OgplComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OgplComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OgplComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
