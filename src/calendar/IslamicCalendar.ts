import Constants from '../Constants';
import type { DateTimeParts } from '../types';
import Calendar from './Calendar';

class IslamicCalendar extends Calendar {
	constructor() {
		super(Constants.Islamic);
	}

	override dateToJulianDay(year: number, month: number, day: number, hour: number, minute: number, second: number): number {
		let julianDay = day;

		julianDay += Math.ceil((month - 1) * 29.5);
		julianDay += (year - 1) * 354;
		julianDay += Math.floor(((11 * year) + 3) / 30);
		julianDay += Constants.IslamicEpoch - 1;

		return this.addTimeToJulianDay(julianDay, hour, minute, second);
	}

	override julianDayToDate(julianDay: number): DateTimeParts {
		const time = this.extractJulianDayTime(julianDay);

		julianDay = this.julianDayWithoutTime(julianDay);
		julianDay = Math.floor(julianDay) + 0.5;

		const year = Math.floor((((julianDay - Constants.IslamicEpoch) * 30) + 10646) / 10631);
		const month = Math.min(12, Math.ceil((julianDay - (29 + this.julianDayWithoutTime(this.dateToJulianDay(year, 1, 1, time.hour, time.minute, time.second)))) / 29.5) + 1);
		const day = (julianDay - this.julianDayWithoutTime(this.dateToJulianDay(year, month, 1, time.hour, time.minute, time.second))) + 1;

		return { year, month, day, ...time };
	}

	override daysInMonth(year: number, month: number): number {
		const daysInMonth = [30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29];

		if (month < 1 || month > 12) {
			throw new RangeError(`Month ${month} is out of range`);
		}

		if (year && this.isLeap(year) && month === 12) {
			return 30;
		}

		return daysInMonth[month - 1]!;
	}

	override isLeap(year: number): boolean {
		return (((year * 11) + 14) % 30) < 11;
	}
}

export default IslamicCalendar;
