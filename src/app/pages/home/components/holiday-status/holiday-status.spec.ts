import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HolidayStatus } from './holiday-status';

describe('HolidayStatus', () => {
  let component: HolidayStatus;
  let fixture: ComponentFixture<HolidayStatus>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HolidayStatus]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HolidayStatus);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
