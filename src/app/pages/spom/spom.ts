import { HttpClient } from '@angular/common/http';
import { Component, inject, signal, computed, effect, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableColumn, TableComponent } from '../../shared/table/table';
import { Card } from '../../shared/card/card';
import { Searchbar } from '../../shared/searchbar/searchbar';
import { Button } from '../../shared/button/button';

interface SpomResponse {
  nominations: any[];
}

interface ApiResponse<T> {
  data: T[];
}

@Component({
  selector: 'app-spom',
  standalone: true,
  imports: [CommonModule, FormsModule, TableComponent, Card, Searchbar, Button],
  templateUrl: './spom.html',
  styleUrls: ['./spom.css'],
})
export class Spom implements OnInit {
  private http = inject(HttpClient);

  //date
  private readonly currentYear = new Date().getFullYear();
  private readonly currentMonthIndex = new Date().getMonth();

  //form signals
  employee = signal<any>(null);
  year = signal<number | null>(null);
  month = signal<string | null>(null);
  citation = signal('');

  //dropdown data
  employees = signal<any[]>([]);

  monthOrderMap: Record<string, number> = {
    January: 1,
    February: 2,
    March: 3,
    April: 4,
    May: 5,
    June: 6,
    July: 7,
    August: 8,
    September: 9,
    October: 10,
    November: 11,
    December: 12,
  };

  private readonly allMonths = [
    { name: 'January', value: 'Jan' },
    { name: 'February', value: 'Feb' },
    { name: 'March', value: 'Mar' },
    { name: 'April', value: 'Apr' },
    { name: 'May', value: 'May' },
    { name: 'June', value: 'Jun' },
    { name: 'July', value: 'Jul' },
    { name: 'August', value: 'Aug' },
    { name: 'September', value: 'Sep' },
    { name: 'October', value: 'Oct' },
    { name: 'November', value: 'Nov' },
    { name: 'December', value: 'Dec' },
  ];

  years = signal([
    { name: String(this.currentYear), value: this.currentYear },
    { name: String(this.currentYear - 1), value: this.currentYear - 1 },
  ]);

  //month filter
  months = computed(() => {
    const rawYear = this.year();
    if (rawYear == null) return [];

    const y = Number(rawYear);

    // Previous year → all months
    if (y < this.currentYear) {
      return this.allMonths;
    }

    // Current year → past + current month only
    if (y === this.currentYear) {
      return this.allMonths.slice(0, this.currentMonthIndex + 1);
    }

    return [];
  });

  //Reset month when year changes
  private prevYear: number | null = null;

  private readonly resetMonthOnYearChange = effect(() => {
    const y = this.year();

    if (this.prevYear !== null && this.prevYear !== y) {
      this.month.set(null);
    }

    this.prevYear = y;
  });

  //Table
  spomData = signal<any[]>([]);
  rows = signal(5);

  spomColumns: TableColumn[] = [
    {
      field: 'employeeDisplay',
      header: 'Employee Name',
      sortable: true,
      width: '17%',
      minWidth: '200px',
    },
    {
      field: 'month',
      header: 'Month',
      sortable: true,
      sortField: 'monthOrder',
      width: '9%',
      minWidth: '200px',
    },
    { field: 'year', header: 'Year', sortable: true, width: '6%', minWidth: '200px' },
    {
      field: 'citation',
      header: 'Opening Citation',
      sortable: true,
      width: '50%',
      minWidth: '200px',
    },
    {
      field: 'nominatedBy',
      header: 'Nominated By',
      sortable: true,
      width: '22%',
      minWidth: '200px',
    },
  ];

  ngOnInit(): void {
    this.http.get<SpomResponse>('SampleJson/SpomNomination.json').subscribe({
      next: (res) => {
        const transformed = (res.nominations ?? []).map((n) => ({
          ...n,
          employeeDisplay: `${n.employee} (${n.employeeCode})`,
          monthOrder: this.monthOrderMap[n.month] ?? 0,
        }));
        this.spomData.set(transformed);
      },
    });

    this.http.get<ApiResponse<any>>('SampleJson/EmployeeProfile.json').subscribe({
      next: (res) => this.employees.set(res.data ?? []),
    });
  }

  //nominate button
  nominate(): void {
    if (!this.employee() || !this.year() || !this.month() || !this.citation()) {
      alert('Form incomplete');
      return;
    }

    //console.log('year signal:', this.year(), typeof this.year());

    console.log('Nomination Submitted', {
      employee: this.employee(),
      year: this.year(),
      month: this.month(),
      citation: this.citation(),
    });

    //form reset
    this.employee.set(null);
    this.year.set(null);
    this.month.set(null);
    this.citation.set('');
  }
}
