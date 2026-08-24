import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResultErrorComponenet } from './result-error-componenet';

describe('ResultErrorComponenet', () => {
  let component: ResultErrorComponenet;
  let fixture: ComponentFixture<ResultErrorComponenet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResultErrorComponenet],
    }).compileComponents();

    fixture = TestBed.createComponent(ResultErrorComponenet);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
