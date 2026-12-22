import type DateFormat from './formatter/DateFormat';
import Localization from './Localization';
import type Parser from './parser/Parser';

interface Runtime {
	localization: Localization;
	formatter: DateFormat;
	parser: Parser;
}

/**
 * State behind the static Pasoonate API. It lives in its own module so the
 * calendars, formatters and parsers can use it without importing Pasoonate.
 * Pasoonate.ts sets the formatter and the parser.
 */
const runtime = { localization: new Localization() } as Runtime;

export default runtime;
