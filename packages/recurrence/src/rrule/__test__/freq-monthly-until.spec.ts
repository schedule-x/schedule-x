import 'temporal-polyfill/global'
import {
  describe,
  it,
  expect,
} from '@schedule-x/shared/src/utils/stateless/testing/unit/unit-testing-library.impl'
import { RRuleOptionsExternal } from '../types/rrule-options'
import { RRuleFreq } from '../enums/rrule-freq'
import { RRule } from '../rrule'

describe('RRule', () => {
  describe('byday with until in the middle of a month', () => {
    it('should include the occurrence of the last month that falls before until', () => {
      const options: RRuleOptionsExternal = {
        freq: RRuleFreq.MONTHLY,
        byday: ['1MO'],
        until: '2024-07-05',
      }

      const result = new RRule(options, '2024-05-06').getRecurrences()

      expect(result.map((r) => r.start)).toEqual([
        '2024-05-06',
        '2024-06-03',
        '2024-07-01',
      ])
    })
  })
})
