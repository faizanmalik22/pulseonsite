import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { TableColumn, TableComponent } from '../../shared/table/table';
import { CommonModule } from '@angular/common';
import { Card } from '../../shared/card/card';
import { FormsModule } from '@angular/forms';
import { Searchbar } from '../../shared/searchbar/searchbar';
import { Button } from '../../shared/button/button';

interface LeaveApplicationsRecord {
  totalRecords: number;
  data: any[];
}
interface ApiResponse<T> {
  data: T[];
}

@Component({
  selector: 'app-leave-applications',
  imports: [CommonModule, TableComponent, Card, FormsModule, Card, Searchbar, Button],
  templateUrl: './leave-applications.html',
  styleUrl: './leave-applications.css',
})
export class LeaveApplications implements OnInit {
  private http = inject(HttpClient);

  employee = signal<any[]>([]);
  employees = signal<any[]>([]);

  leaveData = signal<any[]>([]);
  rows = signal(5);

  leaveColumns: TableColumn[] = [
    {
      field: 'employeeDisplay',
      header: 'Employee Name',
      width: '17%',
      minWidth: '200px',
    },
    {
      field: 'leaveType',
      header: 'Leave Type',
      width: '13%',
      minWidth: '200px',
    },
    {
      field: 'subType',
      header: 'Sub Type',
      width: '11%',
      minWidth: '200px',
    },
    {
      field: 'startDate',
      header: 'Start Date',
      type: 'date',
      width: '10%',
      minWidth: '200px',
    },
    {
      field: 'endDate',
      header: 'End Date',
      type: 'date',
      width: '10%',
      minWidth: '200px',
    },
    {
      field: 'applicationDate',
      header: 'Application Date',
      type: 'date',
      width: '14%',
      minWidth: '200px',
    },
    {
      field: 'isApproved',
      header: 'Is Approved',
      type: 'image',
      imageMap: {
        true: 'img/right.svg',
        false: 'img/cross.svg',
      },
      width: '11%',
      minWidth: '200px',
    },
    {
      field: 'remarks',
      header: 'Remarks',
      sortable: false,
      width: '14%',
      minWidth: '200px',
    },
  ];

  globalFilterFields = ['employeeName', 'employeeCode', 'leaveType', 'subType'];

  ngOnInit() {
    this.http.get<LeaveApplicationsRecord>('SampleJson/EmployeeLeave.json').subscribe({
      next: (res) => {
        const transformed = (res.data ?? []).map((row) => ({
          ...row,
          employeeDisplay: `${row.employeeName} (${row.employeeCode})`,
          startDate: new Date(row.startDate),
          endDate: new Date(row.endDate),
          applicationDate: new Date(row.applicationDate),
        }));

        this.leaveData.set(transformed);
      },
      error: (err) => console.error(err),
    });
    this.http.get<ApiResponse<any>>('SampleJson/EmployeeProfile.json').subscribe({
      next: (res) => this.employees.set(res.data ?? []),
    });
  }
}
