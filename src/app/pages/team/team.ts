import { Component, inject, signal } from '@angular/core';
import { TableColumn, TableComponent } from '../../shared/table/table';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Card } from '../../shared/card/card';

interface TeamRecord {
  data: any[];
}

@Component({
  selector: 'app-team',
  imports: [CommonModule, TableComponent, Card],
  templateUrl: './team.html',
  styleUrl: './team.css',
})
export class Team {
  private http = inject(HttpClient);

  teamData = signal<any[]>([]);
  rows = signal(5);

  teamColumns: TableColumn[] = [
    {
      field: 'employeeDisplay',
      header: 'Employee Name',
    },
    {
      field: 'project',
      header: 'Project',
    },
    {
      field: 'designation',
      header: 'Designation',
    },
    {
      field: 'reportingManager',
      header: 'Reporting Manager',
    },
    {
      field: 'probationStatus',
      header: 'Probation Status',
    },
    {
      field: 'probationDueDate',
      header: 'Probation Due Date',
      type: 'date',
    },
  ];

  globalFilterFields = [
    'employeeName',
    'employeeCode',
    'project',
    'designation',
    'reportingManager',
    'probationStatus',
  ];

  ngOnInit() {
    this.http.get<TeamRecord>('SampleJson/EmployeeProfile.json').subscribe({
      next: (res) => {
        const transformed = (res.data ?? []).map((row) => ({
          ...row,
          employeeDisplay: `${row.employeeName} (${row.employeeCode})`,
          probationDueDate: row.probationDueDate ? new Date(row.probationDueDate) : null,
        }));

        this.teamData.set(transformed);
      },
      error: (err) => console.error(err),
    });
  }
}
