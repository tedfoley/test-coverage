import { AbstractControl, ValidatorFn, ValidationErrors } from '@angular/forms';

export function dateRangeValidator(startField: string, endField: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const start = control.get(startField)?.value;
    const end = control.get(endField)?.value;
    if (start && end && new Date(start) >= new Date(end)) {
      return { dateRange: 'End date must be after start date' };
    }
    return null;
  };
}

export function futureDateValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;
    const date = new Date(control.value);
    if (date <= new Date()) {
      return { futureDate: 'Date must be in the future' };
    }
    return null;
  };
}

export function minDurationValidator(minHours: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const parent = control.parent;
    if (!parent) return null;
    const start = parent.get('startDate')?.value;
    const end = parent.get('endDate')?.value;
    if (start && end) {
      const diffMs = new Date(end).getTime() - new Date(start).getTime();
      const diffHours = diffMs / (1000 * 60 * 60);
      if (diffHours < minHours) {
        return { minDuration: `Event must be at least ${minHours} hours` };
      }
    }
    return null;
  };
}

export function priceRangeValidator(min: number, max: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (control.value === null || control.value === undefined) return null;
    const value = Number(control.value);
    if (isNaN(value)) return { priceRange: 'Must be a valid number' };
    if (value < min || value > max) {
      return { priceRange: `Price must be between ${min} and ${max}` };
    }
    return null;
  };
}

export function percentageValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (control.value === null || control.value === undefined) return null;
    const value = Number(control.value);
    if (isNaN(value) || value < 0 || value > 100) {
      return { percentage: 'Must be a percentage between 0 and 100' };
    }
    return null;
  };
}

export function noOverlappingDates(existingRanges: { start: Date; end: Date }[]): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const parent = control.parent;
    if (!parent) return null;
    const start = new Date(parent.get('startDate')?.value);
    const end = new Date(parent.get('endDate')?.value);

    if (!start || !end || isNaN(start.getTime()) || isNaN(end.getTime())) return null;

    const overlap = existingRanges.find(range =>
      start < range.end && end > range.start
    );

    if (overlap) {
      return { overlapping: 'This time range overlaps with an existing event' };
    }
    return null;
  };
}

export function budgetLimitValidator(maxBudget: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;

    let totalCost = 0;
    if (Array.isArray(control.value)) {
      totalCost = control.value.reduce((sum: number, item: any) => {
        return sum + (Number(item.cost) || 0) * (Number(item.quantity) || 1);
      }, 0);
    } else {
      totalCost = Number(control.value);
    }

    if (totalCost > maxBudget) {
      return { budgetLimit: `Total cost (${totalCost}) exceeds budget limit (${maxBudget})` };
    }
    return null;
  };
}

export function versionFormatValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;
    const semverRegex = /^\d+\.\d+\.\d+(-[a-zA-Z0-9.]+)?$/;
    if (!semverRegex.test(control.value)) {
      return { versionFormat: 'Version must follow semver format (e.g., 1.2.3)' };
    }
    return null;
  };
}

export function uniqueNameValidator(existingNames: string[]): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;
    const normalized = control.value.trim().toLowerCase();
    if (existingNames.map(n => n.toLowerCase()).includes(normalized)) {
      return { uniqueName: 'This name is already in use' };
    }
    return null;
  };
}
