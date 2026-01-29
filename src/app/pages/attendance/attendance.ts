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
    { field: 'employeeName', header: 'Name' },
    { field: 'employeeCode', header: 'Code' },
    { field: 'attendanceDate', header: 'Date', type: 'date' },
    { field: 'attendanceStatus', header: 'Status' },
    { field: 'workFromHome', header: 'WFH', type: 'boolean' },
    { field: 'remark', header: 'Remark', sortable: false },
  ];

  globalFilterFields = ['employeeName', 'employeeCode', 'attendanceStatus'];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<AttendanceRecord>('SampleJson/AttendanceStatus.json').subscribe({
      next: (res) => this.attendanceData.set(res.data ?? []),
      error: (err) => console.error(err),
    });
  }
}
