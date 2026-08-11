import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Convertercomponent } from './convertercomponent';

describe('Convertercomponent', () => {
  let component: Convertercomponent;
  let fixture: ComponentFixture<Convertercomponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Convertercomponent],
    }).compileComponents();

    fixture = TestBed.createComponent(Convertercomponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
