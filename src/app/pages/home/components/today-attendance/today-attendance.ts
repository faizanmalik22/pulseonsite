import { Component, inject, signal } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { TableColumn, TableComponent } from '../../../../shared/table/table';
import { AttendanceLegend } from '../../../../shared/attendance-legend/attendance-legend';

interface AttendanceRecord {
  data: any[];
}

@Component({
  selector: 'app-today-attendance',
  standalone: true,
  imports: [CommonModule, TableComponent, AttendanceLegend],
  providers: [DatePipe],
  templateUrl: './today-attendance.html',
  styleUrl: './today-attendance.css',
})
export class TodayAttendance {
  private http = inject(HttpClient);
  private datePipe = inject(DatePipe);

  todayData = signal<any[]>([]);

  // Dynamic Today's Date formatted like "10 Feb 2026, Tuesday"
  displayDate = this.datePipe.transform(new Date(), 'dd MMM yyyy, EEEE');

  columns: TableColumn[] = [
    {
      field: 'employeeDisplay',
      header: 'Employee Name',
      sortable: true,
    },
    {
      field: 'attendanceStatus',
      header: 'Attendance',
      type: 'image',
      sortable: true,
      imageMap: {
        PRESENT: 'img/right.svg',
        ABSENT: 'img/cross1.svg',
        LEAVE: 'img/circle-l.svg',
        HOLIDAY: 'img/holiday-icon.png',
        WFH: 'img/right.svg',
      },
    },
  ];

  ngOnInit() {
    this.http.get<AttendanceRecord>('/SampleJson/AttendanceStatus.json').subscribe({
      next: (res) => {
        // In a real app, you would filter by date here: .filter(x => x.date === today)
        const transformed = (res.data ?? []).map((row) => ({
          ...row,
          employeeDisplay: `${row.employeeName} (${row.employeeCode})`,
        }));
        this.todayData.set(transformed);
      },
      error: (err) => console.error(err),
    });
  }
}
