import { Component, inject, signal } from '@angular/core';
import { TodayAttendance } from "./components/today-attendance/today-attendance";
import { HolidayStatus } from "./components/holiday-status/holiday-status";
import { HolidayWeekly } from "./components/holiday-weekly/holiday-weekly";
import { HolidayMonthly } from "./components/holiday-monthly/holiday-monthly";
import { HttpClient } from '@angular/common/http';
import { Card } from "../../shared/card/card";


 interface ApiResponse<T> {
  data: T[];
}

@Component({
  selector: 'app-home',
  imports: [TodayAttendance, HolidayStatus, HolidayWeekly, HolidayMonthly, Card],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
 private http = inject(HttpClient);
}
