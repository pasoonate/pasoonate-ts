import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import Pasoonate, { DateFormat } from '../src';

const make = () => Pasoonate.make(1600000000, 0);
const pattern = 'yyyy/MM/dd HH:mm:ss';
const jalali = (dateTime: string) => make().jalali(dateTime);

afterEach(() => {
	vi.useRealTimers();
	Pasoonate.setLocale('fa');
	Pasoonate.setFormatter();
	Pasoonate.setParser();
});

test('zero is a valid timestamp and timezone offset', () => {
	const date = Pasoonate.make(0, 0);

	expect([date.getTimestamp(), date.getTimezoneOffset()]).toEqual([0, 0]);
	expect(date.gregorian().format(pattern)).toBe('1970/01/01 00:00:00');
});

test('timezone offset applies to local but not UTC getters', () => {
	const date = Pasoonate.make(0, 12600).gregorian();

	expect(date.getTime()).toEqual({ hour: 3, minute: 30, second: 0 });
	expect(date.getUTCTime()).toEqual({ hour: 0, minute: 0, second: 0 });
});

test('a calendar has to be selected first', () => {
	expect(make().name()).toBe('');
	expect(() => make().getYear()).toThrow(/No calendar is selected/);
});

describe('arithmetic', () => {
	test.each([
		['1405-01-31', 'subMonth', 1, '1404/12/29'],
		['1404-01-31', 'subMonth', 1, '1403/12/30'],
		['1406-02-31', 'subMonth', 14, '1404/12/29'],
		['1405-05-15', 'subMonth', 12, '1404/05/15'],
		['1399-01-31', 'addMonth', 11, '1399/12/30'],
		['1405-05-15', 'addMonth', 8, '1406/01/15'],
		['1405-01-31', 'addMonth', -2, '1404/11/30'],
		['1403-12-30', 'subYear', 1, '1402/12/29'],
		['1403-12-30', 'subYear', 4, '1399/12/30'],
		['1403-12-30', 'addYear', 1, '1404/12/29'],
		['1403-12-30', 'addDay', 1, '1404/01/01'],
	] as const)('%s %s %i is %s', (from, method, count, expected) => {
		expect(jalali(`${from} 00:00:00`)[method](count).format('yyyy/MM/dd')).toBe(expected);
	});
});

test.each([
	['startOfDay', '1399/01/15 00:00:00'],
	['endOfDay', '1399/01/15 23:59:59'],
	['startOfWeek', '1399/01/09 00:00:00'],
	['endOfWeek', '1399/01/15 23:59:59'],
	['startOfMonth', '1399/01/01 00:00:00'],
	['endOfMonth', '1399/01/31 23:59:59'],
	['startOfYear', '1399/01/01 00:00:00'],
	['endOfYear', '1399/12/30 23:59:59'],
] as const)('%s', (method, expected) => {
	expect(jalali('1399-01-15 11:22:00')[method]().format(pattern)).toBe(expected);
});

test('endOfYear from the 31st stays in the year', () => {
	expect(jalali('1400-01-31 00:00:00').endOfYear().format('yyyy/MM/dd')).toBe('1400/12/29');
});

describe('formatting and parsing', () => {
	test('names follow the locale', () => {
		const date = jalali('1400-08-03 13:21:00');

		expect(date.format('dddd, dd MMMM yyyy - H:m')).toBe('دوشنبه, 03 آبان 1400 - 13:21');
		expect(date.format('dddd ddd MMMM', 'en')).toBe('Monday Mon Aban');
		Pasoonate.setLocale('en');
		expect(date.gregorian().format('dddd dd MMM yy')).toBe('Monday 25 Oct 21');
	});

	test('month names', () => {
		expect(make().jalali().parse('dd MMMM yyyy', '10 مهر 1400').format('yyyy-MM-dd')).toBe('1400-07-10');
		Pasoonate.setLocale('en');
		expect(make().gregorian().parse('dd MMM yyyy', '05 Feb 2021').format('yyyy-MM-dd')).toBe('2021-02-05');
	});

	test('short year uses the current century of the calendar', () => {
		vi.useFakeTimers({ now: new Date('2025-06-01T00:00:00Z') });
		expect(make().jalali().parse('yy/MM/dd', '04/01/02').getDate()).toEqual({ year: 1404, month: 1, day: 2 });
	});

	test('literals are not read as a regular expression', () => {
		expect(make().jalali().parse('yyyy.MM.dd', '1400-01-02').getYear()).toBe(1399);
		expect(make().jalali().parse('(yyyy)', '(1400)').getYear()).toBe(1400);
	});

	test('the formatter can be replaced and restored', () => {
		Pasoonate.setFormatter(new DateFormat());
		expect(jalali('1400-01-02 03:04:05').format(pattern)).toBe('1400-1-2 3:4:5');
		Pasoonate.setFormatter();
		expect(jalali('1400-01-02 03:04:05').format(pattern)).toBe('1400/01/02 03:04:05');
	});
});

describe('relative to now', () => {
	const now = Date.UTC(2025, 0, 10, 23, 0, 0) / 1000;
	const at = (seconds: number, offset = 0) => Pasoonate.make(now + seconds, offset).jalali();

	beforeEach(() => {
		vi.useFakeTimers({ now: now * 1000 });
	});

	test('days are calendar days', () => {
		expect([at(0).isToday(), at(-22 * 3600).isToday(), at(3600).isToday()]).toEqual([true, true, false]);
		expect([at(3600).isTomorrow(), at(26 * 3600).isTomorrow()]).toEqual([true, false]);
		expect([at(-24 * 3600).isYesterday(), at(0).isYesterday()]).toEqual([true, false]);
		// It is already the 11th in this timezone.
		expect(at(-22 * 3600, 3600).isToday()).toBe(false);
		expect([at(0).isSameDay(at(-3600)), at(0).isSameDay(at(3600))]).toEqual([true, false]);
	});

	test('future and past', () => {
		expect([at(1).isFuture(), at(0).isFuture(), at(-1).isFuture()]).toEqual([true, false, false]);
		expect([at(1).isPast(), at(0).isPast(), at(-1).isPast()]).toEqual([false, false, true]);
	});

	test('the selected calendar is kept', () => {
		const date = at(0);
		date.isToday();
		expect(date.name()).toBe('jalali');
	});

	test('diffForHumans', () => {
		expect(at(-86400).diffForHumans(at(0))).toBe('1 روز از اکنون');
		expect(at(0).diffForHumans(at(-86400))).toBe('1 روز پیش');
		expect(at(0).diffForHumans(at(0))).toBe('اکنون');
		Pasoonate.setLocale('en');
		expect(jalali('1400-03-01 00:00:00').diffForHumans(jalali('1400-01-01 00:00:00'))).toBe('2 month before');
	});
});

describe('difference', () => {
	const age = (from: string, to: string) => {
		const { years, months, days } = jalali(`${to} 00:00:00`).age(jalali(`${from} 00:00:00`));

		return [years, months, days];
	};

	test('age', () => {
		expect(age('1370-03-10', '1400-05-15')).toEqual([30, 2, 5]);
		expect(age('1399-05-20', '1400-01-05')).toEqual([0, 7, 15]);
		expect(age('1404-06-31', '1405-01-01')).toEqual([0, 6, 0]);
	});

	test('diff gives totals', () => {
		expect(make().gregorian().addDay(2).diff(make())).toEqual({ years: 0, months: 0, days: 2, hours: 48, minutes: 2880, seconds: 172800 });
	});
});
