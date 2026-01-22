import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OgplConsolidatedComponent } from './ogpl-consolidated.component';

describe('OgplConsolidatedComponent', () => {
  let component: OgplConsolidatedComponent;
  let fixture: ComponentFixture<OgplConsolidatedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OgplConsolidatedComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OgplConsolidatedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
