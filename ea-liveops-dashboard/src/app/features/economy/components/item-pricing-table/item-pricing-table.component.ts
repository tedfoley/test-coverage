import { Component, OnInit } from '@angular/core';
import { EconomyApiService } from '../../services/economy-api.service';
import { PriceCalculationService } from '../../services/price-calculation.service';
import { IPriceHistory } from '../../models/economy.models';

@Component({
  selector: 'app-item-pricing-table',
  templateUrl: './item-pricing-table.component.html',
  styleUrls: ['./item-pricing-table.component.scss']
})
export class ItemPricingTableComponent implements OnInit {
  priceHistories: IPriceHistory[] = [];
  loading = true;
  selectedGame = 'EA SPORTS FC 26';
  healthAssessments: Map<string, any> = new Map();

  constructor(
    private economyApi: EconomyApiService,
    private priceCalc: PriceCalculationService
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  private loadData(): void {
    this.loading = true;
    this.economyApi.getPriceHistory(this.selectedGame).subscribe(histories => {
      this.priceHistories = histories;
      histories.forEach(h => {
        this.healthAssessments.set(h.itemId, this.priceCalc.assessItemHealth(h));
      });
      this.loading = false;
    });
  }

  getHealthAssessment(itemId: string) {
    return this.healthAssessments.get(itemId);
  }
}
