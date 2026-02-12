import { Injectable } from '@angular/core';
import { ILiveEvent, IRewardConfig, IEligibilityRule } from '../models/live-events.models';

export interface IValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

@Injectable({
  providedIn: 'root'
})
export class EventValidationService {

  validateEvent(event: Partial<ILiveEvent>, existingEvents: ILiveEvent[]): IValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!event.name || event.name.trim().length < 3) {
      errors.push('Event name must be at least 3 characters');
    }

    if (!event.startDate || !event.endDate) {
      errors.push('Start date and end date are required');
    } else {
      const start = new Date(event.startDate);
      const end = new Date(event.endDate);

      if (end <= start) {
        errors.push('End date must be after start date');
      }

      const durationHours = (end.getTime() - start.getTime()) / (1000 * 60 * 60);
      if (durationHours < 1) {
        errors.push('Event must be at least 1 hour long');
      }
      if (durationHours > 2160) {
        warnings.push('Event duration exceeds 90 days — consider splitting into multiple events');
      }

      if (start < new Date()) {
        warnings.push('Event start date is in the past');
      }
    }

    if (event.rewards) {
      const rewardErrors = this.validateRewards(event.rewards);
      errors.push(...rewardErrors);
    }

    if (event.eligibilityRules) {
      const ruleErrors = this.validateEligibilityRules(event.eligibilityRules);
      errors.push(...ruleErrors);
    }

    const overlapErrors = this.checkOverlappingEvents(event, existingEvents);
    errors.push(...overlapErrors);

    return {
      valid: errors.length === 0,
      errors,
      warnings
    };
  }

  validateRewards(rewards: IRewardConfig[]): string[] {
    const errors: string[] = [];

    if (rewards.length === 0) {
      errors.push('At least one reward must be configured');
      return errors;
    }

    const totalProbability = rewards.reduce((sum, r) => sum + r.probability, 0);
    if (Math.abs(totalProbability - 100) > 0.01 && rewards.some(r => r.probability > 0)) {
      errors.push(`Reward probabilities must sum to 100% (current: ${totalProbability.toFixed(1)}%)`);
    }

    rewards.forEach((reward, index) => {
      if (reward.quantity <= 0) {
        errors.push(`Reward "${reward.tier}" (index ${index}) must have positive quantity`);
      }
      if (reward.probability < 0 || reward.probability > 100) {
        errors.push(`Reward "${reward.tier}" probability must be between 0 and 100`);
      }
      if (reward.maxClaims !== undefined && reward.maxClaims < 1) {
        errors.push(`Reward "${reward.tier}" max claims must be at least 1`);
      }
    });

    const totalCost = rewards.reduce((sum, r) => sum + (r.cost || 0) * r.quantity, 0);
    if (totalCost > 10000000) {
      errors.push(`Total reward budget (${totalCost.toLocaleString()}) exceeds maximum of 10,000,000`);
    }

    return errors;
  }

  validateEligibilityRules(rules: IEligibilityRule[]): string[] {
    const errors: string[] = [];

    const fieldGroups: Record<string, IEligibilityRule[]> = {};
    rules.forEach(rule => {
      if (!fieldGroups[rule.field]) {
        fieldGroups[rule.field] = [];
      }
      fieldGroups[rule.field].push(rule);
    });

    Object.entries(fieldGroups).forEach(([field, fieldRules]) => {
      const hasEquals = fieldRules.some(r => r.operator === 'equals');
      const hasNotEquals = fieldRules.some(r => r.operator === 'not_equals');
      if (hasEquals && hasNotEquals) {
        errors.push(`Conflicting rules for field "${field}": cannot have both equals and not_equals`);
      }

      const hasGreater = fieldRules.some(r => r.operator === 'greater_than');
      const hasLess = fieldRules.some(r => r.operator === 'less_than');
      if (hasGreater && hasLess) {
        const gtRule = fieldRules.find(r => r.operator === 'greater_than')!;
        const ltRule = fieldRules.find(r => r.operator === 'less_than')!;
        if (Number(gtRule.value) >= Number(ltRule.value)) {
          errors.push(`Invalid range for "${field}": greater_than value must be less than less_than value`);
        }
      }
    });

    return errors;
  }

  checkOverlappingEvents(newEvent: Partial<ILiveEvent>, existingEvents: ILiveEvent[]): string[] {
    const errors: string[] = [];
    if (!newEvent.startDate || !newEvent.endDate || !newEvent.type || !newEvent.gameTitle) {
      return errors;
    }

    const start = new Date(newEvent.startDate);
    const end = new Date(newEvent.endDate);

    const sameTypeEvents = existingEvents.filter(e =>
      e.type === newEvent.type &&
      e.gameTitle === newEvent.gameTitle &&
      e.status !== 'cancelled' &&
      e.status !== 'completed' &&
      e.id !== (newEvent as ILiveEvent).id
    );

    sameTypeEvents.forEach(existing => {
      const existingStart = new Date(existing.startDate);
      const existingEnd = new Date(existing.endDate);

      if (start < existingEnd && end > existingStart) {
        errors.push(`Overlaps with existing ${existing.type} event "${existing.name}" (${existingStart.toLocaleDateString()} - ${existingEnd.toLocaleDateString()})`);
      }
    });

    return errors;
  }

  canTransitionStatus(currentStatus: string, newStatus: string): boolean {
    const transitions: Record<string, string[]> = {
      'draft': ['scheduled', 'cancelled'],
      'scheduled': ['active', 'cancelled'],
      'active': ['completed', 'cancelled'],
      'completed': [],
      'cancelled': ['draft']
    };
    return transitions[currentStatus]?.includes(newStatus) ?? false;
  }
}
