import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BinaryComponent } from './binary-component';

describe('BinaryComponent', () => {
  let component: BinaryComponent;
  let fixture: ComponentFixture<BinaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BinaryComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BinaryComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
