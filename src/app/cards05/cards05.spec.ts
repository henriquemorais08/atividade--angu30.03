import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cards05 } from './cards05';

describe('Cards05', () => {
  let component: Cards05;
  let fixture: ComponentFixture<Cards05>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cards05],
    }).compileComponents();

    fixture = TestBed.createComponent(Cards05);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
