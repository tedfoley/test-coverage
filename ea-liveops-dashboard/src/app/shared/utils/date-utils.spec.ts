import {
  getDateRange,
  getDaysBetween,
  addDays,
  addHours,
  startOfDay,
  endOfDay,
  startOfWeek,
  startOfMonth,
  endOfMonth,
  formatRelativeTime,
  convertTimezone,
  isWithinRange,
  formatDuration,
  getQuarter,
  isSameDay
} from './date-utils';

describe('date-utils', () => {

  describe('getDateRange', () => {
    it('should return an array of dates between start and end', () => {
      const start = new Date(2025, 0, 1);
      const end = new Date(2025, 0, 5);
      const range = getDateRange(start, end);
      expect(range.length).toBe(5);
      expect(range[0].getDate()).toBe(1);
      expect(range[4].getDate()).toBe(5);
    });

    it('should return a single date when start equals end', () => {
      const date = new Date(2025, 5, 15);
      const range = getDateRange(date, date);
      expect(range.length).toBe(1);
    });

    it('should return an empty array when start is after end', () => {
      const start = new Date(2025, 0, 10);
      const end = new Date(2025, 0, 1);
      const range = getDateRange(start, end);
      expect(range.length).toBe(0);
    });

    it('should normalize dates to midnight', () => {
      const start = new Date(2025, 0, 1, 14, 30);
      const end = new Date(2025, 0, 3, 8, 0);
      const range = getDateRange(start, end);
      expect(range.length).toBe(3);
      range.forEach(d => {
        expect(d.getHours()).toBe(0);
        expect(d.getMinutes()).toBe(0);
      });
    });
  });

  describe('getDaysBetween', () => {
    it('should return the number of days between two dates', () => {
      const start = new Date(2025, 0, 1);
      const end = new Date(2025, 0, 11);
      expect(getDaysBetween(start, end)).toBe(10);
    });

    it('should return 0 for the same date', () => {
      const date = new Date(2025, 3, 15);
      expect(getDaysBetween(date, date)).toBe(0);
    });

    it('should return a negative number when end is before start', () => {
      const start = new Date(2025, 0, 10);
      const end = new Date(2025, 0, 1);
      expect(getDaysBetween(start, end)).toBe(-9);
    });
  });

  describe('addDays', () => {
    it('should add positive days', () => {
      const date = new Date(2025, 0, 1);
      const result = addDays(date, 5);
      expect(result.getDate()).toBe(6);
    });

    it('should subtract days with a negative count', () => {
      const date = new Date(2025, 0, 10);
      const result = addDays(date, -3);
      expect(result.getDate()).toBe(7);
    });

    it('should not mutate the original date', () => {
      const date = new Date(2025, 0, 1);
      addDays(date, 5);
      expect(date.getDate()).toBe(1);
    });

    it('should handle crossing month boundaries', () => {
      const date = new Date(2025, 0, 30);
      const result = addDays(date, 5);
      expect(result.getMonth()).toBe(1);
      expect(result.getDate()).toBe(4);
    });
  });

  describe('addHours', () => {
    it('should add positive hours', () => {
      const date = new Date(2025, 0, 1, 10, 0);
      const result = addHours(date, 5);
      expect(result.getHours()).toBe(15);
    });

    it('should handle crossing midnight', () => {
      const date = new Date(2025, 0, 1, 22, 0);
      const result = addHours(date, 5);
      expect(result.getDate()).toBe(2);
      expect(result.getHours()).toBe(3);
    });

    it('should not mutate the original date', () => {
      const date = new Date(2025, 0, 1, 10, 0);
      addHours(date, 3);
      expect(date.getHours()).toBe(10);
    });
  });

  describe('startOfDay', () => {
    it('should set time to midnight', () => {
      const date = new Date(2025, 5, 15, 14, 30, 45, 123);
      const result = startOfDay(date);
      expect(result.getHours()).toBe(0);
      expect(result.getMinutes()).toBe(0);
      expect(result.getSeconds()).toBe(0);
      expect(result.getMilliseconds()).toBe(0);
    });

    it('should preserve the date portion', () => {
      const date = new Date(2025, 5, 15, 14, 30);
      const result = startOfDay(date);
      expect(result.getFullYear()).toBe(2025);
      expect(result.getMonth()).toBe(5);
      expect(result.getDate()).toBe(15);
    });

    it('should not mutate the original', () => {
      const date = new Date(2025, 5, 15, 14, 30);
      startOfDay(date);
      expect(date.getHours()).toBe(14);
    });
  });

  describe('endOfDay', () => {
    it('should set time to 23:59:59.999', () => {
      const date = new Date(2025, 5, 15, 10, 0);
      const result = endOfDay(date);
      expect(result.getHours()).toBe(23);
      expect(result.getMinutes()).toBe(59);
      expect(result.getSeconds()).toBe(59);
      expect(result.getMilliseconds()).toBe(999);
    });

    it('should already be at end if already 23:59:59.999', () => {
      const date = new Date(2025, 0, 1, 23, 59, 59, 999);
      const result = endOfDay(date);
      expect(result.getHours()).toBe(23);
      expect(result.getMinutes()).toBe(59);
    });
  });

  describe('startOfWeek', () => {
    it('should return Sunday for a mid-week date', () => {
      const wednesday = new Date(2025, 0, 8);
      const result = startOfWeek(wednesday);
      expect(result.getDay()).toBe(0);
      expect(result.getDate()).toBe(5);
    });

    it('should return the same day if already Sunday', () => {
      const sunday = new Date(2025, 0, 5);
      const result = startOfWeek(sunday);
      expect(result.getDate()).toBe(5);
    });

    it('should set time to midnight', () => {
      const date = new Date(2025, 0, 8, 15, 30);
      const result = startOfWeek(date);
      expect(result.getHours()).toBe(0);
      expect(result.getMinutes()).toBe(0);
    });
  });

  describe('startOfMonth', () => {
    it('should return the first of the month', () => {
      const date = new Date(2025, 5, 15);
      const result = startOfMonth(date);
      expect(result.getDate()).toBe(1);
      expect(result.getMonth()).toBe(5);
    });

    it('should handle January', () => {
      const date = new Date(2025, 0, 20);
      const result = startOfMonth(date);
      expect(result.getMonth()).toBe(0);
      expect(result.getDate()).toBe(1);
    });
  });

  describe('endOfMonth', () => {
    it('should return last day of the month at 23:59:59.999', () => {
      const date = new Date(2025, 0, 15);
      const result = endOfMonth(date);
      expect(result.getDate()).toBe(31);
      expect(result.getHours()).toBe(23);
      expect(result.getMinutes()).toBe(59);
    });

    it('should handle February in a non-leap year', () => {
      const date = new Date(2025, 1, 10);
      const result = endOfMonth(date);
      expect(result.getDate()).toBe(28);
    });

    it('should handle February in a leap year', () => {
      const date = new Date(2024, 1, 10);
      const result = endOfMonth(date);
      expect(result.getDate()).toBe(29);
    });
  });

  describe('formatRelativeTime', () => {
    it('should return "just now" for a recent date', () => {
      const date = new Date();
      expect(formatRelativeTime(date)).toBe('just now');
    });

    it('should return seconds ago', () => {
      const date = new Date(Date.now() - 30 * 1000);
      expect(formatRelativeTime(date)).toBe('30 seconds ago');
    });

    it('should return "1 minute ago"', () => {
      const date = new Date(Date.now() - 60 * 1000);
      expect(formatRelativeTime(date)).toBe('1 minute ago');
    });

    it('should return minutes ago', () => {
      const date = new Date(Date.now() - 5 * 60 * 1000);
      expect(formatRelativeTime(date)).toBe('5 minutes ago');
    });

    it('should return "1 hour ago"', () => {
      const date = new Date(Date.now() - 60 * 60 * 1000);
      expect(formatRelativeTime(date)).toBe('1 hour ago');
    });

    it('should return hours ago', () => {
      const date = new Date(Date.now() - 3 * 60 * 60 * 1000);
      expect(formatRelativeTime(date)).toBe('3 hours ago');
    });

    it('should return "1 day ago"', () => {
      const date = new Date(Date.now() - 24 * 60 * 60 * 1000);
      expect(formatRelativeTime(date)).toBe('1 day ago');
    });

    it('should return days ago', () => {
      const date = new Date(Date.now() - 10 * 24 * 60 * 60 * 1000);
      expect(formatRelativeTime(date)).toBe('10 days ago');
    });

    it('should return "1 month ago"', () => {
      const date = new Date(Date.now() - 31 * 24 * 60 * 60 * 1000);
      expect(formatRelativeTime(date)).toBe('1 month ago');
    });

    it('should return months ago', () => {
      const date = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000);
      expect(formatRelativeTime(date)).toBe('3 months ago');
    });

    it('should return "1 year ago"', () => {
      const date = new Date(Date.now() - 365 * 24 * 60 * 60 * 1000);
      expect(formatRelativeTime(date)).toBe('1 year ago');
    });

    it('should return years ago', () => {
      const date = new Date(Date.now() - 2 * 365 * 24 * 60 * 60 * 1000);
      expect(formatRelativeTime(date)).toBe('2 years ago');
    });
  });

  describe('convertTimezone', () => {
    it('should convert UTC to PST (subtract 8 hours)', () => {
      const date = new Date(2025, 0, 1, 20, 0);
      const result = convertTimezone(date, 'UTC', 'PST');
      expect(result.getHours()).toBe(12);
    });

    it('should convert PST to UTC (add 8 hours)', () => {
      const date = new Date(2025, 0, 1, 4, 0);
      const result = convertTimezone(date, 'PST', 'UTC');
      expect(result.getHours()).toBe(12);
    });

    it('should return the same date for same timezone', () => {
      const date = new Date(2025, 0, 1, 12, 0);
      const result = convertTimezone(date, 'UTC', 'UTC');
      expect(result.getTime()).toBe(date.getTime());
    });

    it('should fall back to UTC offset (0) for unknown timezone', () => {
      const date = new Date(2025, 0, 1, 12, 0);
      const result = convertTimezone(date, 'UNKNOWN', 'UTC');
      expect(result.getTime()).toBe(date.getTime());
    });

    it('should convert between non-UTC timezones', () => {
      const date = new Date(2025, 0, 1, 12, 0);
      const result = convertTimezone(date, 'EST', 'PST');
      expect(result.getHours()).toBe(9);
    });
  });

  describe('isWithinRange', () => {
    it('should return true if date is within range', () => {
      const start = new Date(2025, 0, 1);
      const end = new Date(2025, 0, 31);
      const date = new Date(2025, 0, 15);
      expect(isWithinRange(date, start, end)).toBeTrue();
    });

    it('should return true if date equals start', () => {
      const start = new Date(2025, 0, 1);
      const end = new Date(2025, 0, 31);
      expect(isWithinRange(start, start, end)).toBeTrue();
    });

    it('should return true if date equals end', () => {
      const start = new Date(2025, 0, 1);
      const end = new Date(2025, 0, 31);
      expect(isWithinRange(end, start, end)).toBeTrue();
    });

    it('should return false if date is before range', () => {
      const start = new Date(2025, 0, 10);
      const end = new Date(2025, 0, 20);
      const date = new Date(2025, 0, 5);
      expect(isWithinRange(date, start, end)).toBeFalse();
    });

    it('should return false if date is after range', () => {
      const start = new Date(2025, 0, 10);
      const end = new Date(2025, 0, 20);
      const date = new Date(2025, 0, 25);
      expect(isWithinRange(date, start, end)).toBeFalse();
    });
  });

  describe('formatDuration', () => {
    it('should format zero milliseconds', () => {
      expect(formatDuration(0)).toBe('0s');
    });

    it('should format negative milliseconds as 0s', () => {
      expect(formatDuration(-1000)).toBe('0s');
    });

    it('should format seconds', () => {
      expect(formatDuration(5000)).toBe('5s');
    });

    it('should format minutes and seconds', () => {
      expect(formatDuration(125000)).toBe('2m 5s');
    });

    it('should format hours and minutes', () => {
      expect(formatDuration(3_660_000)).toBe('1h 1m');
    });

    it('should format days and hours', () => {
      expect(formatDuration(90_000_000)).toBe('1d 1h');
    });

    it('should format exact hours', () => {
      expect(formatDuration(3_600_000)).toBe('1h 0m');
    });
  });

  describe('getQuarter', () => {
    it('should return 1 for January', () => {
      expect(getQuarter(new Date(2025, 0, 1))).toBe(1);
    });

    it('should return 1 for March', () => {
      expect(getQuarter(new Date(2025, 2, 31))).toBe(1);
    });

    it('should return 2 for April', () => {
      expect(getQuarter(new Date(2025, 3, 1))).toBe(2);
    });

    it('should return 3 for July', () => {
      expect(getQuarter(new Date(2025, 6, 15))).toBe(3);
    });

    it('should return 4 for December', () => {
      expect(getQuarter(new Date(2025, 11, 31))).toBe(4);
    });

    it('should return 4 for October', () => {
      expect(getQuarter(new Date(2025, 9, 1))).toBe(4);
    });
  });

  describe('isSameDay', () => {
    it('should return true for the same date', () => {
      const a = new Date(2025, 5, 15, 10, 0);
      const b = new Date(2025, 5, 15, 22, 30);
      expect(isSameDay(a, b)).toBeTrue();
    });

    it('should return false for different days', () => {
      const a = new Date(2025, 5, 15);
      const b = new Date(2025, 5, 16);
      expect(isSameDay(a, b)).toBeFalse();
    });

    it('should return false for same day different month', () => {
      const a = new Date(2025, 5, 15);
      const b = new Date(2025, 6, 15);
      expect(isSameDay(a, b)).toBeFalse();
    });

    it('should return false for same day different year', () => {
      const a = new Date(2025, 5, 15);
      const b = new Date(2026, 5, 15);
      expect(isSameDay(a, b)).toBeFalse();
    });

    it('should handle midnight boundary', () => {
      const a = new Date(2025, 5, 15, 23, 59, 59, 999);
      const b = new Date(2025, 5, 15, 0, 0, 0, 0);
      expect(isSameDay(a, b)).toBeTrue();
    });
  });
});
