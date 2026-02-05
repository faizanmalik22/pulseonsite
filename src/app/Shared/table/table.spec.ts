import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { TableComponent, TableColumn } from './table';

describe('TableComponent (Jasmine + Karma)', () => {
  let component: TableComponent;
  let fixture: ComponentFixture<TableComponent>;

  const mockData = signal([
    { id: 1, name: 'John', active: true },
    { id: 2, name: 'Jane', active: false },
    { id: 3, name: 'Mike', active: true },
    { id: 4, name: 'Sara', active: false },
    { id: 5, name: 'Tom', active: true },
    { id: 6, name: 'Alex', active: false },
  ]);

  const mockColumns: TableColumn[] = [
    { field: 'id', header: 'ID', sortable: true },
    { field: 'name', header: 'Name', sortable: true },
    { field: 'active', header: 'Active', type: 'boolean' },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableComponent], // standalone component
    }).compileComponents();

    fixture = TestBed.createComponent(TableComponent);
    component = fixture.componentInstance;

    component.data = mockData;
    component.columns = mockColumns;
    component.paginator = true;

    fixture.detectChanges();
  });

  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize default rows', () => {
    expect(component.currentRows()).toBe(5);
  });

  it('should update rows when dropdown value changes', () => {
    component.onRowsChange({ target: { value: '10' } });

    expect(component.currentRows()).toBe(10);
    expect(component.currentPage()).toBe(0);
  });

  it('should calculate total pages correctly', () => {
    component.currentRows.set(2);
    expect(component.getTotalPages()).toBe(3);
  });

  it('should move to next page', () => {
    component.currentRows.set(2);
    component.handleNext();

    expect(component.currentPage()).toBe(1);
  });

  it('should move to previous page', () => {
    component.currentRows.set(2);
    component.currentPage.set(1);

    component.handlePrevious();

    expect(component.currentPage()).toBe(0);
  });

  it('should not move previous if already on first page', () => {
    component.currentPage.set(0);
    component.handlePrevious();

    expect(component.currentPage()).toBe(0);
  });

  it('should go to specific page number', () => {
    component.currentRows.set(2);
    component.goToPageNumber(3);

    expect(component.currentPage()).toBe(2);
  });

  it('should return correct current page number', () => {
    component.currentPage.set(1);
    expect(component.getCurrentPageNumber()).toBe(2);
  });

  it('should allow next page when not on last page', () => {
    component.currentRows.set(2);
    component.currentPage.set(0);

    expect(component.canGoNext()).toBe(true);
  });

  it('should block next page on last page', () => {
    component.currentRows.set(2);
    component.currentPage.set(2);

    expect(component.canGoNext()).toBe(false);
  });

  // it('should call filterGlobal on PrimeNG table', () => {
  //   // mock ViewChild table
  //   component.table = {
  //     filterGlobal: jasmine.createSpy('filterGlobal'),
  //   } as any;

  //   const event = {
  //     target: { value: 'John' },
  //   } as any;

  //   component.filterGlobal(event);

  //   expect(component.table.filterGlobal)
  //     .toHaveBeenCalledWith('John', 'contains');
  // });
});
