import ViewHeader from './header/view-header'
import CalendarAppSingleton from '@schedule-x/shared/src/interfaces/calendar/calendar-app-singleton'
import { AppContext } from '../utils/stateful/app-context'
import { useEffect, useRef, useState } from 'preact/hooks'
import { View } from '@schedule-x/shared/src/types/calendar/view'
import { randomStringId } from '@schedule-x/shared/src/utils/stateless/strings/random'
import { handleWindowResize } from '../utils/stateless/dom/handle-window-resize'
import useWrapperClasses from '../utils/stateful/hooks/use-wrapper-classes'
import useFetchEvents from '../utils/stateful/hooks/use-fetch-events'
import {
  destroyPlugins,
  initPlugins,
} from '../utils/stateless/plugins-lifecycle'
import { useSignalEffect } from '@preact/signals'
import { InternalViewName } from '@schedule-x/shared/src/enums/calendar/internal-view.enum'

type props = {
  $app: CalendarAppSingleton
}

export default function CalendarWrapper({ $app }: props) {
  const [calendarId] = useState(randomStringId)
  const [viewContainerId] = useState(randomStringId)
  const wrapperRef = useRef<HTMLDivElement>(null)
  const viewContainerRef = useRef<HTMLDivElement>(null)

  useFetchEvents($app)

  useEffect(() => {
    $app.elements.calendarWrapper = wrapperRef.current ?? undefined
    initPlugins($app)

    if ($app.config.callbacks?.onRender) {
      $app.config.callbacks.onRender($app)
    }

    return () => destroyPlugins($app)
  }, [])

  const onResize = () => {
    handleWindowResize($app)
  }

  useEffect(() => {
    if ($app.config.isResponsive) {
      onResize()
      window.addEventListener('resize', onResize)
      return () => window.removeEventListener('resize', onResize)
    }
  }, [])

  const wrapperClasses = useWrapperClasses($app)

  const [currentView, setCurrentView] = useState<View | null>()

  useSignalEffect(() => {
    const newView = $app.config.views.value.find(
      (view) => view.name === $app.calendarState.view.value
    )
    const viewElement = viewContainerRef.current

    if (
      !newView ||
      !viewElement?.isConnected ||
      newView.name === currentView?.name
    )
      return

    currentView?.destroy(viewElement)
    setCurrentView(newView)
    newView.render(viewElement, $app)
  })

  const [previousRangeStart, setPreviousRangeStart] = useState('')
  const [transitionClass, setTransitionClass] = useState('')

  useSignalEffect(() => {
    // There is no reason to transition sideways, because the list view is expanded vertically, unlike the other views
    if ($app.calendarState.view.value === InternalViewName.List) return
    if ($app.config.skipAnimations) return

    const newRangeStartIsLaterThanPrevious =
      ($app.calendarState.range.value?.start.toString() || '') >
      previousRangeStart

    setTransitionClass(
      newRangeStartIsLaterThanPrevious ? 'sx__slide-left' : 'sx__slide-right'
    )

    setTimeout(() => {
      setTransitionClass('')
    }, 300) // CORRELATION ID: 3

    setPreviousRangeStart(
      $app.calendarState.range.value?.start.toString() || ''
    )
  })

  useSignalEffect(() => {
    $app.datePickerConfig.locale.value = $app.config.locale.value
  })

  return (
    <>
      <div
        className={wrapperClasses.join(' ')}
        id={calendarId}
        ref={wrapperRef}
      >
        <div className={'sx__calendar'}>
          <AppContext.Provider value={$app}>
            <ViewHeader $app={$app} view={currentView} />

            <div
              className={['sx__view-container', transitionClass].join(' ')}
              id={viewContainerId}
              ref={viewContainerRef}
            ></div>

            {$app.config.plugins.eventModal &&
              $app.config.plugins.eventModal.calendarEvent.value && (
                <$app.config.plugins.eventModal.ComponentFn
                  $app={$app}
                  key={$app.config.plugins.eventModal.calendarEvent.value?.id}
                />
              )}
          </AppContext.Provider>
        </div>
      </div>
    </>
  )
}
