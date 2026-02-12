import { Component, Input, OnInit } from '@angular/core';
import { EconomyApiService } from '../../services/economy-api.service';
import { IMarketTransaction } from '../../models/economy.models';
import { ITableColumn } from '../../../../shared/components/data-table/data-table.component';

@Component({
  selector: 'app-marketplace-activity',
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title>Recent Marketplace Activity</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <app-data-table [columns]="columns" [data]="transactions" [loading]="loading" [pageSize]="10" emptyMessage="No recent transactions"></app-data-table>
      </mat-card-content>
    </mat-card>
  `
})
export class MarketplaceActivityComponent implements OnInit {
  @Input() gameTitle = '';
  transactions: IMarketTransaction[] = [];
  loading = true;

  columns: ITableColumn[] = [
    { key: 'itemName', label: 'Item', sortable: true },
    { key: 'category', label: 'Category', sortable: true },
    { key: 'price', label: 'Price', sortable: true, type: 'number' },
    { key: 'quantity', label: 'Qty', sortable: true, type: 'number' },
    { key: 'timestamp', label: 'Time', sortable: true, type: 'date' }
  ];

  constructor(private economyApi: EconomyApiService) {}

  ngOnInit(): void {
    this.economyApi.getMarketTransactions({ gameTitle: this.gameTitle, limit: 50 }).subscribe(data => {
      this.transactions = data;
      this.loading = false;
    });
  }
}
