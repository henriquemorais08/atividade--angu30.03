import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cards04 } from './cards04';

describe('Cards04', () => {
  let component: Cards04;
  let fixture: ComponentFixture<Cards04>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cards04],
    }).compileComponents();

    fixture = TestBed.createComponent(Cards04);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
