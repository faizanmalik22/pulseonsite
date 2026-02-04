import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodayAttendance } from './today-attendance';

describe('TodayAttendance', () => {
  let component: TodayAttendance;
  let fixture: ComponentFixture<TodayAttendance>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodayAttendance]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodayAttendance);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
