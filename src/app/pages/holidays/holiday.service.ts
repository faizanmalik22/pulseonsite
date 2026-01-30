import { Injectable } from '@angular/core';
import { Holiday } from './holiday.interface';
import { HOLIDAY_LIST_2026 } from './holiday.data';

@Injectable({
  providedIn: 'root'
})
export class HolidayService {

  constructor() { }

  getHolidays(): Holiday[] {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return HOLIDAY_LIST_2026
      // 1. Filter Past Dates (Using the raw '2026-03-04' format)
      .filter(holiday => new Date(holiday.date) >= today)
      
      // 2. Sort by Date
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

      // 3. TRANSFORM FOR DISPLAY
      // Now that we are done filtering/sorting, we format the data for the UI
      .map(item => {
        return {
          ...item,
          // Calculate WeekDay
          weekDay: new Date(item.date).toLocaleDateString('en-US', { weekday: 'long' }),
          
          // Format Date Manually: "2026-03-04" -> "04-03-2026"
          date: item.date.split('-').reverse().join('-') 
        } as Holiday;
      });
  }
}