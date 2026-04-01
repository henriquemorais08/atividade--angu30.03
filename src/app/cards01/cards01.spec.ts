import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cards01 } from './cards01';

describe('Cards01', () => {
  let component: Cards01;
  let fixture: ComponentFixture<Cards01>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cards01],
    }).compileComponents();

    fixture = TestBed.createComponent(Cards01);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
