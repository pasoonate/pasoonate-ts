import runtime from '../runtime';
import { tokenize, Tokens } from '../tokens';
import DateFormat from './DateFormat';

const pad = (value: number): string => (value > 9 ? String(value) : `0${value}`);

class SimpleDateFormat extends DateFormat {
	override format(pattern: string, locale?: string | null): string {
		return this.compile(pattern, locale);
	}

	compile(pattern: string, locale?: string | null): string {
		const calendar = this.getCalendar();

		if (calendar === null) {
			return '';
		}

		const date = calendar.getDateTime();
		const trans = (group: string, key: number): string =>
			runtime.localization.trans(`${calendar.name()}.${group}.${key}`, locale);

		return tokenize(String(pattern))
			.map((token) => {
				switch (token) {
					case Tokens.FULL_YEAR:
						return String(date.year);
					case Tokens.SHORT_YEAR:
						return String(date.year).slice(-2);
					case Tokens.FULL_MONTH_NAME:
						return trans('month_name', date.month);
					case Tokens.SHORT_MONTH_NAME:
						return trans('short_month_name', date.month);
					case Tokens.FULL_MONTH:
						return pad(date.month);
					case Tokens.SHORT_MONTH:
						return String(date.month);
					case Tokens.FULL_DAY_NAME:
						return trans('day_name', calendar.dayOfWeek());
					case Tokens.SHORT_DAY_NAME:
						return trans('short_day_name', calendar.dayOfWeek());
					case Tokens.FULL_DAY:
						return pad(date.day);
					case Tokens.SHORT_DAY:
						return String(date.day);
					case Tokens.FULL_HOUR:
						return pad(date.hour);
					case Tokens.SHORT_HOUR:
						return String(date.hour);
					case Tokens.FULL_MINUTE:
						return pad(date.minute);
					case Tokens.SHORT_MINUTE:
						return String(date.minute);
					case Tokens.FULL_SECOND:
						return pad(date.second);
					case Tokens.SHORT_SECOND:
						return String(date.second);
					default:
						return token;
				}
			})
			.join('');
	}
}

export default SimpleDateFormat;
