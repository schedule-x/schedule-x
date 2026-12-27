import { useEffect, useState } from 'preact/hooks'
import { Agenda } from '../types/month-agenda'
import { positionEventsInAgenda } from '../utils/stateless/position-events-in-agenda'
import { sortEventsByStartAndEnd } from '../../../utils/stateless/events/sort-by-start-date'
import { CalendarEventInternal } from '@schedule-x/shared/src/interfaces/calendar/calendar-event.interface'
import CalendarAppSingleton from '@schedule-x/shared/src/interfaces/calendar/calendar-app-singleton'
import TimeUnits from '@schedule-x/shared/src/utils/stateful/time-units/time-units.interface'

type CreateGridFn = (
  date: Temporal.ZonedDateTime,
  timeUnitsImpl: TimeUnits
) => Agenda

export function useAgenda(
  $app: CalendarAppSingleton,
  createGrid: CreateGridFn,
  sortEvents: (
    a: CalendarEventInternal,
    b: CalendarEventInternal
  ) => number = sortEventsByStartAndEnd
): Agenda {
  const getAgenda = () => {
    const filteredEvents = $app.calendarEvents.filterPredicate.value
      ? $app.calendarEvents.listForView.value.filter(
          $app.calendarEvents.filterPredicate.value
        )
      : $app.calendarEvents.listForView.value

    return positionEventsInAgenda(
      createGrid(
        $app.datePickerState.selectedDate.value.toZonedDateTime(
          $app.config.timezone.value
        ),
        $app.timeUnitsImpl
      ),
      filteredEvents.sort(sortEvents)
    )
  }

  const [agenda, setAgenda] = useState<Agenda>(getAgenda())

  useEffect(() => {
    setAgenda(getAgenda())
  }, [
    $app.datePickerState.selectedDate.value,
    $app.calendarEvents.listForView.value,
    $app.calendarEvents.filterPredicate.value,
  ])

  return agenda
}
