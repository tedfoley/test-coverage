import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EconomyApiService } from '../../services/economy-api.service';
import { IPriceAlert } from '../../models/economy.models';
import { NotificationService } from '../../../../core/services/notification.service';

@Component({
  selector: 'app-price-alert-config',
  templateUrl: './price-alert-config.component.html',
  styleUrls: ['./price-alert-config.component.scss']
})
export class PriceAlertConfigComponent implements OnInit {
  alerts: IPriceAlert[] = [];
  alertForm!: FormGroup;
  loading = true;
  showForm = false;

  constructor(
    private fb: FormBuilder,
    private economyApi: EconomyApiService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.alertForm = this.fb.group({
      itemName: ['', Validators.required],
      condition: ['above', Validators.required],
      threshold: [0, [Validators.required, Validators.min(0)]],
      gameTitle: ['EA SPORTS FC 26', Validators.required]
    });

    this.economyApi.getPriceAlerts().subscribe(alerts => {
      this.alerts = alerts;
      this.loading = false;
    });
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  createAlert(): void {
    if (this.alertForm.valid) {
      this.economyApi.createPriceAlert(this.alertForm.value).subscribe(alert => {
        this.alerts = [...this.alerts, alert];
        this.notificationService.success('Price alert created');
        this.showForm = false;
        this.alertForm.reset({ condition: 'above', gameTitle: 'EA SPORTS FC 26' });
      });
    }
  }
}
