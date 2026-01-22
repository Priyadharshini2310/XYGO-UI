import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TollTransactionComponent } from './toll-transaction.component';

describe('TollTransactionComponent', () => {
  let component: TollTransactionComponent;
  let fixture: ComponentFixture<TollTransactionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TollTransactionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TollTransactionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
