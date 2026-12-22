import type CalendarManager from '../calendar/CalendarManager';

abstract class Parser {
	protected _calendar: CalendarManager | null = null;

	get calendar(): CalendarManager | null {
		return this._calendar;
	}

	set calendar(calendar: CalendarManager | null) {
		this._calendar = calendar;
	}

	/** Reads the text and sets the result on the calendar. */
	abstract parse(format: string, text: string): void;
}

export default Parser;
