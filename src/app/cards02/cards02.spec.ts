import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cards02 } from './cards02';

describe('Cards02', () => {
  let component: Cards02;
  let fixture: ComponentFixture<Cards02>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cards02],
    }).compileComponents();

    fixture = TestBed.createComponent(Cards02);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
