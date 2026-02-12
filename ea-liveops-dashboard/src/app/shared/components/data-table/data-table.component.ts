import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { sortBy, paginate } from '../../utils/array-utils';

export interface ITableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  width?: string;
  type?: 'text' | 'number' | 'date' | 'badge' | 'action';
  formatter?: (value: any, row: any) => string;
}

export interface ITableAction {
  label: string;
  icon?: string;
  handler: (row: any) => void;
  visible?: (row: any) => boolean;
}

@Component({
  selector: 'app-data-table',
  templateUrl: './data-table.component.html',
  styleUrls: ['./data-table.component.scss']
})
export class DataTableComponent implements OnInit, OnChanges {
  @Input() columns: ITableColumn[] = [];
  @Input() data: any[] = [];
  @Input() actions: ITableAction[] = [];
  @Input() pageSize = 10;
  @Input() loading = false;
  @Input() selectable = false;
  @Input() emptyMessage = 'No data available';
  @Input() stickyHeader = true;

  @Output() rowClick = new EventEmitter<any>();
  @Output() selectionChange = new EventEmitter<any[]>();
  @Output() sortChange = new EventEmitter<{ column: string; direction: 'asc' | 'desc' }>();

  displayedData: any[] = [];
  currentPage = 1;
  totalPages = 1;
  totalItems = 0;
  sortColumn: string | null = null;
  sortDirection: 'asc' | 'desc' = 'asc';
  selectedRows = new Set<number>();

  ngOnInit(): void {
    this.updateDisplayData();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data'] || changes['pageSize']) {
      this.currentPage = 1;
      this.selectedRows.clear();
      this.updateDisplayData();
    }
  }

  onSort(column: ITableColumn): void {
    if (!column.sortable) return;

    if (this.sortColumn === column.key) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = column.key;
      this.sortDirection = 'asc';
    }

    this.sortChange.emit({ column: this.sortColumn, direction: this.sortDirection });
    this.updateDisplayData();
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.updateDisplayData();
  }

  onRowClick(row: any): void {
    this.rowClick.emit(row);
  }

  toggleRowSelection(index: number): void {
    if (this.selectedRows.has(index)) {
      this.selectedRows.delete(index);
    } else {
      this.selectedRows.add(index);
    }
    this.selectionChange.emit(this.getSelectedItems());
  }

  toggleAllSelection(): void {
    if (this.selectedRows.size === this.displayedData.length) {
      this.selectedRows.clear();
    } else {
      this.displayedData.forEach((_, i) => this.selectedRows.add(i));
    }
    this.selectionChange.emit(this.getSelectedItems());
  }

  isAllSelected(): boolean {
    return this.displayedData.length > 0 && this.selectedRows.size === this.displayedData.length;
  }

  getCellValue(row: any, column: ITableColumn): string {
    const value = row[column.key];
    if (column.formatter) {
      return column.formatter(value, row);
    }
    if (column.type === 'date' && value) {
      return new Date(value).toLocaleDateString();
    }
    return value != null ? String(value) : '';
  }

  private getSelectedItems(): any[] {
    return Array.from(this.selectedRows).map(i => this.displayedData[i]);
  }

  private updateDisplayData(): void {
    let processed = [...this.data];

    if (this.sortColumn) {
      processed = sortBy(processed, this.sortColumn as any, this.sortDirection);
    }

    const result = paginate(processed, this.currentPage, this.pageSize);
    this.displayedData = result.data;
    this.totalPages = result.totalPages;
    this.totalItems = result.total;
  }
}
