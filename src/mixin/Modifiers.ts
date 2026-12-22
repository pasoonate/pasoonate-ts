import Constants from '../Constants';
import Comparison from './Comparison';

abstract class Modifiers extends Comparison {
	startOfDay(): this {
		return this.setTime(0, 0, 0);
	}

	endOfDay(): this {
		return this.setTime(23, 59, 59);
	}

	startOfMonth(): this {
		return this.setDay(1).startOfDay();
	}

	endOfMonth(): this {
		return this.setDay(this.currentCalendar.daysInMonth(this.getYear(), this.getMonth())).endOfDay();
	}

	startOfYear(): this {
		return this.setDate(this.getYear(), 1, 1).startOfDay();
	}

	endOfYear(): this {
		return this.setDate(this.getYear(), Constants.MonthsPerYear, 1).endOfMonth();
	}

	startOfWeek(): this {
		return this.subDay(this.dayOfWeek()).startOfDay();
	}

	endOfWeek(): this {
		return this.addDay(Constants.Friday - this.dayOfWeek()).endOfDay();
	}
}

export default Modifiers;
