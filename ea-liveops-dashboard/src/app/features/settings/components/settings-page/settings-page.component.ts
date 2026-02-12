import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SettingsApiService } from '../../services/settings-api.service';
import { IStudioSettings } from '../../models/settings.models';
import { NotificationService } from '../../../../core/services/notification.service';

@Component({
  selector: 'app-settings-page',
  templateUrl: './settings-page.component.html',
  styleUrls: ['./settings-page.component.scss']
})
export class SettingsPageComponent implements OnInit {
  settingsForm!: FormGroup;
  loading = true;

  timezones = [
    'America/Los_Angeles', 'America/Chicago', 'America/New_York',
    'Europe/London', 'Europe/Berlin', 'Asia/Tokyo', 'Asia/Shanghai'
  ];

  constructor(
    private fb: FormBuilder,
    private settingsApi: SettingsApiService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.settingsForm = this.fb.group({
      studioName: ['', Validators.required],
      defaultTimezone: ['', Validators.required],
      notificationEmail: ['', [Validators.required, Validators.email]],
      slackWebhookUrl: [''],
      maxConcurrentDeployments: [3, [Validators.required, Validators.min(1), Validators.max(10)]],
      requireApprovalForProduction: [true],
      autoRollbackEnabled: [true],
      dataRetentionDays: [90, [Validators.required, Validators.min(30), Validators.max(365)]]
    });

    this.settingsApi.getSettings().subscribe(settings => {
      this.settingsForm.patchValue(settings);
      this.loading = false;
    });
  }

  onSave(): void {
    if (this.settingsForm.valid) {
      this.settingsApi.updateSettings(this.settingsForm.value).subscribe(() => {
        this.notificationService.success('Settings saved successfully');
      });
    }
  }
}
