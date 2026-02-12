import { Component, EventEmitter, Input, Output } from '@angular/core';
import { addDays } from '../../utils/date-utils';

export interface IDateRange {
  start: Date;
  end: Date;
  label?: string;
}

const PRESET_RANGES: { label: string; days: number }[] = [
  { label: 'Last 24 Hours', days: 1 },
  { label: 'Last 7 Days', days: 7 },
  { label: 'Last 30 Days', days: 30 },
  { label: 'Last 90 Days', days: 90 },
  { label: 'Last Year', days: 365 }
];

@Component({
  selector: 'app-date-range-picker',
  templateUrl: './date-range-picker.component.html',
  styleUrls: ['./date-range-picker.component.scss']
})
export class DateRangePickerComponent {
  @Input() startDate: Date = addDays(new Date(), -30);
  @Input() endDate: Date = new Date();
  @Input() showPresets = true;
  @Output() dateRangeChange = new EventEmitter<IDateRange>();

  presets = PRESET_RANGES;
  selectedPreset: string | null = 'Last 30 Days';

  onStartDateChange(date: string): void {
    this.startDate = new Date(date);
    this.selectedPreset = null;
    this.emitChange();
  }

  onEndDateChange(date: string): void {
    this.endDate = new Date(date);
    this.selectedPreset = null;
    this.emitChange();
  }

  selectPreset(preset: { label: string; days: number }): void {
    this.endDate = new Date();
    this.startDate = addDays(new Date(), -preset.days);
    this.selectedPreset = preset.label;
    this.emitChange();
  }

  private emitChange(): void {
    this.dateRangeChange.emit({
      start: this.startDate,
      end: this.endDate,
      label: this.selectedPreset ?? undefined
    });
  }
}
