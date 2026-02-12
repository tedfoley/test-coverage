import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { DeploymentApiService } from '../../services/deployment-api.service';
import { RolloutCalculatorService, IRolloutPlan } from '../../services/rollout-calculator.service';
import { IRolloutConfig, IDeployment } from '../../models/deployment.models';
import { NotificationService } from '../../../../core/services/notification.service';

@Component({
  selector: 'app-rollout-config',
  templateUrl: './rollout-config.component.html',
  styleUrls: ['./rollout-config.component.scss']
})
export class RolloutConfigComponent implements OnInit {
  rolloutForm!: FormGroup;
  deployment: IDeployment | null = null;
  rolloutPlan: IRolloutPlan | null = null;
  geoDistribution: { region: string; users: number; percentage: number }[] = [];
  regions = ['NA', 'EU', 'APAC', 'LATAM', 'MEA'];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private deploymentApi: DeploymentApiService,
    private rolloutCalc: RolloutCalculatorService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.rolloutForm = this.fb.group({
      strategy: ['percentage', Validators.required],
      percentage: [100, [Validators.required, Validators.min(1), Validators.max(100)]],
      canaryPercentage: [5],
      targetRegions: [['NA', 'EU', 'APAC']],
      autoPromote: [false],
      rollbackOnFailure: [true]
    });

    const deploymentId = this.route.snapshot.params['id'];
    if (deploymentId) {
      this.deploymentApi.getDeploymentById(deploymentId).subscribe(d => {
        this.deployment = d ?? null;
      });
    }

    this.rolloutForm.valueChanges.subscribe(() => this.calculatePlan());
    this.calculatePlan();
  }

  calculatePlan(): void {
    const formValue = this.rolloutForm.value;
    const config: IRolloutConfig = {
      deploymentId: this.deployment?.id ?? '',
      strategy: formValue.strategy,
      percentage: formValue.percentage,
      targetRegions: formValue.targetRegions,
      canaryPercentage: formValue.canaryPercentage,
      autoPromote: formValue.autoPromote,
      promotionCriteria: [],
      rollbackOnFailure: formValue.rollbackOnFailure
    };

    this.rolloutPlan = this.rolloutCalc.computeRolloutPlan(config, this.deployment?.rolloutPercentage ?? 0);
    this.geoDistribution = this.rolloutCalc.computeGeographicDistribution(formValue.targetRegions);
  }

  applyRollout(): void {
    if (!this.deployment || !this.rolloutForm.valid) return;
    this.deploymentApi.updateRollout(this.deployment.id, this.rolloutForm.value).subscribe(() => {
      this.notificationService.success('Rollout configuration applied');
    });
  }
}
