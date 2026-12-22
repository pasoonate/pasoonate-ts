import type CalendarManager from '../calendar/CalendarManager';
import Constants from '../Constants';
import Difference from './Difference';

const now = (): number => Math.floor(Date.now() / 1000);

abstract class Comparison extends Difference {
	equal(other: CalendarManager): boolean {
		return this.getTimestamp() === other.getTimestamp();
	}

	afterThan(other: CalendarManager): boolean {
		return this.getTimestamp() > other.getTimestamp();
	}

	afterThanOrEqual(other: CalendarManager): boolean {
		return this.getTimestamp() >= other.getTimestamp();
	}

	beforeThan(other: CalendarManager): boolean {
		return this.getTimestamp() < other.getTimestamp();
	}

	beforeThanOrEqual(other: CalendarManager): boolean {
		return this.getTimestamp() <= other.getTimestamp();
	}

	between(start: CalendarManager, end: CalendarManager): boolean {
		return this.afterThanOrEqual(start) && this.beforeThanOrEqual(end);
	}

	min(other: CalendarManager): this | CalendarManager {
		return this.beforeThanOrEqual(other) ? this : other;
	}

	max(other: CalendarManager): this | CalendarManager {
		return this.afterThanOrEqual(other) ? this : other;
	}

	isWeekday(): boolean {
		return !this.isWeekend();
	}

	isWeekend(): boolean {
		return this.isFriday();
	}

	isSaturday(): boolean {
		return this.dayOfWeek() === Constants.Saturday;
	}

	isSunday(): boolean {
		return this.dayOfWeek() === Constants.Sunday;
	}

	isMonday(): boolean {
		return this.dayOfWeek() === Constants.Monday;
	}

	isTuesday(): boolean {
		return this.dayOfWeek() === Constants.Tuesday;
	}

	isWednesday(): boolean {
		return this.dayOfWeek() === Constants.Wednesday;
	}

	isThursday(): boolean {
		return this.dayOfWeek() === Constants.Thursday;
	}

	isFriday(): boolean {
		return this.dayOfWeek() === Constants.Friday;
	}

	isYesterday(): boolean {
		return this.dayNumber(this.getTimestamp()) === this.dayNumber(now()) - 1;
	}

	isToday(): boolean {
		return this.dayNumber(this.getTimestamp()) === this.dayNumber(now());
	}

	isTomorrow(): boolean {
		return this.dayNumber(this.getTimestamp()) === this.dayNumber(now()) + 1;
	}

	isFuture(): boolean {
		return this.getTimestamp() > now();
	}

	isPast(): boolean {
		return this.getTimestamp() < now();
	}

	isLeapYear(): boolean {
		return this.currentCalendar.isLeap(this.getYear());
	}

	/** Whether both instants fall on the same day in this instance's timezone. */
	isSameDay(other: CalendarManager): boolean {
		return this.dayNumber(this.getTimestamp()) === this.dayNumber(other.getTimestamp());
	}

	private dayNumber(timestamp: number): number {
		return Math.floor((timestamp + this.getTimezoneOffset()) / Constants.DayInSeconds);
	}
}

export default Comparison;
