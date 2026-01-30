import { Component, OnInit, signal } from '@angular/core';
import { TableColumn, TableComponent } from '../../shared/table/table';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

interface AttendanceRecord {
  totalRecords: number;
  data: any[];
}

@Component({
  selector: 'app-attendance',
  imports: [CommonModule, TableComponent],
  templateUrl: './attendance.html',
  styleUrl: './attendance.css',
})
export class Attendance implements OnInit {
  attendanceData = signal<any[]>([]);
  rows = signal(5);

  attendanceColumns: TableColumn[] = [
    {
      field: 'employeeDisplay',
      header: 'Employee',
    },
    {
      field: 'attendanceDisplayDate',
      header: 'Attendance Date',
    },
    {
      field: 'attendanceStatus',
      header: 'Status',
      type: 'image',
      imageMap: {
        PRESENT: 'img/right.svg',
        ABSENT: 'img/cross.svg',
        LEAVE: 'img/circle-l.svg',
        WFH: 'img/circle-h.svg',
      },
    },
    {
      field: 'workFromHome',
      header: 'WFH',
      type: 'image',
      imageMap: {
        true: 'img/circle-h.svg',
        false: 'img/cross.svg',
      },
    },
    { field: 'remark', header: 'Remark', sortable: false },
  ];

  globalFilterFields = ['employeeName', 'employeeCode', 'attendanceStatus'];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<AttendanceRecord>('SampleJson/AttendanceStatus.json').subscribe({
      // next: (res) => this.attendanceData.set(res.data ?? []),
      next: (res) => {
        const transformed = (res.data ?? []).map((row) => {
          const date = new Date(row.attendanceDate);
          const formattedDate = date.toISOString().split('T')[0];
          const day = date.toLocaleDateString('en-US', {
            weekday: 'long',
          });
          return {
            ...row,
            // combined fields for name + code and date + day
            employeeDisplay: `${row.employeeName} (${row.employeeCode})`,
            attendanceDisplayDate: `${formattedDate} - ${day}`,
          };
        });
        this.attendanceData.set(transformed);
      },
      error: (err) => console.error(err),
    });
  }
}
