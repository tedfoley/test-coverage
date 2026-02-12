import { TestBed } from '@angular/core/testing';
import { EventValidationService, IValidationResult } from './event-validation.service';
import { ILiveEvent, IRewardConfig, IEligibilityRule } from '../models/live-events.models';

describe('EventValidationService', () => {
  let service: EventValidationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EventValidationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  function futureDate(hoursFromNow: number): Date {
    return new Date(Date.now() + hoursFromNow * 60 * 60 * 1000);
  }

  function makeEvent(overrides: Partial<ILiveEvent> = {}): Partial<ILiveEvent> {
    return {
      name: 'Winter Festival',
      type: 'seasonal',
      gameTitle: 'Apex Legends',
      startDate: futureDate(24),
      endDate: futureDate(48),
      rewards: [
        { id: 'r1', tier: 'gold', quantity: 1, probability: 100 }
      ],
      ...overrides
    };
  }

  describe('validateEvent', () => {
    it('should pass for a valid event', () => {
      const result = service.validateEvent(makeEvent(), []);
      expect(result.valid).toBeTrue();
      expect(result.errors.length).toBe(0);
    });

    it('should fail when event name is missing', () => {
      const result = service.validateEvent(makeEvent({ name: '' }), []);
      expect(result.valid).toBeFalse();
      expect(result.errors).toContain('Event name must be at least 3 characters');
    });

    it('should fail when event name is too short', () => {
      const result = service.validateEvent(makeEvent({ name: 'AB' }), []);
      expect(result.valid).toBeFalse();
      expect(result.errors).toContain('Event name must be at least 3 characters');
    });

    it('should fail when end date is before start date', () => {
      const result = service.validateEvent(makeEvent({
        startDate: futureDate(48),
        endDate: futureDate(24)
      }), []);
      expect(result.valid).toBeFalse();
      expect(result.errors).toContain('End date must be after start date');
    });

    it('should warn when start date is in the past', () => {
      const result = service.validateEvent(makeEvent({
        startDate: new Date(Date.now() - 24 * 60 * 60 * 1000),
        endDate: futureDate(48)
      }), []);
      expect(result.warnings).toContain('Event start date is in the past');
    });

    it('should fail when duration is less than 1 hour (zero-duration)', () => {
      const start = futureDate(24);
      const end = new Date(start.getTime() + 30 * 60 * 1000);
      const result = service.validateEvent(makeEvent({ startDate: start, endDate: end }), []);
      expect(result.valid).toBeFalse();
      expect(result.errors).toContain('Event must be at least 1 hour long');
    });

    it('should fail when start and end dates are missing', () => {
      const result = service.validateEvent(makeEvent({
        startDate: undefined,
        endDate: undefined
      }), []);
      expect(result.valid).toBeFalse();
      expect(result.errors).toContain('Start date and end date are required');
    });
  });

  describe('validateRewards', () => {
    it('should pass when reward probabilities sum to 100', () => {
      const rewards: IRewardConfig[] = [
        { id: 'r1', tier: 'gold', quantity: 1, probability: 60 },
        { id: 'r2', tier: 'silver', quantity: 2, probability: 40 }
      ];
      const errors = service.validateRewards(rewards);
      expect(errors.length).toBe(0);
    });

    it('should fail when reward probabilities do not sum to 100', () => {
      const rewards: IRewardConfig[] = [
        { id: 'r1', tier: 'gold', quantity: 1, probability: 30 },
        { id: 'r2', tier: 'silver', quantity: 2, probability: 40 }
      ];
      const errors = service.validateRewards(rewards);
      expect(errors.some(e => e.includes('Reward probabilities must sum to 100%'))).toBeTrue();
    });

    it('should fail when total reward budget exceeds limit', () => {
      const rewards: IRewardConfig[] = [
        { id: 'r1', tier: 'gold', quantity: 100000, probability: 100, cost: 200 }
      ];
      const errors = service.validateRewards(rewards);
      expect(errors.some(e => e.includes('exceeds maximum of 10,000,000'))).toBeTrue();
    });

    it('should fail when rewards array is empty', () => {
      const errors = service.validateRewards([]);
      expect(errors).toContain('At least one reward must be configured');
    });

    it('should fail when a reward has non-positive quantity', () => {
      const rewards: IRewardConfig[] = [
        { id: 'r1', tier: 'gold', quantity: 0, probability: 100 }
      ];
      const errors = service.validateRewards(rewards);
      expect(errors.some(e => e.includes('must have positive quantity'))).toBeTrue();
    });
  });

  describe('validateEligibilityRules', () => {
    it('should fail when conflicting equals/not_equals on same field', () => {
      const rules: IEligibilityRule[] = [
        { id: '1', field: 'level', operator: 'equals', value: '10', description: '' },
        { id: '2', field: 'level', operator: 'not_equals', value: '5', description: '' }
      ];
      const errors = service.validateEligibilityRules(rules);
      expect(errors.some(e => e.includes('Conflicting rules for field "level"'))).toBeTrue();
    });

    it('should pass for valid non-conflicting rules', () => {
      const rules: IEligibilityRule[] = [
        { id: '1', field: 'level', operator: 'greater_than', value: '5', description: '' },
        { id: '2', field: 'region', operator: 'equals', value: 'NA', description: '' }
      ];
      const errors = service.validateEligibilityRules(rules);
      expect(errors.length).toBe(0);
    });

    it('should fail when range has min greater than max', () => {
      const rules: IEligibilityRule[] = [
        { id: '1', field: 'level', operator: 'greater_than', value: '50', description: '' },
        { id: '2', field: 'level', operator: 'less_than', value: '10', description: '' }
      ];
      const errors = service.validateEligibilityRules(rules);
      expect(errors.some(e => e.includes('Invalid range for "level"'))).toBeTrue();
    });

    it('should pass when range is valid', () => {
      const rules: IEligibilityRule[] = [
        { id: '1', field: 'level', operator: 'greater_than', value: '5', description: '' },
        { id: '2', field: 'level', operator: 'less_than', value: '50', description: '' }
      ];
      const errors = service.validateEligibilityRules(rules);
      expect(errors.length).toBe(0);
    });
  });

  describe('checkOverlappingEvents', () => {
    it('should detect overlapping events of same type on same game', () => {
      const existing: ILiveEvent[] = [{
        id: 'e1', name: 'Existing Event', description: '', type: 'seasonal', status: 'scheduled',
        gameTitle: 'Apex Legends', startDate: futureDate(20), endDate: futureDate(50),
        rewards: [], createdBy: 'admin', createdAt: new Date()
      }];
      const newEvent = makeEvent({
        startDate: futureDate(30),
        endDate: futureDate(60)
      });
      const errors = service.checkOverlappingEvents(newEvent, existing);
      expect(errors.length).toBeGreaterThan(0);
      expect(errors[0]).toContain('Overlaps with existing');
    });

    it('should not flag non-overlapping events', () => {
      const existing: ILiveEvent[] = [{
        id: 'e1', name: 'Existing Event', description: '', type: 'seasonal', status: 'scheduled',
        gameTitle: 'Apex Legends', startDate: futureDate(100), endDate: futureDate(200),
        rewards: [], createdBy: 'admin', createdAt: new Date()
      }];
      const newEvent = makeEvent({
        startDate: futureDate(24),
        endDate: futureDate(48)
      });
      const errors = service.checkOverlappingEvents(newEvent, existing);
      expect(errors.length).toBe(0);
    });

    it('should pass for boundary-touching events (end equals start)', () => {
      const touchPoint = futureDate(48);
      const existing: ILiveEvent[] = [{
        id: 'e1', name: 'Existing Event', description: '', type: 'seasonal', status: 'scheduled',
        gameTitle: 'Apex Legends', startDate: futureDate(24), endDate: touchPoint,
        rewards: [], createdBy: 'admin', createdAt: new Date()
      }];
      const newEvent = makeEvent({
        startDate: touchPoint,
        endDate: futureDate(72)
      });
      const errors = service.checkOverlappingEvents(newEvent, existing);
      expect(errors.length).toBe(0);
    });
  });

  describe('canTransitionStatus', () => {
    it('should allow draft to scheduled', () => {
      expect(service.canTransitionStatus('draft', 'scheduled')).toBeTrue();
    });

    it('should allow active to completed', () => {
      expect(service.canTransitionStatus('active', 'completed')).toBeTrue();
    });

    it('should not allow completed to draft', () => {
      expect(service.canTransitionStatus('completed', 'draft')).toBeFalse();
    });

    it('should not allow completed to active', () => {
      expect(service.canTransitionStatus('completed', 'active')).toBeFalse();
    });

    it('should allow cancelled to draft', () => {
      expect(service.canTransitionStatus('cancelled', 'draft')).toBeTrue();
    });

    it('should not allow draft to active directly', () => {
      expect(service.canTransitionStatus('draft', 'active')).toBeFalse();
    });
  });
});
