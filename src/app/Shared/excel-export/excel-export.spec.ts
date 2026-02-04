import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExcelExportComponent, TableColumn } from './excel-export';
import { ExcelExportService } from './excel-export.service';

describe('ExcelExportComponent', () => {
  let component: ExcelExportComponent;
  let fixture: ComponentFixture<ExcelExportComponent>;
  let excelExportService: ExcelExportService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExcelExportComponent]
    })
    .compileComponents();
    
    excelExportService = TestBed.inject(ExcelExportService);
    fixture = TestBed.createComponent(ExcelExportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call exportToExcel when export is called without columns', () => {
    spyOn(excelExportService, 'exportToExcel');
    component.data = [{ name: 'John', email: 'john@example.com' }];
    component.fileName = 'test';
    
    component.export();
    
    expect(excelExportService.exportToExcel).toHaveBeenCalledWith(component.data, 'test');
  });

  it('should call exportWithCustomColumns when export is called with columns', () => {
    spyOn(excelExportService, 'exportWithCustomColumns');
    component.data = [{ name: 'John', email: 'john@example.com' }];
    component.fileName = 'test';
    const columns: TableColumn[] = [
      { field: 'name', header: 'Name' },
      { field: 'email', header: 'Email' }
    ];
    component.columns = columns;
    
    component.export();
    
    const expectedColumnMap = { 'Name': 'name', 'Email': 'email' };
    expect(excelExportService.exportWithCustomColumns).toHaveBeenCalledWith(component.data, expectedColumnMap, 'test');
  });

  it('should show alert when no data is available', () => {
    spyOn(window, 'alert');
    component.data = [];
    
    component.export();
    
    expect(window.alert).toHaveBeenCalledWith('No data available to export');
  });
});
