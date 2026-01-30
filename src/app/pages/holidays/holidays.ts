import { Component, signal, OnInit, inject } from '@angular/core'; // <--- Added OnInit here
import { CommonModule } from '@angular/common';

// Imports
import { Card } from '../../shared/card/Card';
// <--- Added TableColumn to this import line
import { TableComponent, TableColumn } from '../../shared/table/table'; 

import { Holiday } from './holiday.interface';
import { HolidayService } from './holiday.service';

@Component({
  selector: 'app-holidays',
  standalone: true,
  imports: [CommonModule, Card, TableComponent],
  templateUrl: './holidays.html',
  styleUrl: './holidays.css',
})
export class Holidays implements OnInit { // <--- Now this will work
  private holidayService = inject(HolidayService);

  currentYear = 2026;

  // Configuration for the table
 tableCols: TableColumn[] = [
    { field: 'type', header: 'Holiday Type', sortable: false },
    { field: 'name', header: 'Holiday Name', sortable: true },
    { field: 'weekDay', header: 'Week Day', sortable: false },
    
    // CHANGE TYPE TO 'text' (or remove type property entirely, as 'text' is default)
    { field: 'date', header: 'Date', type: 'text', sortable: false } 
  ];

  holidayData = signal<Holiday[]>([]);
  rows = signal(10);

  ngOnInit() {
    this.loadHolidays();
  }

  loadHolidays() {
    const data = this.holidayService.getHolidays();
    this.holidayData.set(data);
  }
}