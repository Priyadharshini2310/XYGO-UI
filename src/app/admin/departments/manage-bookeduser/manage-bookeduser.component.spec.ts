import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageBookeduserComponent } from './manage-bookeduser.component';

describe('ManageBookeduserComponent', () => {
  let component: ManageBookeduserComponent;
  let fixture: ComponentFixture<ManageBookeduserComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ManageBookeduserComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageBookeduserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
