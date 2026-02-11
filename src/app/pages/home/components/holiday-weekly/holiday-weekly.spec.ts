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

  it('should return holidays for the current calendar week (Monday to Sunday)', () => {


  jasmine.clock().install();

  // Fake date set 
  jasmine.clock().mockDate(new Date('2026-01-07')); // Wednesday

  // Test data (holidays list)
  const holidays = [
    { date: '2026-01-05', name: 'Monday Holiday' },   // Monday
    { date: '2026-01-11', name: 'Sunday Holiday' },   // Sunday
    { date: '2026-01-12', name: 'Next Week Holiday' } // Next week
  ] as any; 


  const result = component.getThisWeekHolidays(holidays);


  expect(result.length).toBe(2);


  jasmine.clock().uninstall();
});

});
