import type CalendarManager from '../calendar/CalendarManager';

class DateFormat {
	protected _calendar: CalendarManager | null = null;

	setCalendar(calendar: CalendarManager | null): void {
		this._calendar = calendar;
	}

	getCalendar(): CalendarManager | null {
		return this._calendar;
	}

	format(_pattern?: string, _locale?: string | null): string {
		if (this._calendar === null) {
			return '';
		}

		const { year, month, day, hour, minute, second } = this._calendar.getDateTime();

		return `${year}-${month}-${day} ${hour}:${minute}:${second}`;
	}
}

export default DateFormat;
