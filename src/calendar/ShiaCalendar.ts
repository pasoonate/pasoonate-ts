import Constants from '../Constants';
import type { DateTimeParts } from '../types';
import Calendar from './Calendar';

const DAYS_IN_MONTH = [30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29];

/** Month lengths of the official calendar of Iran. */
const OFFICIAL_DAYS_IN_MONTH: Readonly<Record<number, readonly number[]>> = {
	1435: [29, 30, 29, 30, 29, 30, 29, 30, 30, 30, 29, 30],
	1436: [29, 30, 29, 29, 30, 29, 30, 29, 30, 29, 30, 30],
	1437: [29, 30, 30, 29, 30, 29, 29, 30, 29, 29, 30, 30],
	1438: [29, 30, 30, 30, 29, 30, 29, 29, 30, 29, 29, 30],
	1439: [29, 30, 30, 30, 30, 29, 30, 29, 29, 30, 29, 29],
	1440: [30, 29, 30, 30, 30, 29, 30, 30, 29, 29, 30, 29],
	1441: [29, 30, 29, 30, 30, 29, 30, 30, 29, 30, 29, 30],
	1442: [29, 29, 30, 29, 30, 29, 30, 30, 29, 30, 30, 29],
	1443: [29, 30, 30, 29, 29, 30, 29, 30, 30, 29, 30, 29],
	1444: [30, 30, 29, 30, 29, 29, 30, 29, 30, 29, 30, 29],
	1445: [30, 30, 30, 29, 30, 29, 29, 30, 29, 30, 29, 29],
	1446: [30, 30, 30, 29, 30, 30, 29, 30, 29, 29, 29, 30],
	1447: [29, 30, 30, 29, 30, 30, 30, 29, 30, 29, 29, 29],
	// The last months are a forecast until they are announced.
	1448: [30, 29, 30, 29, 30, 30, 30, 29, 30, 29, 30, 29],
};

/** Julian day of the first day of each year. */
const FIRST_DAY_OF_YEAR: Readonly<Record<number, number>> = {
	1435: 2456601.5,
	1436: 2456956.5,
	1437: 2457310.5,
	1438: 2457664.5,
	1439: 2458018.5,
	1440: 2458372.5,
	1441: 2458727.5,
	1442: 2459082.5,
	1443: 2459436.5,
	1444: 2459790.5,
	1445: 2460144.5,
	1446: 2460498.5,
	1447: 2460853.5,
	1448: 2461207.5,
	1449: 2461562.5,
};

const FIRST_YEAR = 1435;
const LAST_YEAR = 1449;

class ShiaCalendar extends Calendar {
	constructor() {
		super(Constants.Shia);
	}

	override dateToJulianDay(year: number, month: number, day: number, hour: number, minute: number, second: number): number {
		let dayOfYear = day;

		for (let m = 1; m < month; m++) {
			dayOfYear += this.daysInMonth(year, m);
		}

		return this.addTimeToJulianDay(this.julianDayFirstOfYear(year) + dayOfYear - 1, hour, minute, second);
	}

	override julianDayToDate(julianDay: number): DateTimeParts {
		const time = this.extractJulianDayTime(julianDay);

		julianDay = this.julianDayWithoutTime(julianDay);

		// The arithmetic year can be off by one around the first day of the year.
		let year = Math.floor((((julianDay - Constants.ShiaEpoch) * 30) + 10646) / 10631);

		while (julianDay < this.julianDayFirstOfYear(year)) {
			year--;
		}

		while (julianDay >= this.julianDayFirstOfYear(year + 1)) {
			year++;
		}

		let month = 1;
		let day = julianDay - this.julianDayFirstOfYear(year) + 1;

		while (day > this.daysInMonth(year, month)) {
			day -= this.daysInMonth(year, month);
			month++;
		}

		return { year, month, day, ...time };
	}

	override daysInMonth(year: number, month: number): number {
		if (month < 1 || month > 12) {
			throw new RangeError(`Month ${month} is out of range`);
		}

		return (OFFICIAL_DAYS_IN_MONTH[year] ?? DAYS_IN_MONTH)[month - 1]!;
	}

	/** Years outside the table are counted from its nearest end as 354 days each. */
	julianDayFirstOfYear(year: number): number {
		const nearest = Math.min(Math.max(year, FIRST_YEAR), LAST_YEAR);

		return FIRST_DAY_OF_YEAR[nearest]! + (year - nearest) * Constants.DaysOfShiaYear;
	}

	override isLeap(year: number): boolean {
		return (((year * 11) + 14) % 30) < 11;
	}
}

export default ShiaCalendar;
