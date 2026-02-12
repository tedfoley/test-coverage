import { Pipe, PipeTransform } from '@angular/core';
import { formatDuration } from '../utils/date-utils';

@Pipe({
  name: 'duration'
})
export class DurationPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    if (value === null || value === undefined) return '';
    return formatDuration(value);
  }
}
