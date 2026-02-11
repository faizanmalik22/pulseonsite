import { Component, inject, OnInit, signal } from '@angular/core';
import { TableColumn, TableComponent } from '../../shared/table/table';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Card } from '../../shared/card/card';
import { Searchbar } from '../../shared/searchbar/searchbar';
import { FormsModule } from '@angular/forms';
import { Button } from '../../shared/button/button';
import { ExcelExportService } from '../../shared/excel-export/excel-export.service';

interface ApiResponse<T> {
  data: T[];
}

interface TeamRecord {
  data: any[];
}

@Component({
  selector: 'app-team',
  imports: [CommonModule, TableComponent, Card, FormsModule, Card, Searchbar, Button],
  templateUrl: './team.html',
  styleUrl: './team.css',
})
export class Team implements OnInit {
  private http = inject(HttpClient);
  //*******************************
  employee = signal<any[]>([]);
  designation = signal<any[]>([]);

  // dummy dropdown data
  employees = signal<any[]>([]);

  designations = signal<{ name: string; value: string }[]>([{ name: '', value: '' }]);
  //*******************************
  originalTeamData = signal<any[]>([]);

  teamData = signal<any[]>([]);
  rows = signal(5);

  teamColumns: TableColumn[] = [
    {
      field: 'employeeDisplay',
      header: 'Employee Name',
      width: '17%',
      minWidth: '220px',
    },
    {
      field: 'project',
      header: 'Project',
      width: '18%',
      minWidth: '180px',
    },
    {
      field: 'designation',
      header: 'Designation',
      width: '17%',
      minWidth: '180px',
    },
    {
      field: 'reportingManager',
      header: 'Reporting Manager',
      width: '16%',
      minWidth: '200px',
    },
    {
      field: 'probationStatus',
      header: 'Probation Status',
      width: '15%',
      minWidth: '180px',
    },
    {
      field: 'probationDueDate',
      header: 'Probation Due Date',
      type: 'date',
      width: '17%',
      minWidth: '200px',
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

  constructor(private excelExportService: ExcelExportService) { }

  ngOnInit() {
    this.http.get<TeamRecord>('SampleJson/EmployeeProfile.json').subscribe({
      next: (res) => {
        const transformed = (res.data ?? []).map((row) => ({
          ...row,
          employeeDisplay: `${row.employeeName} (${row.employeeCode})`,
          probationDueDate: row.probationDueDate ? new Date(row.probationDueDate) : null,
        }));

        this.originalTeamData.set(transformed);
        this.teamData.set(transformed);

        //////////************ */
        const uniqueDesignations = Array.from(
          new Set((res.data ?? []).map((emp) => emp.designation)),
        ).map((designation) => ({
          name: designation,
          value: designation,
        }));

        this.designations.set([...uniqueDesignations]);

        //********************* */
      },
      error: (err) => console.error(err),
    });
    this.http.get<ApiResponse<any>>('SampleJson/EmployeeProfile.json').subscribe({
      next: (res) => this.employees.set(res.data ?? []),
    });
  }

  onSearch() {
    let filteredData = this.originalTeamData();

    const selectedEmployees = this.employee();
    const selectedDesignations = this.designation();

    // filter by employee
    if (selectedEmployees.length > 0) {
      filteredData = filteredData.filter((row) => selectedEmployees.includes(row.employeeCode));
    }

    // filter by designation
    if (selectedDesignations.length > 0) {
      filteredData = filteredData.filter((row) => selectedDesignations.includes(row.designation));
    }

    this.teamData.set(filteredData);
  }

  onReset() {
    // clear selected dropdown values
    this.employee.set([]);
    this.designation.set([]);

    // restore original table data
    this.teamData.set(this.originalTeamData());
  }
  
  exportToExcel() {    // Implement export functionality here
    console.log('Exporting data:', this.teamData());
    this.excelExportService.export(this.teamData(), this.teamColumns, 'TeamData');
  }
}
