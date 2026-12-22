export const Tokens = {
	FULL_YEAR: 'yyyy',
	SHORT_YEAR: 'yy',
	FULL_MONTH_NAME: 'MMMM',
	SHORT_MONTH_NAME: 'MMM',
	FULL_MONTH: 'MM',
	SHORT_MONTH: 'M',
	SHORT_DAY_NAME: 'ddd',
	FULL_DAY_NAME: 'dddd',
	FULL_DAY: 'dd',
	SHORT_DAY: 'd',
	FULL_HOUR: 'HH',
	SHORT_HOUR: 'H',
	FULL_MINUTE: 'mm',
	SHORT_MINUTE: 'm',
	FULL_SECOND: 'ss',
	SHORT_SECOND: 's',
} as const;

/** Splits a pattern into runs of the same character. */
export const tokenize = (pattern: string): string[] => pattern.match(/([\s\S])\1*/g) ?? [];
