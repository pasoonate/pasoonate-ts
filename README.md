# pasoonate-ts
Pasoonate is a TypeScript library that includes date-time methods and calendars.

Install with [npm](https://www.npmjs.com): ```npm install pasoonate-ts```

```ts
import Pasoonate from 'pasoonate-ts';
// const { Pasoonate } = require('pasoonate-ts');

const now = Pasoonate.make();
```

```ts
now.gregorian().format('yyyy-MM-dd'); //2019-04-19
```

```ts
let datetime = now.jalali('1398-02-01 20:00:00').gregorian().getDateTime();
```

## Available calendars

- Gregorian
- Jalali
- Islamic
- Shia


## Basic methods

- getTimestamp()
- getTimezoneOffset()
- getDateTime()
- getDate()
- getTime()
- getYear()
- getMonth()
- getDay()
- getHour()
- getMinute()
- getSecond()
- getUTCDateTime()
- getUTCDate()
- getUTCTime()
- getUTCYear()
- getUTCMonth()
- getUTCDay()
- getUTCHour()
- getUTCMinute()
- getUTCSecond()
- setTimestamp(timestampAsSeconds)
- setTimezoneOffset(offsetAsSeconds)
- setDateTime(year, month, day, hour, minute, second)
- setDate(year, month, day)
- setTime(hour, minute, second)
- setYear(year)
- setMonth(month)
- setDay(day)
- setHour(hour)
- setMinute(minute)
- setSecond(second)
- setUTCDateTime(year, month, day, hour, minute, second)
- setUTCDate(year, month, day)
- setUTCTime(hour, minute, second)
- setUTCYear(year)
- setUTCMonth(month)
- setUTCDay(day)
- setUTCHour(hour)
- setUTCMinute(minute)
- setUTCSecond(second)
- dayOfWeek() `from 0 saturday to 6 friday`
- dayOfYear()
- weekOfMonth()
- weekOfYear()

## Addition and Substraction Methods

### Add Year
```ts
today.jalali('1399-01-15 11:22:00').addYear(1).format('yyyy/MM/dd HH:mm:ss'); 
// 1400/01/15 11:22:00
```
### Add Month
```ts
today.jalali().addMonth(1).format('yyyy/MM/dd HH:mm:ss'); 
// 1400/02/15 11:22:00
```
### Add Day
```ts
today.jalali().addDay(3).format('yyyy/MM/dd HH:mm:ss'); 
// 1400/02/18 11:22:00
```
### Add Hour
```ts
today.jalali().addHour(4).format('yyyy/MM/dd HH:mm:ss'); 
// 1400/02/18 15:22:00
```
### Add Minute
```ts
today.jalali().addMinute(2).format('yyyy/MM/dd HH:mm:ss'); 
// 1400/02/18 15:24:00
```
### Add Second
```ts
today.jalali().addSecond(35).format('yyyy/MM/dd HH:mm:ss'); 
// 1400/02/18 15:24:35
```
### Sub Year
```ts
today.jalali().subYear(1).format('yyyy/MM/dd HH:mm:ss'); 
// 1399/02/18 15:24:35
```
### Sub Month
```ts
today.jalali().subMonth(1).format('yyyy/MM/dd HH:mm:ss'); 
// 1399/01/18 15:24:35
```
### Sub Day
```ts
today.jalali().subDay(3).format('yyyy/MM/dd HH:mm:ss'); 
// 1399/01/15 15:24:35
```
### Sub Hour
```ts
today.jalali().subHour(4).format('yyyy/MM/dd HH:mm:ss'); 
// 1399/01/15 11:24:35
```
### Sub Minute
```ts
today.jalali().subMinute(2).format('yyyy/MM/dd HH:mm:ss'); 
// 1399/01/15 11:22:35
```
### Sub Second
```ts
today.jalali().subSecond(35).format('yyyy/MM/dd HH:mm:ss'); 
// 1399/01/15 11:22:00
```

## Modifier Methods

### Start Of Day
Set time `00:00:00` of the day.
```ts
today.jalali('1399-01-15 11:22:00').startOfDay().format('yyyy/MM/dd HH:mm:ss'); 
// 1399/01/15 00:00:00
```
### End Of Day
Set time `23:59:59` of the day.

```ts
today.jalali('1399-01-15 11:22:00').endOfDay().format('yyyy/MM/dd HH:mm:ss'); 
// 1399/01/15 23:59:59
```
### Start Of Week
Sets the Saturday of the same week and set time as `00:00:00`.

```ts
today.jalali('1399-01-15 11:22:00').startOfWeek().format('yyyy/MM/dd HH:mm:ss'); 
// 1399/01/09 00:00:00
```
### End Of Week
Set the Friday of the same week and set time as `23:59:59`.

```ts
today.jalali('1399-01-15 11:22:00').endOfWeek().format('yyyy/MM/dd HH:mm:ss'); 
// 1399/01/15 23:59:59
```
### Start Of Month
Set day to 1 of the month and set time as `00:00:00`.

```ts
today.jalali('1399-01-15 11:22:00').startOfMonth().format('yyyy/MM/dd HH:mm:ss'); 
// 1399/01/01 00:00:00
```
### End Of Month
Set day to latest day of the month and set time as `23:59:59`.

```ts
today.jalali('1399-01-15 11:22:00').endOfMonth().format('yyyy/MM/dd HH:mm:ss'); 
// 1399/01/31 23:59:59
```
### Start Of Year
Sets the day and the month to 1 of the year and set time as `00:00:00`.

```ts
today.jalali('1399-01-15 11:22:00').startOfYear().format('yyyy/MM/dd HH:mm:ss'); 
// 1399/01/01 00:00:00
```
### End Of Year
Set day to latest day of the year and set time as `23:59:59`.

```ts
today.jalali('1399-01-15 11:22:00').endOfYear().format('yyyy/MM/dd HH:mm:ss'); 
// 1399/12/30 23:59:59
```

## Locales

`fa` is the default and `en` is included. Other locales can be added with `Pasoonate.localization.setLang(name, translations)`.

```ts
Pasoonate.make().jalali('1400-08-03 13:21:00').format('dddd dd MMMM', 'en');
// Monday 03 Aban

Pasoonate.setLocale('en');
```

## Shia calendar

Month lengths follow the official calendar of Iran for 1435 to 1448. Other years are approximate.

## Development

```bash
npm test
npm run typecheck
npm run build
```
