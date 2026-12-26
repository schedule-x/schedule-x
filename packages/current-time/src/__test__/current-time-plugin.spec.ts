import 'temporal-polyfill/global'
import {
  describe,
  it,
  expect,
} from '@schedule-x/shared/src/utils/stateless/testing/unit/unit-testing-library.impl'
import { __createAppWithViews__ } from '@schedule-x/calendar/src/utils/stateless/testing/__create-app-with-views__'
import { createCurrentTimePlugin } from '../current-time-plugin.impl'
import { waitFor } from '@testing-library/preact'
import { assertIsDIV } from '../../../../libs/assertions/src'

describe('CurrentTimePlugin', () => {
  it('keeps the full-width indicator in the calendar that enabled it', async () => {
    const app = __createAppWithViews__()
    const otherGrid = document.createElement('div')
    const grid = document.createElement('div')
    otherGrid.className = 'sx__week-grid'
    grid.className = 'sx__week-grid'
    const wrapper = document.createElement('div')
    wrapper.appendChild(grid)
    app.elements.calendarWrapper = wrapper
    const underTest = createCurrentTimePlugin({ fullWeekWidth: true })
    document.body.append(otherGrid, wrapper)

    try {
      underTest.onRender(app)
      const today = document.createElement('div')
      today.dataset.timeGridDate = Temporal.Now.plainDateISO(
        app.config.timezone.value
      ).toString()
      grid.appendChild(today)

      await waitFor(() => {
        expect(
          today.querySelector('.sx__current-time-indicator')
        ).not.toBeNull()
      })

      const selector = '.sx__current-time-indicator-full-week'
      expect(grid.querySelector(selector)).not.toBeNull()
      expect(otherGrid.querySelector(selector)).toBeNull()
    } finally {
      underTest.destroy()
      wrapper.remove()
      otherGrid.remove()
    }
  })

  describe('Initializing the plugin when a week is displayed that is not now', () => {
    it('should not create a current time-indicator', async () => {
      const app = __createAppWithViews__()
      app.elements.calendarWrapper = document.createElement('div')
      const underTest = createCurrentTimePlugin()
      const existingIndicator = document.querySelector(
        '.sx__current-time-indicator'
      )
      expect(existingIndicator).toBeNull()
      underTest.onRender(app)

      const timeGridDayElement = document.createElement('div')
      timeGridDayElement.setAttribute('data-time-grid-date', '2024-01-01')
      app.elements.calendarWrapper.appendChild(timeGridDayElement)

      await waitFor(() => {
        expect(app.elements.calendarWrapper!.innerHTML).not.toEqual('')
      })

      const currentTimeIndicator = app.elements.calendarWrapper.querySelector(
        '.sx__current-time-indicator'
      )
      expect(currentTimeIndicator).toBeNull()
    })
  })

  describe('Initializing the plugin when a week is displayed that is now', () => {
    it('should create a current time-indicator', async () => {
      const app = __createAppWithViews__({
        timezone: 'Europe/Berlin',
      })
      app.elements.calendarWrapper = document.createElement('div')
      const underTest = createCurrentTimePlugin()
      const existingIndicator = document.querySelector(
        '.sx__current-time-indicator'
      )
      expect(existingIndicator).toBeNull()
      underTest.onRender(app)

      const timeGridDayElement = document.createElement('div')
      timeGridDayElement.setAttribute(
        'data-time-grid-date',
        Temporal.Now.plainDateISO(app.config.timezone.value).toString()
      )
      app.elements.calendarWrapper.appendChild(timeGridDayElement)

      await waitFor(() => {
        expect(app.elements.calendarWrapper!.innerHTML).not.toEqual('')
      })

      const currentTimeIndicator = app.elements.calendarWrapper.querySelector(
        '.sx__current-time-indicator'
      )
      assertIsDIV(currentTimeIndicator)
      expect(currentTimeIndicator.style.top).toMatch(/^\d+(\.\d+)%$/)
    })
  })
})
