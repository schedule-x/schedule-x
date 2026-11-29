import 'temporal-polyfill/global'
import {
  describe,
  it,
  expect,
} from '@schedule-x/shared/src/utils/stateless/testing/unit/unit-testing-library.impl'
import { CalendarApp, createCalendar, viewWeek, WeekDay } from '../index'

describe('The public exports of @schedule-x/calendar', () => {
  it('should export the WeekDay enum as a runtime value', () => {
    expect(WeekDay.MONDAY).toBe(1)
    expect(WeekDay.SUNDAY).toBe(7)
  })

  it('should accept WeekDay as firstDayOfWeek', () => {
    const calendar = createCalendar({
      views: [viewWeek],
      firstDayOfWeek: WeekDay.SUNDAY,
    })

    expect(calendar).toBeInstanceOf(CalendarApp)
  })

  it('should keep accepting a plain number as firstDayOfWeek', () => {
    const calendar = createCalendar({
      views: [viewWeek],
      firstDayOfWeek: 7,
    })

    expect(calendar).toBeInstanceOf(CalendarApp)
  })
})
