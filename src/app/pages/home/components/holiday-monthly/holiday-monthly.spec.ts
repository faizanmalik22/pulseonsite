import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HolidayMonthly } from './holiday-monthly';

describe('HolidayMonthly', () => {
  let component: HolidayMonthly;
  let fixture: ComponentFixture<HolidayMonthly>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HolidayMonthly]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HolidayMonthly);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
