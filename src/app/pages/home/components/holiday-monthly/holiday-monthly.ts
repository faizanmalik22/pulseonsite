import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

// Import your existing reusable components
import { TableComponent, TableColumn } from '../../../../shared/table/table'; // Update path
import { Card } from '../../../../shared/card/card'; // Update path

// Import the JSON data
import holidayData from '../../../../../../public/SampleJson/HolidayList.json';

@Component({
  selector: 'app-holiday-monthly',
  standalone: true,
  imports: [CommonModule, TableComponent, Card],
  templateUrl: './holiday-monthly.html',
  styleUrl: './holiday-monthly.css',
})
export class HolidayMonthly implements OnInit {

  // 1. Data Signal for the Table Component
  holidaySignal = signal<any[]>([]);

  // 2. Column Configuration for the Table Component
  tableColumns: TableColumn[] = [
    { field: 'displayDate', header: 'Date' },
    { field: 'name', header: 'Holiday' }
  ];

  ngOnInit() {
    this.extractHolidays();
  }

  extractHolidays() {
    const today = new Date();
    const currentMonth = today.getMonth(); // 0 = Jan, 1 = Feb
    const currentYear = today.getFullYear();

    // Filter Logic
    const filtered = holidayData.holidays.filter((item: any) => {
      const [yearStr, monthStr, dayStr] = item.date.split('-');
      const itemYear = parseInt(yearStr, 10);
      const itemMonth = parseInt(monthStr, 10) - 1; // Adjust index 01 -> 0

      return itemYear === currentYear && itemMonth === currentMonth;
    });

    // Format Data & Update Signal
    const formattedData = filtered.map((item: any) => {
      const [year, month, day] = item.date.split('-');
      return {
        // Create 'displayDate' to match the column field defined above
        displayDate: `${day}-${month}-${year}`, 
        name: item.name
      };
    });

    // Update the signal so the table reacts
    this.holidaySignal.set(formattedData);
  }
}