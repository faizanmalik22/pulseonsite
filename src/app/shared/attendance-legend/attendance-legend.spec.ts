import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AttendanceLegend } from './attendance-legend';

describe('AttendanceLegend', () => {
  let component: AttendanceLegend;
  let fixture: ComponentFixture<AttendanceLegend>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AttendanceLegend]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AttendanceLegend);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
