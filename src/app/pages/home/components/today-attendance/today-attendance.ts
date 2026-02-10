import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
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
  templateUrl: './today-attendance.html',
  styleUrl: './today-attendance.css',
})
export class TodayAttendance {
  private http = inject(HttpClient);

  // Signals for table data
  todayData = signal<any[]>([]);

  // Hardcoded date to match screenshot "19 Jan 2026"
  // In real app, use new Date()
  displayDate = '19 Jan 2026, Monday';

  // Table Configuration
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
        ABSENT: 'img/cross.svg',
        LEAVE: 'img/circle-l.svg',
        HOLIDAY: 'img/circle-h.svg',
        WFH: 'img/right.svg', // Assuming WFH is considered present or has specific icon
      },
    },
  ];

  ngOnInit() {
    this.http.get<AttendanceRecord>('SampleJson/AttendanceStatus.json').subscribe({
      next: (res) => {
        // Filter or just take first 5 to match the small widget view
        // The screenshot shows specific data, so we map it here
        const transformed = (res.data ?? []).slice(0, 6).map((row) => ({
          ...row,
          employeeDisplay: `${row.employeeName} (${row.employeeCode})`,
        }));
        this.todayData.set(transformed);
      },
      error: (err) => console.error(err),
    });
  }
}
