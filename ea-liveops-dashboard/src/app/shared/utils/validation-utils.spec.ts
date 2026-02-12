import { FormControl, FormGroup } from '@angular/forms';
import {
  dateRangeValidator,
  futureDateValidator,
  minDurationValidator,
  priceRangeValidator,
  percentageValidator,
  noOverlappingDates,
  budgetLimitValidator,
  versionFormatValidator,
  uniqueNameValidator
} from './validation-utils';

describe('validation-utils', () => {

  describe('dateRangeValidator', () => {
    function makeGroup(start: string, end: string): FormGroup {
      return new FormGroup({
        startDate: new FormControl(start),
        endDate: new FormControl(end)
      });
    }

    it('should return null when end is after start', () => {
      const group = makeGroup('2025-01-01', '2025-01-10');
      const validator = dateRangeValidator('startDate', 'endDate');
      expect(validator(group)).toBeNull();
    });

    it('should return error when start equals end', () => {
      const group = makeGroup('2025-01-01', '2025-01-01');
      const validator = dateRangeValidator('startDate', 'endDate');
      expect(validator(group)).toEqual({ dateRange: 'End date must be after start date' });
    });

    it('should return error when start is after end', () => {
      const group = makeGroup('2025-01-10', '2025-01-01');
      const validator = dateRangeValidator('startDate', 'endDate');
      expect(validator(group)).toEqual({ dateRange: 'End date must be after start date' });
    });

    it('should return null when start is empty', () => {
      const group = makeGroup('', '2025-01-10');
      const validator = dateRangeValidator('startDate', 'endDate');
      expect(validator(group)).toBeNull();
    });

    it('should return null when end is empty', () => {
      const group = makeGroup('2025-01-01', '');
      const validator = dateRangeValidator('startDate', 'endDate');
      expect(validator(group)).toBeNull();
    });
  });

  describe('futureDateValidator', () => {
    it('should return null for a future date', () => {
      const futureDate = new Date(Date.now() + 86400000).toISOString();
      const control = new FormControl(futureDate);
      const validator = futureDateValidator();
      expect(validator(control)).toBeNull();
    });

    it('should return error for a past date', () => {
      const pastDate = new Date(2020, 0, 1).toISOString();
      const control = new FormControl(pastDate);
      const validator = futureDateValidator();
      expect(validator(control)).toEqual({ futureDate: 'Date must be in the future' });
    });

    it('should return null for empty value', () => {
      const control = new FormControl('');
      const validator = futureDateValidator();
      expect(validator(control)).toBeNull();
    });

    it('should return null for null value', () => {
      const control = new FormControl(null);
      const validator = futureDateValidator();
      expect(validator(control)).toBeNull();
    });
  });

  describe('minDurationValidator', () => {
    function makeGroup(start: string, end: string): FormGroup {
      const group = new FormGroup({
        startDate: new FormControl(start),
        endDate: new FormControl(end),
        name: new FormControl('test')
      });
      return group;
    }

    it('should return null when duration meets minimum', () => {
      const group = makeGroup('2025-01-01T00:00:00', '2025-01-01T03:00:00');
      const validator = minDurationValidator(2);
      const control = group.get('name')!;
      expect(validator(control)).toBeNull();
    });

    it('should return error when duration is less than minimum', () => {
      const group = makeGroup('2025-01-01T00:00:00', '2025-01-01T01:00:00');
      const validator = minDurationValidator(2);
      const control = group.get('name')!;
      expect(validator(control)).toEqual({ minDuration: 'Event must be at least 2 hours' });
    });

    it('should return null when no parent group', () => {
      const control = new FormControl('test');
      const validator = minDurationValidator(1);
      expect(validator(control)).toBeNull();
    });

    it('should return null for zero-hour minimum when duration is 0', () => {
      const group = makeGroup('2025-01-01T00:00:00', '2025-01-01T00:00:00');
      const validator = minDurationValidator(0);
      const control = group.get('name')!;
      expect(validator(control)).toBeNull();
    });
  });

  describe('priceRangeValidator', () => {
    it('should return null for value in range', () => {
      const control = new FormControl(50);
      const validator = priceRangeValidator(0, 100);
      expect(validator(control)).toBeNull();
    });

    it('should return null at exact min boundary', () => {
      const control = new FormControl(0);
      const validator = priceRangeValidator(0, 100);
      expect(validator(control)).toBeNull();
    });

    it('should return null at exact max boundary', () => {
      const control = new FormControl(100);
      const validator = priceRangeValidator(0, 100);
      expect(validator(control)).toBeNull();
    });

    it('should return error for value below min', () => {
      const control = new FormControl(-1);
      const validator = priceRangeValidator(0, 100);
      expect(validator(control)).toEqual({ priceRange: 'Price must be between 0 and 100' });
    });

    it('should return error for value above max', () => {
      const control = new FormControl(101);
      const validator = priceRangeValidator(0, 100);
      expect(validator(control)).toEqual({ priceRange: 'Price must be between 0 and 100' });
    });

    it('should return error for non-numeric value', () => {
      const control = new FormControl('abc');
      const validator = priceRangeValidator(0, 100);
      expect(validator(control)).toEqual({ priceRange: 'Must be a valid number' });
    });

    it('should return null for null value', () => {
      const control = new FormControl(null);
      const validator = priceRangeValidator(0, 100);
      expect(validator(control)).toBeNull();
    });
  });

  describe('percentageValidator', () => {
    it('should return null for 0', () => {
      const control = new FormControl(0);
      expect(percentageValidator()(control)).toBeNull();
    });

    it('should return null for 100', () => {
      const control = new FormControl(100);
      expect(percentageValidator()(control)).toBeNull();
    });

    it('should return null for 50', () => {
      const control = new FormControl(50);
      expect(percentageValidator()(control)).toBeNull();
    });

    it('should return error for negative', () => {
      const control = new FormControl(-1);
      expect(percentageValidator()(control)).toEqual({ percentage: 'Must be a percentage between 0 and 100' });
    });

    it('should return error for value above 100', () => {
      const control = new FormControl(101);
      expect(percentageValidator()(control)).toEqual({ percentage: 'Must be a percentage between 0 and 100' });
    });

    it('should return null for null value', () => {
      const control = new FormControl(null);
      expect(percentageValidator()(control)).toBeNull();
    });

    it('should return error for NaN string', () => {
      const control = new FormControl('abc');
      expect(percentageValidator()(control)).toEqual({ percentage: 'Must be a percentage between 0 and 100' });
    });
  });

  describe('noOverlappingDates', () => {
    function makeGroup(start: string, end: string): FormGroup {
      const group = new FormGroup({
        startDate: new FormControl(start),
        endDate: new FormControl(end),
        name: new FormControl('test')
      });
      return group;
    }

    const existingRanges = [
      { start: new Date('2025-01-10'), end: new Date('2025-01-20') }
    ];

    it('should return null when no overlap', () => {
      const group = makeGroup('2025-01-01', '2025-01-05');
      const validator = noOverlappingDates(existingRanges);
      expect(validator(group.get('name')!)).toBeNull();
    });

    it('should return error when ranges overlap', () => {
      const group = makeGroup('2025-01-15', '2025-01-25');
      const validator = noOverlappingDates(existingRanges);
      expect(validator(group.get('name')!)).toEqual({ overlapping: 'This time range overlaps with an existing event' });
    });

    it('should return null when new range ends exactly at existing start (boundary)', () => {
      const group = makeGroup('2025-01-05', '2025-01-10');
      const validator = noOverlappingDates(existingRanges);
      expect(validator(group.get('name')!)).toBeNull();
    });

    it('should return null when new range starts exactly at existing end (boundary)', () => {
      const group = makeGroup('2025-01-20', '2025-01-25');
      const validator = noOverlappingDates(existingRanges);
      expect(validator(group.get('name')!)).toBeNull();
    });

    it('should return null for empty existing ranges', () => {
      const group = makeGroup('2025-01-01', '2025-01-05');
      const validator = noOverlappingDates([]);
      expect(validator(group.get('name')!)).toBeNull();
    });

    it('should return null when no parent', () => {
      const control = new FormControl('test');
      const validator = noOverlappingDates(existingRanges);
      expect(validator(control)).toBeNull();
    });
  });

  describe('budgetLimitValidator', () => {
    it('should return null when within budget', () => {
      const control = new FormControl(500);
      const validator = budgetLimitValidator(1000);
      expect(validator(control)).toBeNull();
    });

    it('should return error when exceeding budget', () => {
      const control = new FormControl(1500);
      const validator = budgetLimitValidator(1000);
      expect(validator(control)).toEqual({ budgetLimit: 'Total cost (1500) exceeds budget limit (1000)' });
    });

    it('should sum array items with cost and quantity', () => {
      const items = [
        { cost: 100, quantity: 3 },
        { cost: 200, quantity: 2 }
      ];
      const control = new FormControl(items);
      const validator = budgetLimitValidator(1000);
      expect(validator(control)).toBeNull();
    });

    it('should return error for array items exceeding budget', () => {
      const items = [
        { cost: 500, quantity: 3 }
      ];
      const control = new FormControl(items);
      const validator = budgetLimitValidator(1000);
      expect(validator(control)).toEqual({ budgetLimit: 'Total cost (1500) exceeds budget limit (1000)' });
    });

    it('should return null for falsy value', () => {
      const control = new FormControl(null);
      const validator = budgetLimitValidator(1000);
      expect(validator(control)).toBeNull();
    });
  });

  describe('versionFormatValidator', () => {
    it('should accept valid semver', () => {
      const control = new FormControl('1.2.3');
      expect(versionFormatValidator()(control)).toBeNull();
    });

    it('should accept 0.0.0', () => {
      const control = new FormControl('0.0.0');
      expect(versionFormatValidator()(control)).toBeNull();
    });

    it('should accept semver with prerelease', () => {
      const control = new FormControl('1.2.3-beta');
      expect(versionFormatValidator()(control)).toBeNull();
    });

    it('should accept semver with dotted prerelease', () => {
      const control = new FormControl('1.2.3-beta.1');
      expect(versionFormatValidator()(control)).toBeNull();
    });

    it('should reject missing patch number', () => {
      const control = new FormControl('1.2');
      expect(versionFormatValidator()(control)).toEqual({ versionFormat: 'Version must follow semver format (e.g., 1.2.3)' });
    });

    it('should reject non-semver string', () => {
      const control = new FormControl('abc');
      expect(versionFormatValidator()(control)).toEqual({ versionFormat: 'Version must follow semver format (e.g., 1.2.3)' });
    });

    it('should return null for empty value', () => {
      const control = new FormControl('');
      expect(versionFormatValidator()(control)).toBeNull();
    });

    it('should return null for null value', () => {
      const control = new FormControl(null);
      expect(versionFormatValidator()(control)).toBeNull();
    });
  });

  describe('uniqueNameValidator', () => {
    const existingNames = ['Alpha', 'Beta', 'Gamma'];

    it('should return null for unique name', () => {
      const control = new FormControl('Delta');
      expect(uniqueNameValidator(existingNames)(control)).toBeNull();
    });

    it('should return error for duplicate name', () => {
      const control = new FormControl('Alpha');
      expect(uniqueNameValidator(existingNames)(control)).toEqual({ uniqueName: 'This name is already in use' });
    });

    it('should be case-insensitive', () => {
      const control = new FormControl('alpha');
      expect(uniqueNameValidator(existingNames)(control)).toEqual({ uniqueName: 'This name is already in use' });
    });

    it('should trim whitespace', () => {
      const control = new FormControl('  Alpha  ');
      expect(uniqueNameValidator(existingNames)(control)).toEqual({ uniqueName: 'This name is already in use' });
    });

    it('should return null for empty value', () => {
      const control = new FormControl('');
      expect(uniqueNameValidator(existingNames)(control)).toBeNull();
    });

    it('should return null for null value', () => {
      const control = new FormControl(null);
      expect(uniqueNameValidator(existingNames)(control)).toBeNull();
    });
  });
});
