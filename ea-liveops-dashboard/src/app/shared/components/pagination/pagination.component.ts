import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-pagination',
  template: `
    <div class="pagination">
      <button mat-icon-button [disabled]="currentPage <= 1" (click)="goToPage(1)">
        <mat-icon>first_page</mat-icon>
      </button>
      <button mat-icon-button [disabled]="currentPage <= 1" (click)="goToPage(currentPage - 1)">
        <mat-icon>chevron_left</mat-icon>
      </button>
      <span class="page-info">Page {{ currentPage }} of {{ totalPages }}</span>
      <button mat-icon-button [disabled]="currentPage >= totalPages" (click)="goToPage(currentPage + 1)">
        <mat-icon>chevron_right</mat-icon>
      </button>
      <button mat-icon-button [disabled]="currentPage >= totalPages" (click)="goToPage(totalPages)">
        <mat-icon>last_page</mat-icon>
      </button>
    </div>
  `,
  styles: [`
    .pagination {
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .page-info {
      font-size: 13px;
      color: #666;
      padding: 0 8px;
    }
  `]
})
export class PaginationComponent {
  @Input() currentPage = 1;
  @Input() totalPages = 1;
  @Output() pageChange = new EventEmitter<number>();

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.pageChange.emit(page);
    }
  }
}
