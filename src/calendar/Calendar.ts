import Constants from '../Constants';
import type { DateTimeParts, TimeParts } from '../types';

abstract class Calendar {
	protected readonly name: string;

	constructor(name: string) {
		this.name = name;
	}

	getName(): string {
		return this.name;
	}

	timestampToJulianDay(timestamp: number): number {
		let julianDay = timestamp / Constants.DayInSeconds + Constants.J1970;

		const julianDayFloatRounded = Math.round((julianDay - Math.floor(julianDay)) * 10000000) / 10000000;

		return Math.floor(julianDay) + julianDayFloatRounded;
	}

	julianDayToTimestamp(julianDay: number): number {
		return Math.round((julianDay - Constants.J1970) * Constants.DayInSeconds);
	}

	julianDayWithoutTime(julianDay: number): number {
		return Math.floor(julianDay) + ((julianDay - Math.floor(julianDay)) >= 0.5 ? 0.5 : -0.5);
	}

	extractJulianDayTime(julianDay: number): TimeParts {
		julianDay += 0.5;

		// Astronomical to civil
		const time = Math.round((julianDay - Math.trunc(julianDay)) * Constants.DayInSeconds);

		return {
			hour: Math.trunc(time / 3600),
			minute: Math.trunc((time / 60) % 60),
			second: Math.trunc(time % 60)
		};
	}

	addTimeToJulianDay(julianDay: number, hour: number, minute: number, second: number): number {
		let timestamp = this.julianDayToTimestamp(julianDay);
		timestamp += (hour * 3600) + (minute * 60) + second;

		julianDay = this.timestampToJulianDay(timestamp);
		const julianDayFloatRounded = Math.round((julianDay - Math.floor(julianDay)) * 10000000) / 10000000;

		return Math.floor(julianDay) + julianDayFloatRounded;
	}

	abstract dateToJulianDay(year: number, month: number, day: number, hour: number, minute: number, second: number): number;

	dateToTimestamp(year: number, month: number, day: number, hour: number, minute: number, second: number): number {
		let julianDay = this.dateToJulianDay(year, month, day, hour, minute, second);

		return this.julianDayToTimestamp(julianDay);
	}

	abstract julianDayToDate(julianDay: number): DateTimeParts;

	timestampToDate(timestamp: number): DateTimeParts {
		let julianDay = this.timestampToJulianDay(timestamp);

		return this.julianDayToDate(julianDay);
	}

	abstract daysInMonth(year: number, month: number): number;

	dayOfWeek(timestamp: number): number {
		let julianDay = this.timestampToJulianDay(timestamp);
		return this.mod(Math.floor((julianDay + 2.5)), 7);
	}

	dayOfYear(timestamp: number): number {
		const currentDate = this.timestampToDate(timestamp);
		const firstOfYearJulianDay = this.dateToJulianDay(currentDate.year, 1, 1, 0, 0, 0);
		const currentJulianDay = this.dateToJulianDay(currentDate.year, currentDate.month, currentDate.day, currentDate.hour, currentDate.minute, currentDate.second);

		return Math.floor(currentJulianDay - firstOfYearJulianDay + 1);
	}

	weekOfMonth(timestamp: number): number {
		const currentDate = this.timestampToDate(timestamp);
		const firstDayOfMonthTimestamp = this.dateToTimestamp(currentDate.year, currentDate.month, 1, currentDate.hour, currentDate.minute, currentDate.second);
		const dayOfWeekInCurrentDayOfMonth = this.dayOfWeek(timestamp);
		const dayOfWeekInFirstDayOfMonth = this.dayOfWeek(firstDayOfMonthTimestamp);

		let week = 1;

		if (currentDate.day <= 7 - dayOfWeekInFirstDayOfMonth) {
			return week;
		}

		week += ((currentDate.day - ((7 - dayOfWeekInFirstDayOfMonth) + (dayOfWeekInCurrentDayOfMonth + 1))) / 7) + 1;

		return week;
	}

	weekOfYear(timestamp: number): number {
		const currentDate = this.timestampToDate(timestamp);
		const dayOfYear = this.dayOfYear(timestamp);
		const firstDayOfYearTimestamp = this.dateToTimestamp(currentDate.year, 1, 1, currentDate.hour, currentDate.minute, currentDate.second);
		const dayOfWeekInCurrentDayOfYear = this.dayOfWeek(timestamp);
		const dayOfWeekInFirstDayOfYear = this.dayOfWeek(firstDayOfYearTimestamp);

		let week = 1;

		if (dayOfYear <= 7 - dayOfWeekInFirstDayOfYear) {
			return week;
		}

		week += ((dayOfYear - ((7 - dayOfWeekInFirstDayOfYear) + (dayOfWeekInCurrentDayOfYear + 1))) / 7) + 1;

		return week;
	}

	mod(a: number, b: number): number {
		return a - (b * Math.floor(a / b));
	}

	abstract isLeap(year: number): boolean;
}

export default Calendar;
