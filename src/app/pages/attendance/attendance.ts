import { Component, inject, OnInit, signal } from '@angular/core';
import { TableColumn, TableComponent } from '../../shared/table/table';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Card } from '../../shared/card/card';
import { DatePickerModule } from 'primeng/datepicker';
import { FormsModule } from '@angular/forms';
import { Searchbar } from '../../shared/searchbar/searchbar';
import { AttendanceLegend } from '../../shared/attendance-legend/attendance-legend';

interface AttendanceRecord {
  totalRecords: number;
  data: any[];
}
interface ApiResponse<T> {
  data: T[];
}

@Component({
  selector: 'app-attendance',
  imports: [
    CommonModule,
    TableComponent,
    Card,
    FormsModule,
    Card,
    Searchbar,
    DatePickerModule,
    AttendanceLegend,
  ],
  templateUrl: './attendance.html',
  styleUrl: './attendance.css',
})
export class Attendance implements OnInit {
  date1: Date | undefined;
  date2: Date | undefined;
  private http = inject(HttpClient);

  employee = signal<any[]>([]);
  employees = signal<any[]>([]);

  attendanceData = signal<any[]>([]);
  rows = signal(5);

  attendanceColumns: TableColumn[] = [
    {
      field: 'employeeDisplay',
      header: 'Employee Name',
      width: '30%',
      minWidth: '200px',
    },
    {
      field: 'attendanceDisplayDate',
      header: 'Attendance Date & Day',
      type: 'date',
      dateFormat: 'dd-MM-yyyy',
      showDay: true,
      width: '20%',
      minWidth: '200px',
    },
    {
      field: 'attendanceStatus',
      header: 'Attendance',
      type: 'image',
      imageMap: {
        PRESENT: 'img/right.svg',
        ABSENT: 'img/cross.svg',
        LEAVE: 'img/circle-l.svg',
        HOLIDAY: 'img/circle-h.svg',
        WFH: 'img/right.svg',
      },
      width: '12%',
      minWidth: '200px',
    },
    {
      field: 'workFromHome',
      header: 'Work From Home',
      type: 'image',
      imageMap: {
        true: 'img/circle-h.svg',
        false: 'img/cross.svg',
      },
      width: '20%',
      minWidth: '200px',
    },
    { field: 'remark', header: 'Remark', sortable: false, width: '25%', minWidth: '200px' },
  ];

  globalFilterFields = ['employeeName', 'employeeCode', 'attendanceStatus'];

  ngOnInit() {
    this.http.get<AttendanceRecord>('SampleJson/AttendanceStatus.json').subscribe({
      next: (res) => {
        const transformed = (res.data ?? []).map((row) => ({
          ...row,
          employeeDisplay: `${row.employeeName} (${row.employeeCode})`,
          attendanceDisplayDate: new Date(row.attendanceDate),
        }));
        this.attendanceData.set(transformed);
      },
      error: (err) => console.error(err),
    });
    this.http.get<ApiResponse<any>>('SampleJson/EmployeeProfile.json').subscribe({
      next: (res) => this.employees.set(res.data ?? []),
    });
  }
}
