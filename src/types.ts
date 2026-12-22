export interface DateParts {
	year: number;
	month: number;
	day: number;
}

export interface TimeParts {
	hour: number;
	minute: number;
	second: number;
}

export interface DateTimeParts extends DateParts, TimeParts {}

export interface DurationParts {
	years: number;
	months: number;
	days: number;
	hours: number;
	minutes: number;
	seconds: number;
}

export type CalendarName = 'gregorian' | 'jalali' | 'islamic' | 'shia';

export interface Translations {
	[key: string]: string | Translations;
}
