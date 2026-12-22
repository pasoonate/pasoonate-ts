import { describe, expect, test } from 'vitest';
import Pasoonate, { type Calendar, GregorianCalendar, IslamicCalendar, JalaliCalendar, ShiaCalendar } from '../src';

const make = () => Pasoonate.make(1600000000, 0);
const pattern = 'yyyy/MM/dd';

const yearBoundaries: [string, string][] = [
	['1210/01/01', '1831/03/21'],
	['1309/12/30', '1931/03/21'],
	['1310/01/01', '1931/03/22'],
	['1342/01/01', '1963/03/21'],
	['1342/03/15', '1963/06/05'],
	['1342/12/30', '1964/03/20'],
	['1343/01/01', '1964/03/21'],
	['1375/12/30', '1997/03/20'],
	['1376/01/01', '1997/03/21'],
	['1376/12/29', '1998/03/20'],
	['1377/01/01', '1998/03/21'],
	['1403/12/30', '2025/03/20'],
	['1404/01/01', '2025/03/21'],
	['1408/01/01', '2029/03/20'],
	['1408/12/30', '2030/03/20'],
	['1409/01/01', '2030/03/21'],
	['1409/07/01', '2030/09/23'],
	['1409/12/29', '2031/03/20'],
	['1410/01/01', '2031/03/21'],
	['1441/12/30', '2063/03/20'],
	['1442/01/01', '2063/03/21'],
];

test.each(yearBoundaries)('jalali %s is gregorian %s', (jalali, gregorian) => {
	expect(make().gregorian().parse(pattern, gregorian).jalali().format(pattern)).toBe(jalali);
	expect(make().jalali().parse(pattern, jalali).gregorian().format(pattern)).toBe(gregorian);
});

test.each<[string, Calendar, number, number]>([
	['gregorian', new GregorianCalendar(), 1800, 2200],
	['jalali', new JalaliCalendar(), 1100, 1600],
	['islamic', new IslamicCalendar(), 1300, 1500],
	['shia', new ShiaCalendar(), 1300, 1500],
])('every %s day follows the previous one', (_name, calendar, from, to) => {
	const errors: string[] = [];
	let julianDay = calendar.dateToJulianDay(from, 1, 1, 12, 0, 0);

	for (let year = from; year < to; year++) {
		for (let month = 1; month <= 12; month++) {
			for (let day = 1; day <= calendar.daysInMonth(year, month); day++, julianDay++) {
				const date = calendar.julianDayToDate(julianDay);

				if (date.year !== year || date.month !== month || date.day !== day || calendar.dateToJulianDay(year, month, day, 12, 0, 0) !== julianDay) {
					errors.push(`${year}/${month}/${day}`);
				}
			}
		}
	}

	expect(errors).toEqual([]);
});

test('jalali leap years', () => {
	const isLeap = (year: number) => make().jalali().setDate(year, 1, 1).isLeapYear();

	expect([1309, 1342, 1375, 1399, 1403, 1408, 1412].every(isLeap)).toBe(true);
	expect([1308, 1341, 1376, 1400, 1404, 1409].some(isLeap)).toBe(false);
});

describe('shia dates of the official calendar', () => {
	test.each([
		['1397/12/17', '1440/07/01'],
		['1398/01/20', '1440/08/03'],
		['1398/02/17', '1440/09/01'],
		['1398/03/15', '1440/10/01'],
		['1398/04/13', '1440/11/01'],
		['1398/05/21', '1440/12/10'],
		['1400/05/19', '1443/01/01'],
		['1401/01/14', '1443/09/01'],
		['1401/02/13', '1443/10/01'],
		['1401/04/19', '1443/12/10'],
		['1401/05/30', '1444/01/23'],
		['1403/06/14', '1446/02/30'],
		['1406/01/19', '1448/11/01'],
		['1406/02/18', '1448/12/01'],
	])('jalali %s is shia %s', (jalali, shia) => {
		expect(make().jalali().parse(pattern, jalali).shia().format(pattern)).toBe(shia);
		expect(make().shia().parse(pattern, shia).jalali().format(pattern)).toBe(jalali);
	});

	test('a day past the end of the year moves to the next year', () => {
		expect(make().shia().setDate(1443, 12, 30).format(pattern)).toBe('1444/01/01');
	});
});

test('months out of range are rejected', () => {
	expect(() => new JalaliCalendar().daysInMonth(1400, 13)).toThrow(RangeError);
});
