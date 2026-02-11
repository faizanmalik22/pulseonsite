import { Injectable, isSignal, Signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ExcelExportService {

  constructor() { }

  private getDataArray(data: any[]| Signal<any[]> = []): any[] {
    if (isSignal(data)) {
      return data();
    }
    return data;
  }

  /**
   * Export data to Excel file
   * @param data Array of objects to export
   * @param fileName Name of the Excel file (without extension)
   * @param sheetName Name of the worksheet
   */
  exportToExcel(data: any[], fileName: string, sheetName: string = 'Sheet1'): void {
    if (!data || data.length === 0) {
      console.warn('No data to export');
      return;
    }

    // Get headers from the first object
    const headers = Object.keys(data[0]);
    
    // Create CSV content
    let csvContent = headers.join(',') + '\n';
    
    data.forEach(row => {
      const values = headers.map(header => {
        const value = row[header];
        // Escape quotes and wrap in quotes if contains comma
        if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
          return '"' + value.replace(/"/g, '""') + '"';
        }
        return value || '';
      });
      csvContent += values.join(',') + '\n';
    });

    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `${fileName}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  /**
   * Export data with custom column mapping
   * @param data Array of objects to export
   * @param columnMap Object mapping display names to data keys
   * @param fileName Name of the file
   */
  exportWithCustomColumns(data: any[], columnMap: { [displayName: string]: string }, fileName: string): void {
    if (!data || data.length === 0) {
      console.warn('No data to export');
      return;
    }

    const headers = Object.keys(columnMap);
    const keys = Object.values(columnMap);
    
    let csvContent = headers.join(',') + '\n';
    
    data.forEach(row => {
      const values = keys.map(key => {
        const value = row[key];
        if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
          return '"' + value.replace(/"/g, '""') + '"';
        }
        return value || '';
      });
      csvContent += values.join(',') + '\n';
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `${fileName}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  /**
   * Export data with optional column mapping
   * @param data Array of objects to export
   * @param columns Column definitions (optional)
   * @param fileName Name of the exported file
   */
  export(data: any[], columns: any[], fileName: string): void {
    const dataArray = this.getDataArray(data);
    
    if (!dataArray || dataArray.length === 0) {
      alert('No data available to export');
      return;
    }

    try {
      if (columns && columns.length > 0) {
        const columnMap = columns.reduce((map, col) => {
          map[col.header] = col.field;
          return map;
        }, {} as { [displayName: string]: string });
        
        this.exportWithCustomColumns(dataArray, columnMap, fileName);
      } else {
        this.exportToExcel(dataArray, fileName);
      }
    } catch (error) {
      console.error('Error exporting to Excel:', error);
      alert('Error exporting data');
    }
  }
}
