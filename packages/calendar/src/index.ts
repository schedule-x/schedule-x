import { createCalendar } from './factory'
import { viewWeek, createViewWeek } from './views/week'
import { viewMonthGrid, createViewMonthGrid } from './views/month-grid'
import { viewDay, createViewDay } from './views/day'
import { viewMonthAgenda, createViewMonthAgenda } from './views/month-agenda'
import { viewWeekAgenda, createViewWeekAgenda } from './views/week-agenda'
import { viewList, createViewList } from './views/list'
import { viewYearGrid, createViewYearGrid } from './views/year-grid'
import type { BackgroundEvent } from '@schedule-x/shared/src/interfaces/calendar/background-event'
import type { CalendarType } from '@schedule-x/shared/src/interfaces/calendar/calendar-config'
import type { DayBoundariesExternal } from '@schedule-x/shared/src/types/calendar/day-boundaries'
import type { WeekOptions } from '@schedule-x/shared/src/interfaces/calendar/calendar-config'
import type { MonthGridOptions } from '@schedule-x/shared/src/interfaces/calendar/calendar-config'
import type { YearGridOptions } from '@schedule-x/shared/src/interfaces/calendar/calendar-config'
import {
  CalendarConfigExternal as CalendarConfig,
  CustomComponentFn,
} from '@schedule-x/shared/src/interfaces/calendar/calendar-config'
import {
  CalendarEvent,
  toDateString,
  toTimeString,
  toDateTimeString,
  toJSDate,
  PluginBase,
} from '@schedule-x/shared/src'
import CalendarApp from './calendar.app'
import { createPreactView } from './utils/stateful/preact-view/preact-view'
import {
  setRangeForWeek,
  setRangeForMonth,
  setRangeForDay,
  setRangeForYear,
} from './utils/stateless/time/range/set-range'
import { externalEventToInternal } from '@schedule-x/shared/src/utils/stateless/calendar/external-event-to-internal'
import TimeGridDay from './components/week-grid/time-grid-day'
import TimeAxis from './components/week-grid/time-axis'
import DateGridDay from './components/week-grid/date-grid-day'
import { Week } from './types/week'
import { sortEventsForWeekView } from './utils/stateless/events/sort-events-for-week'
import {
  sortEventsForMonthGrid,
  sortEventsByStartAndEnd,
} from './utils/stateless/events/sort-by-start-date'
import { AppContext } from './utils/stateful/app-context'
import { WeekDay } from '@schedule-x/shared/src/enums/time/week-day.enum'

export type {
  CalendarConfig,
  CustomComponentFn,
  CalendarEvent,
  CalendarEvent as CalendarEventExternal,
  BackgroundEvent,
  CalendarType,
  DayBoundariesExternal,
  WeekOptions,
  MonthGridOptions,
  YearGridOptions,
  PluginBase,
  Week,
}

export {
  createCalendar,
  viewWeek,
  viewMonthGrid,
  viewDay,
  viewMonthAgenda,
  viewWeekAgenda,
  viewList,
  viewYearGrid,
  CalendarApp,
  toDateString,
  toTimeString,
  toDateTimeString,
  toJSDate,
  createPreactView,
  setRangeForDay,
  setRangeForWeek,
  setRangeForMonth,
  setRangeForYear,
  externalEventToInternal,
  createViewWeek,
  createViewMonthGrid,
  createViewDay,
  createViewMonthAgenda,
  createViewWeekAgenda,
  createViewList,
  createViewYearGrid,
  TimeGridDay,
  TimeAxis,
  DateGridDay,
  sortEventsForWeekView,
  sortEventsForMonthGrid,
  sortEventsByStartAndEnd,
  AppContext,
  WeekDay,
}
