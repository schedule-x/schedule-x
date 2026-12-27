import CalendarEventExternal, {
  CalendarEventInternal,
} from '@schedule-x/shared/src/interfaces/calendar/calendar-event.interface'
import CalendarEvents, {
  EventsFilterPredicate,
} from '@schedule-x/shared/src/interfaces/calendar/calendar-events.interface'
import { computed, signal } from '@preact/signals'
import CalendarConfigInternal from '@schedule-x/shared/src/interfaces/calendar/calendar-config'
import { externalEventToInternal } from '@schedule-x/shared/src/utils/stateless/calendar/external-event-to-internal'
import { BackgroundEvent } from '@schedule-x/shared/src/interfaces/calendar/background-event'

export const createCalendarEventsImpl = (
  events: CalendarEventExternal[],
  backgroundEvents: BackgroundEvent[],
  config: CalendarConfigInternal
): CalendarEvents => {
  const list = signal<CalendarEventInternal[]>(
    events.map((event) => {
      return externalEventToInternal(event, config)
    })
  )

  const filterPredicate = signal<EventsFilterPredicate | undefined>(undefined)

  const forView = <T extends CalendarEventInternal | BackgroundEvent>(
    events: T[]
  ) => {
    const isExcluded = config.plugins.eventRecurrence?.isStartExcluded
    return isExcluded ? events.filter((event) => !isExcluded(event)) : events
  }

  const calendarEvents: CalendarEvents = {
    list,
    filterPredicate,
    backgroundEvents: signal(backgroundEvents),
    listForView: computed(() => forView(calendarEvents.list.value)),
    backgroundEventsForView: computed(() =>
      forView(calendarEvents.backgroundEvents.value)
    ),
  }

  return calendarEvents
}
