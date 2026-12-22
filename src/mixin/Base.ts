import type Calendar from '../calendar/Calendar';
import type { DateParts, DateTimeParts, TimeParts } from '../types';

abstract class Base {
	protected _timestamp = 0;
	protected _timezoneOffset = 0;

	protected abstract get currentCalendar(): Calendar;

	setTimestamp(timestamp: number): this {
		this._timestamp = timestamp;

		return this;
	}

	getTimestamp(): number {
		return this._timestamp;
	}

	setTimezoneOffset(timezoneOffset: number): this {
		this._timezoneOffset = timezoneOffset;

		return this;
	}

	getTimezoneOffset(): number {
		return this._timezoneOffset;
	}

	setYear(year: number): this {
		const date = this.currentCalendar.timestampToDate(this._timestamp + this._timezoneOffset);
		const timestamp = this.currentCalendar.dateToTimestamp(year, date.month, date.day, date.hour, date.minute, date.second);
		this._timestamp = timestamp - this._timezoneOffset;
		return this;
	}

	getYear(): number {
		const date = this.currentCalendar.timestampToDate(this._timestamp + this._timezoneOffset);
		return date.year;
	}

	setMonth(month: number): this {
		const date = this.currentCalendar.timestampToDate(this._timestamp + this._timezoneOffset);
		const timestamp = this.currentCalendar.dateToTimestamp(date.year, month, date.day, date.hour, date.minute, date.second);
		this._timestamp = timestamp - this._timezoneOffset;
		return this;
	}

	getMonth(): number {
		const date = this.currentCalendar.timestampToDate(this._timestamp + this._timezoneOffset);
		return date.month;
	}

	setDay(day: number): this {
		const date = this.currentCalendar.timestampToDate(this._timestamp + this._timezoneOffset);
		const timestamp = this.currentCalendar.dateToTimestamp(date.year, date.month, day, date.hour, date.minute, date.second);
		this._timestamp = timestamp - this._timezoneOffset;
		return this;
	}

	getDay(): number {
		const date = this.currentCalendar.timestampToDate(this._timestamp + this._timezoneOffset);
		return date.day;
	}

	setHour(hour: number): this {
		const date = this.currentCalendar.timestampToDate(this._timestamp + this._timezoneOffset);
		const timestamp = this.currentCalendar.dateToTimestamp(date.year, date.month, date.day, hour, date.minute, date.second);
		this._timestamp = timestamp - this._timezoneOffset;
		return this;
	}

	getHour(): number {
		const date = this.currentCalendar.timestampToDate(this._timestamp + this._timezoneOffset);
		return date.hour;
	}

	setMinute(minute: number): this {
		const date = this.currentCalendar.timestampToDate(this._timestamp + this._timezoneOffset);
		const timestamp = this.currentCalendar.dateToTimestamp(date.year, date.month, date.day, date.hour, minute, date.second);
		this._timestamp = timestamp - this._timezoneOffset;
		return this;
	}

	getMinute(): number {
		const date = this.currentCalendar.timestampToDate(this._timestamp + this._timezoneOffset);
		return date.minute;
	}

	setSecond(second: number): this {
		const date = this.currentCalendar.timestampToDate(this._timestamp + this._timezoneOffset);
		const timestamp = this.currentCalendar.dateToTimestamp(date.year, date.month, date.day, date.hour, date.minute, second);
		this._timestamp = timestamp - this._timezoneOffset;
		return this;
	}

	getSecond(): number {
		const date = this.currentCalendar.timestampToDate(this._timestamp + this._timezoneOffset);
		return date.second;
	}

	setUTCYear(year: number): this {
		const date = this.currentCalendar.timestampToDate(this._timestamp);
		this._timestamp = this.currentCalendar.dateToTimestamp(year, date.month, date.day, date.hour, date.minute, date.second);
		return this;
	}

	getUTCYear(): number {
		const date = this.currentCalendar.timestampToDate(this._timestamp);
		return date.year;
	}

	setUTCMonth(month: number): this {
		const date = this.currentCalendar.timestampToDate(this._timestamp);
		this._timestamp = this.currentCalendar.dateToTimestamp(date.year, month, date.day, date.hour, date.minute, date.second);
		return this;
	}

	getUTCMonth(): number {
		const date = this.currentCalendar.timestampToDate(this._timestamp);
		return date.month;
	}

	setUTCDay(day: number): this {
		const date = this.currentCalendar.timestampToDate(this._timestamp);
		this._timestamp = this.currentCalendar.dateToTimestamp(date.year, date.month, day, date.hour, date.minute, date.second);
		return this;
	}

	getUTCDay(): number {
		const date = this.currentCalendar.timestampToDate(this._timestamp);
		return date.day;
	}

	setUTCHour(hour: number): this {
		const date = this.currentCalendar.timestampToDate(this._timestamp);
		this._timestamp = this.currentCalendar.dateToTimestamp(date.year, date.month, date.day, hour, date.minute, date.second);
		return this;
	}

	getUTCHour(): number {
		const date = this.currentCalendar.timestampToDate(this._timestamp);
		return date.hour;
	}

	setUTCMinute(minute: number): this {
		const date = this.currentCalendar.timestampToDate(this._timestamp);
		this._timestamp = this.currentCalendar.dateToTimestamp(date.year, date.month, date.day, date.hour, minute, date.second);
		return this;
	}

	getUTCMinute(): number {
		const date = this.currentCalendar.timestampToDate(this._timestamp);
		return date.minute;
	}

	setUTCSecond(second: number): this {
		const date = this.currentCalendar.timestampToDate(this._timestamp);
		this._timestamp = this.currentCalendar.dateToTimestamp(date.year, date.month, date.day, date.hour, date.minute, second);
		return this;
	}

	getUTCSecond(): number {
		const date = this.currentCalendar.timestampToDate(this._timestamp);
		return date.second;
	}

	setDate(year: number, month: number, day: number): this {
		const date = this.currentCalendar.timestampToDate(this._timestamp + this._timezoneOffset);
		const timestamp = this.currentCalendar.dateToTimestamp(year, month, day, date.hour, date.minute, date.second);
		this._timestamp = timestamp - this._timezoneOffset;
		return this;
	}

	getDate(): DateParts {
		const date = this.currentCalendar.timestampToDate(this._timestamp + this._timezoneOffset);

		return {
			year: date.year,
			month: date.month,
			day: date.day,
		};
	}

	setTime(hour: number, minute: number, second: number): this {
		const date = this.currentCalendar.timestampToDate(this._timestamp + this._timezoneOffset);
		const timestamp = this.currentCalendar.dateToTimestamp(date.year, date.month, date.day, hour, minute, second);
		this._timestamp = timestamp - this._timezoneOffset;
		return this;
	}

	getTime(): TimeParts {
		const date = this.currentCalendar.timestampToDate(this._timestamp + this._timezoneOffset);

		return {
			hour: date.hour,
			minute: date.minute,
			second: date.second,
		};
	}

	setDateTime(year: number, month: number, day: number, hour: number, minute: number, second: number): this {
		const timestamp = this.currentCalendar.dateToTimestamp(year, month, day, hour, minute, second);
		this._timestamp = timestamp - this._timezoneOffset;
		return this;
	}

	getDateTime(): DateTimeParts {
		const date = this.currentCalendar.timestampToDate(this._timestamp + this._timezoneOffset);

		return {
			year: date.year,
			month: date.month,
			day: date.day,
			hour: date.hour,
			minute: date.minute,
			second: date.second,
		};
	}

	setUTCDate(year: number, month: number, day: number): this {
		const date = this.currentCalendar.timestampToDate(this._timestamp);
		this._timestamp = this.currentCalendar.dateToTimestamp(year, month, day, date.hour, date.minute, date.second);
		return this;
	}

	getUTCDate(): DateParts {
		const date = this.currentCalendar.timestampToDate(this._timestamp);

		return {
			year: date.year,
			month: date.month,
			day: date.day,
		};
	}

	setUTCTime(hour: number, minute: number, second: number): this {
		const date = this.currentCalendar.timestampToDate(this._timestamp);
		this._timestamp = this.currentCalendar.dateToTimestamp(date.year, date.month, date.day, hour, minute, second);
		return this;
	}

	getUTCTime(): TimeParts {
		const date = this.currentCalendar.timestampToDate(this._timestamp);

		return {
			hour: date.hour,
			minute: date.minute,
			second: date.second,
		};
	}

	setUTCDateTime(year: number, month: number, day: number, hour: number, minute: number, second: number): this {
		this._timestamp = this.currentCalendar.dateToTimestamp(year, month, day, hour, minute, second);
		return this;
	}

	getUTCDateTime(): DateTimeParts {
		const date = this.currentCalendar.timestampToDate(this._timestamp);

		return {
			year: date.year,
			month: date.month,
			day: date.day,
			hour: date.hour,
			minute: date.minute,
			second: date.second,
		};
	}

	dayOfWeek(): number {
		return this.currentCalendar.dayOfWeek(this._timestamp + this._timezoneOffset);
	}

	dayOfYear(): number {
		return this.currentCalendar.dayOfYear(this._timestamp + this._timezoneOffset);
	}

	weekOfMonth(): number {
		return this.currentCalendar.weekOfMonth(this._timestamp + this._timezoneOffset);
	}

	weekOfYear(): number {
		return this.currentCalendar.weekOfYear(this._timestamp + this._timezoneOffset);
	}
}

export default Base;
