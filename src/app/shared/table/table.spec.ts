import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableComponent } from './table';
import { signal } from '@angular/core';

describe('Table', () => {
  let component: TableComponent;
  let fixture: ComponentFixture<TableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TableComponent);
    component = fixture.componentInstance;

    // Provide mock data signal
    component.data = signal([
      { name: 'Test Row', age: 30 }, // example row
    ]);

    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
