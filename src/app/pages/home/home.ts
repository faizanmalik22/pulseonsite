import { Component } from '@angular/core';
import { TodayAttendance } from "./components/today-attendance/today-attendance";
import { HolidayStatus } from "./components/holiday-status/holiday-status";
import { HolidayWeekly } from "./components/holiday-weekly/holiday-weekly";
import { HolidayMonthly } from "./components/holiday-monthly/holiday-monthly";

@Component({
  selector: 'app-home',
  imports: [TodayAttendance, HolidayStatus, HolidayWeekly, HolidayMonthly],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
