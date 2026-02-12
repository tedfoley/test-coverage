import { Pipe, PipeTransform } from '@angular/core';
import { formatCurrency } from '../utils/number-utils';

@Pipe({
  name: 'currencyFormat'
})
export class CurrencyFormatPipe implements PipeTransform {
  transform(value: number | null | undefined, currency: string = 'USD'): string {
    if (value === null || value === undefined) return '';
    return formatCurrency(value, currency);
  }
}
