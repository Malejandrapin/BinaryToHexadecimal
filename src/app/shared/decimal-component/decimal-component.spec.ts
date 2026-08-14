import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DecimalComponent } from './decimal-component';

describe('DecimalComponent', () => {
  let component: DecimalComponent;
  let fixture: ComponentFixture<DecimalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DecimalComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DecimalComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
