import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WeeklyHoliday } from './weekly-holiday';

describe('WeeklyHoliday', () => {
  let component: WeeklyHoliday;
  let fixture: ComponentFixture<WeeklyHoliday>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WeeklyHoliday]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WeeklyHoliday);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
