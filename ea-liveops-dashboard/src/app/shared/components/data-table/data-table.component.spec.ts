import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { DataTableComponent, ITableColumn } from './data-table.component';
import { StatusBadgeComponent } from '../status-badge/status-badge.component';
import { LoadingSpinnerComponent } from '../loading-spinner/loading-spinner.component';
import { PaginationComponent } from '../pagination/pagination.component';

describe('DataTableComponent', () => {
  let component: DataTableComponent;
  let fixture: ComponentFixture<DataTableComponent>;

  const mockColumns: ITableColumn[] = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'status', label: 'Status', type: 'badge' },
    { key: 'count', label: 'Count', type: 'number', sortable: true }
  ];

  const mockData = [
    { name: 'Alpha', status: 'active', count: 10 },
    { name: 'Beta', status: 'inactive', count: 25 },
    { name: 'Gamma', status: 'active', count: 5 },
    { name: 'Delta', status: 'pending', count: 15 },
    { name: 'Epsilon', status: 'active', count: 30 }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoopAnimationsModule, MatCheckboxModule, MatIconModule, MatTooltipModule],
      declarations: [DataTableComponent, StatusBadgeComponent, LoadingSpinnerComponent, PaginationComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(DataTableComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display data when provided', () => {
    component.columns = mockColumns;
    component.data = mockData;
    component.ngOnInit();
    expect(component.displayedData.length).toBe(5);
  });

  it('should paginate data correctly', () => {
    component.columns = mockColumns;
    component.data = mockData;
    component.pageSize = 2;
    component.ngOnInit();
    expect(component.displayedData.length).toBe(2);
    expect(component.totalPages).toBe(3);
  });

  it('should sort data when column is clicked', () => {
    component.columns = mockColumns;
    component.data = mockData;
    component.ngOnInit();

    component.onSort(mockColumns[0]);
    expect(component.sortColumn).toBe('name');
    expect(component.sortDirection).toBe('asc');
  });

  it('should toggle sort direction', () => {
    component.columns = mockColumns;
    component.data = mockData;
    component.ngOnInit();

    component.onSort(mockColumns[0]);
    expect(component.sortDirection).toBe('asc');

    component.onSort(mockColumns[0]);
    expect(component.sortDirection).toBe('desc');
  });

  it('should not sort non-sortable columns', () => {
    component.columns = mockColumns;
    component.data = mockData;
    component.ngOnInit();

    component.onSort(mockColumns[1]); // status column, not sortable
    expect(component.sortColumn).toBeNull();
  });

  it('should emit rowClick event', () => {
    spyOn(component.rowClick, 'emit');
    component.onRowClick(mockData[0]);
    expect(component.rowClick.emit).toHaveBeenCalledWith(mockData[0]);
  });

  it('should get cell value correctly', () => {
    const value = component.getCellValue({ name: 'Test', count: 42 }, mockColumns[0]);
    expect(value).toBe('Test');
  });

  it('should handle empty data', () => {
    component.columns = mockColumns;
    component.data = [];
    component.ngOnInit();
    expect(component.displayedData.length).toBe(0);
  });
});
