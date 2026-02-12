import { Pipe, PipeTransform } from '@angular/core';
import { formatRelativeTime } from '../utils/date-utils';

@Pipe({
  name: 'timeAgo'
})
export class TimeAgoPipe implements PipeTransform {
  transform(value: Date | string | number): string {
    if (!value) return '';
    const date = value instanceof Date ? value : new Date(value);
    if (isNaN(date.getTime())) return '';
    return formatRelativeTime(date);
  }
}
