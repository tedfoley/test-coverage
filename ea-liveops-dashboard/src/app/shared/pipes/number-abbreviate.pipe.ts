import { Pipe, PipeTransform } from '@angular/core';
import { abbreviateNumber } from '../utils/number-utils';

@Pipe({
  name: 'numberAbbreviate'
})
export class NumberAbbreviatePipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    if (value === null || value === undefined) return '';
    return abbreviateNumber(value);
  }
}
