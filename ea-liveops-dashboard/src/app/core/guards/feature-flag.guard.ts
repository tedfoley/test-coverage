import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';
import { FeatureFlagService } from '../services/feature-flag.service';
import { NotificationService } from '../services/notification.service';

@Injectable({
  providedIn: 'root'
})
export class FeatureFlagGuard implements CanActivate {
  constructor(
    private featureFlagService: FeatureFlagService,
    private router: Router,
    private notificationService: NotificationService
  ) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const featureFlag = route.data['featureFlag'] as string;
    if (!featureFlag) {
      return true;
    }

    if (this.featureFlagService.isModuleEnabled(featureFlag)) {
      return true;
    }

    this.notificationService.warning('This feature is currently disabled for your studio.');
    this.router.navigate(['/dashboard']);
    return false;
  }
}
