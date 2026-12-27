import 'temporal-polyfill/global'
import {
  describe,
  it,
  expect,
} from '@schedule-x/shared/src/utils/stateless/testing/unit/unit-testing-library.impl'
import { __createAppWithViews__ } from '@schedule-x/calendar/src/utils/stateless/testing/__create-app-with-views__'
import {
  createEventRecurrencePlugin,
  createEventsServicePlugin,
} from '../index'

describe('EXDATE matching the start of a series', () => {
  const start = Temporal.PlainDate.from('2025-06-16')
  const event = {
    id: '1',
    start,
    end: start,
    rrule: 'FREQ=DAILY;COUNT=3',
    exdate: ['20250616', '20250618'],
  }

  it('keeps the series for range changes without rendering the excluded start', () => {
    const recurrence = createEventRecurrencePlugin()
    const service = createEventsServicePlugin()
    const $app = __createAppWithViews__({
      plugins: [recurrence, service],
      selectedDate: start,
      events: [event],
      backgroundEvents: [
        {
          start,
          end: start,
          style: {},
          rrule: event.rrule,
          exdate: event.exdate,
        },
      ],
    })
    recurrence.beforeRender!($app)
    service.beforeRender!($app)

    const { listForView, backgroundEventsForView } = $app.calendarEvents
    const checkOccurrences = () => {
      expect(listForView.value.map((e) => e.start.day)).toEqual([17])
      expect(backgroundEventsForView.value.map((e) => e.start.day)).toEqual([
        17,
      ])
      expect(service.getAll()).toHaveLength(1)
      expect(service.get(event.id)?.start.toString()).toBe('2025-06-16')
    }
    checkOccurrences()
    recurrence.onRangeUpdate!($app.calendarState.range.value!)
    checkOccurrences()
  })

  it('can still update a series with no visible occurrences', () => {
    const recurrence = createEventRecurrencePlugin()
    const service = createEventsServicePlugin()
    const $app = __createAppWithViews__({
      plugins: [recurrence, service],
      selectedDate: start,
    })
    recurrence.beforeRender!($app)
    service.beforeRender!($app)
    const { listForView } = $app.calendarEvents
    const single = { ...event, rrule: 'FREQ=DAILY;COUNT=1' }
    service.add(single)
    expect(listForView.value).toHaveLength(0)
    expect(service.get(event.id)?.exdate).toEqual(event.exdate)
    service.update({ ...single, exdate: [] })
    expect(listForView.value.map((e) => e.start.day)).toEqual([16])
  })
})
