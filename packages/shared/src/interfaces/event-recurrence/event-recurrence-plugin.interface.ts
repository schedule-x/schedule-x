import { BackgroundEvent } from '../calendar/background-event'
import { CalendarEventInternal } from '../calendar/calendar-event.interface'
import PluginBase from '../plugin.interface'
import { EventId } from '../../types/event-id'
import EventsFacade from '../../utils/stateful/events-facade/events-facade.interface'

export interface EventRecurrencePlugin extends PluginBase<string> {
  isStartExcluded?(event: CalendarEventInternal | BackgroundEvent): boolean

  updateRecurrenceDND(
    eventId: EventId,
    oldEventStart: Temporal.ZonedDateTime | Temporal.PlainDate,
    newEventStart: Temporal.ZonedDateTime | Temporal.PlainDate
  ): void

  updateRecurrenceOnResize(
    eventId: EventId,
    oldEventEnd: Temporal.ZonedDateTime | Temporal.PlainDate,
    newEventEnd: Temporal.ZonedDateTime | Temporal.PlainDate
  ): void

  eventsFacade: EventsFacade
}
