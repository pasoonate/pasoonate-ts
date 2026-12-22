import CalendarManager from './calendar/CalendarManager';
import Constants from './Constants';
import DateFormat from './formatter/DateFormat';
import SimpleDateFormat from './formatter/SimpleDateFormat';
import en from './lang/en';
import fa from './lang/fa';
import type Localization from './Localization';
import Parser from './parser/Parser';
import SimpleParser from './parser/SimpleParser';
import runtime from './runtime';

runtime.formatter = new SimpleDateFormat();
runtime.parser = new SimpleParser();
runtime.localization.setLang('fa', fa);
runtime.localization.setLang('en', en);

class PasoonateFacade {
	static get localization(): Localization {
		return runtime.localization;
	}

	static get formatter(): DateFormat {
		return runtime.formatter;
	}

	static get parser(): Parser {
		return runtime.parser;
	}

	/**
	 * @param timestamp Unix timestamp in seconds, now by default
	 * @param timezoneOffset offset from UTC in seconds, the local one by default
	 */
	static make(timestamp?: number | null, timezoneOffset?: number | null): CalendarManager {
		return new CalendarManager(timestamp, timezoneOffset);
	}

	static trans(key: string, locale?: string | null): string {
		return runtime.localization.trans(key, locale);
	}

	static setLocale(locale?: string | null): void {
		runtime.localization.setLocale(locale);
	}

	static getLocale(): string {
		return runtime.localization.getLocale();
	}

	static isLocale(locale: string): boolean {
		return runtime.localization.isLocale(locale);
	}

	/** Used by instances made afterwards. Without a formatter, restores the default one. */
	static setFormatter(formatter?: DateFormat | null): void {
		runtime.formatter = formatter instanceof DateFormat ? formatter : new SimpleDateFormat();
	}

	/** Used by instances made afterwards. Without a parser, restores the default one. */
	static setParser(parser?: Parser | null): void {
		runtime.parser = parser instanceof Parser ? parser : new SimpleParser();
	}

	static clone(instance: CalendarManager): CalendarManager {
		return PasoonateFacade.make(instance.getTimestamp(), instance.getTimezoneOffset());
	}
}

const Pasoonate = Object.assign(PasoonateFacade, Constants);

export default Pasoonate;
