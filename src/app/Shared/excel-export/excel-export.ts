import { Component, Input, Signal, isSignal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExcelExportService } from './excel-export.service';

export interface TableColumn {
  field: string;
  header: string;
  sortable?: boolean;
  type?: 'text' | 'date' | 'boolean' | 'image';
  imageMap?: Record<string, string>;
  dateFormat?: string;
  showDay?: boolean;
}

@Component({
  selector: 'app-excel-export',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './excel-export.html',
  styleUrl: './excel-export.css'
})
export class ExcelExportComponent {
  @Input() data: any[] | Signal<any[]> = [];
  @Input() fileName: string = 'export';
  @Input() columns?: TableColumn[];
  @Input() buttonText: string = 'Export to Excel';
  @Input() buttonClass: string = 'export-button';

  constructor(private excelExportService: ExcelExportService) { }

  private getDataArray(): any[] {
    if (isSignal(this.data)) {
      return this.data();
    }
    return this.data;
  }

  export(): void {
    const dataArray = this.getDataArray();
    
    if (!dataArray || dataArray.length === 0) {
      alert('No data available to export');
      return;
    }

    try {
      if (this.columns && this.columns.length > 0) {
        const columnMap = this.columns.reduce((map, col) => {
          map[col.header] = col.field;
          return map;
        }, {} as { [displayName: string]: string });
        
        this.excelExportService.exportWithCustomColumns(dataArray, columnMap, this.fileName);
      } else {
        this.excelExportService.exportToExcel(dataArray, this.fileName);
      }
    } catch (error) {
      console.error('Error exporting to Excel:', error);
      alert('Error exporting data');
    }
  }
}
