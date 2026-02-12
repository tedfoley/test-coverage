import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';

import { EconomyDashboardComponent } from './components/economy-dashboard/economy-dashboard.component';
import { CurrencyFlowChartComponent } from './components/currency-flow-chart/currency-flow-chart.component';
import { MarketplaceActivityComponent } from './components/marketplace-activity/marketplace-activity.component';
import { ItemPricingTableComponent } from './components/item-pricing-table/item-pricing-table.component';
import { InflationTrackerComponent } from './components/inflation-tracker/inflation-tracker.component';
import { PriceAlertConfigComponent } from './components/price-alert-config/price-alert-config.component';

const routes: Routes = [
  { path: '', component: EconomyDashboardComponent },
  { path: 'pricing', component: ItemPricingTableComponent },
  { path: 'alerts', component: PriceAlertConfigComponent },
  { path: 'inflation', component: InflationTrackerComponent }
];

@NgModule({
  declarations: [
    EconomyDashboardComponent,
    CurrencyFlowChartComponent,
    MarketplaceActivityComponent,
    ItemPricingTableComponent,
    InflationTrackerComponent,
    PriceAlertConfigComponent
  ],
  imports: [
    SharedModule,
    RouterModule.forChild(routes)
  ]
})
export class EconomyModule {}
