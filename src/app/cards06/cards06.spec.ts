import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cards06 } from './cards06';

describe('Cards06', () => {
  let component: Cards06;
  let fixture: ComponentFixture<Cards06>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cards06],
    }).compileComponents();

    fixture = TestBed.createComponent(Cards06);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
