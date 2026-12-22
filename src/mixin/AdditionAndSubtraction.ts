import Constants from '../Constants';
import Base from './Base';

abstract class AdditionAndSubtraction extends Base {
	addYear(count: number): this {
		return this.shiftMonths(count * Constants.MonthsPerYear);
	}

	addMonth(count: number): this {
		return this.shiftMonths(count);
	}

	addDay(count: number): this {
		return this.addSecond(count * Constants.DayInSeconds);
	}

	addHour(count: number): this {
		return this.addSecond(count * Constants.HourInSeconds);
	}

	addMinute(count: number): this {
		return this.addSecond(count * Constants.SecondsPerMinute);
	}

	addSecond(count: number): this {
		this._timestamp += count;

		return this;
	}

	subYear(count: number): this {
		return this.addYear(-count);
	}

	subMonth(count: number): this {
		return this.addMonth(-count);
	}

	subDay(count: number): this {
		return this.addDay(-count);
	}

	subHour(count: number): this {
		return this.addHour(-count);
	}

	subMinute(count: number): this {
		return this.addMinute(-count);
	}

	subSecond(count: number): this {
		return this.addSecond(-count);
	}

	/** Moves by whole months, keeping the day inside the resulting month. */
	private shiftMonths(count: number): this {
		const date = this.getDateTime();
		const totalMonths = date.year * Constants.MonthsPerYear + (date.month - 1) + count;
		const year = Math.floor(totalMonths / Constants.MonthsPerYear);
		const month = totalMonths - year * Constants.MonthsPerYear + 1;
		const day = Math.min(date.day, this.currentCalendar.daysInMonth(year, month));

		return this.setDateTime(year, month, day, date.hour, date.minute, date.second);
	}
}

export default AdditionAndSubtraction;
