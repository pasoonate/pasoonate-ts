import type { Translations } from './types';

class Localization {
	private readonly _langs: Record<string, Translations> = {};
	private _locale = 'fa';

	setLang(name: string, trans: Translations): void {
		this._langs[name] = trans;
	}

	setLocale(locale?: string | null): void {
		this._locale = locale || this._locale;
	}

	getLocale(): string {
		return this._locale;
	}

	isLocale(locale: string): boolean {
		return this._locale === locale;
	}

	/** The translation or group of translations at the key, or false. */
	hasTransKey(key: string, locale: string): string | Translations | false {
		let result: string | Translations | undefined = this._langs[locale];

		for (const subKey of key.split('.')) {
			if (typeof result !== 'object') {
				return false;
			}

			result = result[subKey];
		}

		return result ?? false;
	}

	/** The translation at the key, or the key itself when there is none. */
	getTrans(key: string, locale: string): string {
		const result = this.hasTransKey(key, locale);

		return typeof result === 'string' && result ? result : key;
	}

	trans(key: string, locale?: string | null): string {
		return this.getTrans(key, locale || this._locale);
	}
}

export default Localization;
