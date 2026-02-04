import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HolidayWeekly } from './holiday-weekly';

describe('HolidayWeekly', () => {
  let component: HolidayWeekly;
  let fixture: ComponentFixture<HolidayWeekly>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HolidayWeekly]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HolidayWeekly);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
