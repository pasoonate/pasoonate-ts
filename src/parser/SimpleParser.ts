import runtime from '../runtime';
import { tokenize, Tokens } from '../tokens';
import Parser from './Parser';

const PATTERNS: Readonly<Record<string, string>> = {
	[Tokens.FULL_YEAR]: '(\\d{4})',
	[Tokens.SHORT_YEAR]: '(\\d{2})',
	[Tokens.FULL_MONTH_NAME]: '(\\D+)',
	[Tokens.SHORT_MONTH_NAME]: '(\\D+)',
	[Tokens.FULL_MONTH]: '(\\d{2})',
	[Tokens.SHORT_MONTH]: '(\\d{1,2})',
	[Tokens.FULL_DAY_NAME]: '(\\D+)',
	[Tokens.SHORT_DAY_NAME]: '(\\D+)',
	[Tokens.FULL_DAY]: '(\\d{2})',
	[Tokens.SHORT_DAY]: '(\\d{1,2})',
	[Tokens.FULL_HOUR]: '(\\d{2})',
	[Tokens.SHORT_HOUR]: '(\\d{1,2})',
	[Tokens.FULL_MINUTE]: '(\\d{2})',
	[Tokens.SHORT_MINUTE]: '(\\d{1,2})',
	[Tokens.FULL_SECOND]: '(\\d{2})',
	[Tokens.SHORT_SECOND]: '(\\d{1,2})',
};

class SimpleParser extends Parser {
	static readonly FULL_YEAR = Tokens.FULL_YEAR;
	static readonly SHORT_YEAR = Tokens.SHORT_YEAR;
	static readonly FULL_MONTH_NAME = Tokens.FULL_MONTH_NAME;
	static readonly SHORT_MONTH_NAME = Tokens.SHORT_MONTH_NAME;
	static readonly FULL_MONTH = Tokens.FULL_MONTH;
	static readonly SHORT_MONTH = Tokens.SHORT_MONTH;
	static readonly SHORT_DAY_NAME = Tokens.SHORT_DAY_NAME;
	static readonly FULL_DAY_NAME = Tokens.FULL_DAY_NAME;
	static readonly FULL_DAY = Tokens.FULL_DAY;
	static readonly SHORT_DAY = Tokens.SHORT_DAY;
	static readonly FULL_HOUR = Tokens.FULL_HOUR;
	static readonly SHORT_HOUR = Tokens.SHORT_HOUR;
	static readonly FULL_MINUTE = Tokens.FULL_MINUTE;
	static readonly SHORT_MINUTE = Tokens.SHORT_MINUTE;
	static readonly FULL_SECOND = Tokens.FULL_SECOND;
	static readonly SHORT_SECOND = Tokens.SHORT_SECOND;

	/** Translates the format to a regular expression and the tokens it captures. */
	translate(format: string): { pattern: string; sequence: string[] } {
		const sequence: string[] = [];
		const pattern = tokenize(format)
			.map((token) => {
				const tokenPattern = PATTERNS[token];

				if (tokenPattern === undefined) {
					return token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
				}

				sequence.push(token);

				return tokenPattern;
			})
			.join('');

		return { pattern, sequence };
	}

	/** Captured text by token, empty when the text does not match. */
	match(pattern: string, text: string, sequence: string[]): Record<string, string> {
		const matches = new RegExp(pattern).exec(text);
		const components: Record<string, string> = {};

		if (matches) {
			sequence.forEach((token, index) => {
				components[token] = matches[index + 1] ?? '';
			});
		}

		return components;
	}

	parse(format: string, text: string): void {
		const calendar = this.calendar;

		if (calendar === null) {
			return;
		}

		const { pattern, sequence } = this.translate(format);
		const dateTime = calendar.getDateTime();

		for (const [token, value] of Object.entries(this.match(pattern, text, sequence))) {
			switch (token) {
				case Tokens.FULL_YEAR:
					dateTime.year = Number(value);
					break;
				case Tokens.SHORT_YEAR: {
					const now = calendar.clone().setTimestamp(Math.floor(Date.now() / 1000));
					now.name(calendar.name());
					dateTime.year = Math.floor(now.getYear() / 100) * 100 + Number(value);
					break;
				}
				case Tokens.FULL_MONTH:
				case Tokens.SHORT_MONTH:
					dateTime.month = Number(value);
					break;
				case Tokens.FULL_MONTH_NAME:
					dateTime.month = this.monthByName('month_name', value) ?? dateTime.month;
					break;
				case Tokens.SHORT_MONTH_NAME:
					dateTime.month = this.monthByName('short_month_name', value) ?? dateTime.month;
					break;
				case Tokens.FULL_DAY:
				case Tokens.SHORT_DAY:
					dateTime.day = Number(value);
					break;
				case Tokens.FULL_HOUR:
				case Tokens.SHORT_HOUR:
					dateTime.hour = Number(value);
					break;
				case Tokens.FULL_MINUTE:
				case Tokens.SHORT_MINUTE:
					dateTime.minute = Number(value);
					break;
				case Tokens.FULL_SECOND:
				case Tokens.SHORT_SECOND:
					dateTime.second = Number(value);
					break;
			}
		}

		calendar.setDateTime(dateTime.year, dateTime.month, dateTime.day, dateTime.hour, dateTime.minute, dateTime.second);
	}

	private monthByName(group: string, name: string): number | undefined {
		const { localization } = runtime;
		const names = localization.hasTransKey(`${this.calendar?.name()}.${group}`, localization.getLocale());

		if (typeof names !== 'object') {
			return undefined;
		}

		const month = Object.keys(names).find((key) => names[key] === name);

		return month === undefined ? undefined : Number(month);
	}
}

export default SimpleParser;
