import type DateFormat from '../formatter/DateFormat';
import Modifiers from '../mixin/Modifiers';
import type Parser from '../parser/Parser';
import runtime from '../runtime';
import type { CalendarName } from '../types';
import type Calendar from './Calendar';
import GregorianCalendar from './GregorianCalendar';
import IslamicCalendar from './IslamicCalendar';
import JalaliCalendar from './JalaliCalendar';
import ShiaCalendar from './ShiaCalendar';

const DEFAULT_PATTERN = 'yyyy-MM-dd HH:mm:ss';

const calendars: ReadonlyMap<string, Calendar> = new Map<CalendarName, Calendar>([
	['gregorian', new GregorianCalendar()],
	['jalali', new JalaliCalendar()],
	['islamic', new IslamicCalendar()],
	['shia', new ShiaCalendar()],
]);

class CalendarManager extends Modifiers {
	private readonly _formatter: DateFormat = runtime.formatter;
	private readonly _parser: Parser = runtime.parser;
	private _currentCalendar: Calendar | null = null;

	/**
	 * @param timestamp Unix timestamp in seconds, now by default
	 * @param timezoneOffset offset from UTC in seconds, the local one by default
	 */
	constructor(timestamp?: number | null, timezoneOffset?: number | null) {
		super();

		const date = new Date();
		this._timestamp = timestamp ?? Math.floor(date.getTime() / 1000);
		this._timezoneOffset = timezoneOffset ?? 0 - date.getTimezoneOffset() * 60;
	}

	protected get currentCalendar(): Calendar {
		if (this._currentCalendar === null) {
			throw new Error('No calendar is selected. Call gregorian(), jalali(), islamic() or shia() first.');
		}

		return this._currentCalendar;
	}

	gregorian(dateTime?: string | null): this {
		return this.use('gregorian', dateTime);
	}

	jalali(dateTime?: string | null): this {
		return this.use('jalali', dateTime);
	}

	islamic(dateTime?: string | null): this {
		return this.use('islamic', dateTime);
	}

	shia(dateTime?: string | null): this {
		return this.use('shia', dateTime);
	}

	/** The name of the current calendar, or an empty string when none is selected. */
	name(): string;
	/** Selects a calendar by name. Unknown names are ignored. */
	name(calendar: string): void;
	name(calendar?: string): string | void {
		if (calendar) {
			this._currentCalendar = calendars.get(calendar.toLowerCase()) ?? this._currentCalendar;

			return;
		}

		return this._currentCalendar ? this._currentCalendar.getName() : '';
	}

	parse(pattern: string, text: string): this {
		this._parser.calendar = this;
		this._parser.parse(pattern, text);

		return this;
	}

	format(pattern: string, locale?: string | null): string {
		this._formatter.setCalendar(this);

		return this._formatter.format(pattern, locale);
	}

	/** A copy with the same timestamp and timezone offset, without a selected calendar. */
	clone(): CalendarManager {
		return new CalendarManager(this.getTimestamp(), this.getTimezoneOffset());
	}

	private use(calendar: CalendarName, dateTime?: string | null): this {
		this.name(calendar);

		return dateTime ? this.parse(DEFAULT_PATTERN, dateTime) : this;
	}
}

export default CalendarManager;
