import type CalendarManager from '../calendar/CalendarManager';
import Constants from '../Constants';
import runtime from '../runtime';
import type { DurationParts } from '../types';
import AdditionAndSubtraction from './AdditionAndSubtraction';

abstract class Difference extends AdditionAndSubtraction {
	abstract name(): string;
	abstract clone(): CalendarManager;

	/** Calendar-aware time elapsed since the given instance. */
	age(instance: CalendarManager): DurationParts {
		const birthday = instance.clone();
		birthday.name(this.name());

		const to = this.getDateTime();
		const from = birthday.getDateTime();

		let seconds = to.second - from.second;
		let minutes = to.minute - from.minute;
		let hours = to.hour - from.hour;
		let days = to.day - from.day;
		let months = to.month - from.month;
		let years = to.year - from.year;

		if (seconds < 0) {
			seconds += Constants.SecondsPerMinute;
			minutes -= 1;
		}

		if (minutes < 0) {
			minutes += Constants.MinutesPerHour;
			hours -= 1;
		}

		if (hours < 0) {
			hours += Constants.HoursPerDay;
			days -= 1;
		}

		if (days < 0) {
			const [year, month] = to.month === 1 ? [to.year - 1, Constants.MonthsPerYear] : [to.year, to.month - 1];

			months -= 1;
			// The previous month can be shorter than the day it is counted from.
			days = Math.max(0, days + this.currentCalendar.daysInMonth(year, month));
		}

		if (months < 0) {
			months += Constants.MonthsPerYear;
			years -= 1;
		}

		return { years, months, days, hours, minutes, seconds };
	}

	/** The whole difference expressed in each unit separately. */
	diff(instance: CalendarManager): DurationParts {
		const seconds = this.diffInSeconds(instance);
		const days = Math.floor(seconds / Constants.DayInSeconds);

		return {
			years: Math.floor(days / Constants.YearInDays),
			months: Math.floor(days / Constants.MonthInDays),
			days,
			hours: Math.floor(seconds / Constants.HourInSeconds),
			minutes: Math.floor(seconds / Constants.SecondsPerMinute),
			seconds,
		};
	}

	diffInSeconds(instance: CalendarManager): number {
		return Math.abs(this.getTimestamp() - instance.getTimestamp());
	}

	diffInMinutes(instance: CalendarManager): number {
		return Math.floor(this.diffInSeconds(instance) / Constants.SecondsPerMinute);
	}

	diffInHours(instance: CalendarManager): number {
		return Math.floor(this.diffInSeconds(instance) / Constants.HourInSeconds);
	}

	diffInDays(instance: CalendarManager): number {
		return Math.floor(this.diffInSeconds(instance) / Constants.DayInSeconds);
	}

	diffInMonths(instance: CalendarManager): number {
		return Math.floor(this.diffInSeconds(instance) / Constants.MonthInSeconds);
	}

	diffInYears(instance: CalendarManager): number {
		return Math.floor(this.diffInSeconds(instance) / Constants.YearInSeconds);
	}

	diffForHumans(instance: CalendarManager): string {
		const isBefore = this.getTimestamp() < instance.getTimestamp();
		const later = isBefore ? instance.clone() : this.clone();
		const earlier = isBefore ? this.clone() : instance.clone();

		later.name(this.name());
		earlier.name(this.name());

		const age = later.age(earlier);
		const trans = (key: string): string => runtime.localization.trans(`diff.${key}`);
		const units: [number, string][] = [
			[age.years, 'year'],
			[age.months, 'month'],
			[age.days, 'day'],
			[age.hours, 'hour'],
			[age.minutes, 'minute'],
			[age.seconds, 'second'],
		];
		const result = units.filter(([count]) => count > 0).map(([count, unit]) => `${count} ${trans(unit)}`);

		if (result.length === 0) {
			return trans('now');
		}

		const now = Math.floor(Date.now() / 1000);
		const isNow = [later, earlier].some((date) => Math.abs(now - date.getTimestamp()) < Constants.SecondsPerMinute);

		if (isNow) {
			result.push(trans(isBefore ? 'from_now' : 'ago'));
		} else {
			result.push(trans(isBefore ? 'after' : 'before'));
		}

		return result.join(' ');
	}
}

export default Difference;
