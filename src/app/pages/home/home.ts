import { Component, inject, signal } from '@angular/core';
import { TodayAttendance } from "./components/today-attendance/today-attendance";
import { HolidayStatus } from "./components/holiday-status/holiday-status";
import { HolidayWeekly } from "./components/holiday-weekly/holiday-weekly";
import { HolidayMonthly } from "./components/holiday-monthly/holiday-monthly";
import { HttpClient } from '@angular/common/http';
import { Searchbar } from '../../shared/searchbar/searchbar';

 interface ApiResponse<T> {
  data: T[];
}

@Component({
  selector: 'app-home',
  imports: [TodayAttendance, HolidayStatus, HolidayWeekly, HolidayMonthly, Searchbar],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
 private http = inject(HttpClient);

//**************  searchbar usage js shownn below *****************
//   employee = signal<any>(null);
//    employees = signal<any[]>([]);

//   ngOnInit() {
//     this.http
//       .get<ApiResponse<any>>('SampleJson/EmployeeProfile.json')
//       .subscribe({
//         next: (res) => this.employees.set(res.data ?? []),
//         error: (err) => console.error(err),
//       });
//   }
//**************  searchbar ends *****************
//after review remove from files annd also from imports

}
