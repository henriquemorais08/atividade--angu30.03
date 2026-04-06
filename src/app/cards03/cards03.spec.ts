import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cards03 } from './cards03';

describe('Cards03', () => {
  let component: Cards03;
  let fixture: ComponentFixture<Cards03>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cards03],
    }).compileComponents();

    fixture = TestBed.createComponent(Cards03);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
