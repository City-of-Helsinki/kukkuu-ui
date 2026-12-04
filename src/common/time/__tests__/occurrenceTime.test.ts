import { describe, expect, it } from 'vitest';

import {
  formatDuration,
  formatOccurrenceDateLong,
  formatOccurrenceDateRange,
  formatOccurrenceTimeRange,
  formatOccurrenceTimeRangeWithDuration,
  getDateBadgeParts,
  getOccurrenceEndDate,
  getOccurrenceEndTime,
  isOccurrenceEnded,
  isOccurrenceStarted,
} from '../occurrenceTime';

describe('occurrenceTime utils', () => {
  describe('getOccurrenceEndTime', () => {
    it('returns null when duration is missing or zero', () => {
      expect(getOccurrenceEndTime('2026-10-04T10:00:00Z', undefined)).toBeNull();
      expect(getOccurrenceEndTime('2026-10-04T10:00:00Z', null)).toBeNull();
      expect(getOccurrenceEndTime('2026-10-04T10:00:00Z', 0)).toBeNull();
    });

    it('returns Date with added duration minutes', () => {
      const endTime = getOccurrenceEndTime('2026-10-04T10:00:00Z', 90);
      expect(endTime).not.toBeNull();
      expect(endTime?.toISOString()).toBe('2026-10-04T11:30:00.000Z');
    });
  });

  describe('getOccurrenceEndDate', () => {
    it('returns null for invalid dates', () => {
      expect(getOccurrenceEndDate('not-a-date', 60)).toBeNull();
    });

    it('falls back to start time when duration is missing or non-positive', () => {
      expect(
        getOccurrenceEndDate('2026-10-04T10:00:00Z', undefined)?.toISOString()
      ).toBe('2026-10-04T10:00:00.000Z');
      expect(
        getOccurrenceEndDate('2026-10-04T10:00:00Z', null)?.toISOString()
      ).toBe('2026-10-04T10:00:00.000Z');
      expect(
        getOccurrenceEndDate('2026-10-04T10:00:00Z', 0)?.toISOString()
      ).toBe('2026-10-04T10:00:00.000Z');
    });

    it('adds duration minutes in UTC', () => {
      expect(
        getOccurrenceEndDate('2026-10-04T10:00:00Z', 60)?.toISOString()
      ).toBe('2026-10-04T11:00:00.000Z');
    });
  });

  describe('isOccurrenceEnded', () => {
    const start = '2026-10-04T10:00:00Z';

    it('returns false before start and while ongoing', () => {
      expect(
        isOccurrenceEnded(start, 60, new Date('2026-10-04T09:59:59Z'))
      ).toBe(false);
      expect(
        isOccurrenceEnded(start, 60, new Date('2026-10-04T10:00:00Z'))
      ).toBe(false);
      expect(
        isOccurrenceEnded(start, 60, new Date('2026-10-04T10:59:59Z'))
      ).toBe(false);
    });

    it('returns true at exact end time and after', () => {
      expect(
        isOccurrenceEnded(start, 60, new Date('2026-10-04T11:00:00Z'))
      ).toBe(true);
      expect(
        isOccurrenceEnded(start, 60, new Date('2026-10-04T11:30:00Z'))
      ).toBe(true);
    });

    it('uses start time when duration is null or 0', () => {
      expect(
        isOccurrenceEnded(start, null, new Date('2026-10-04T09:59:59Z'))
      ).toBe(false);
      expect(
        isOccurrenceEnded(start, null, new Date('2026-10-04T10:00:00Z'))
      ).toBe(true);
      expect(
        isOccurrenceEnded(start, 0, new Date('2026-10-04T10:00:00Z'))
      ).toBe(true);
    });

    it('returns false for invalid dates', () => {
      expect(
        isOccurrenceEnded('invalid', 60, new Date('2026-10-04T12:00:00Z'))
      ).toBe(false);
    });
  });

  describe('isOccurrenceStarted', () => {
    const start = '2026-10-04T10:00:00Z';

    it('returns false before start time and true at or after start time', () => {
      expect(
        isOccurrenceStarted(start, new Date('2026-10-04T09:59:59Z'))
      ).toBe(false);
      expect(
        isOccurrenceStarted(start, new Date('2026-10-04T10:00:00Z'))
      ).toBe(true);
      expect(
        isOccurrenceStarted(start, new Date('2026-10-04T10:30:00Z'))
      ).toBe(true);
    });

    it('returns false for invalid dates', () => {
      expect(
        isOccurrenceStarted('invalid', new Date('2026-10-04T12:00:00Z'))
      ).toBe(false);
    });
  });

  describe('formatOccurrenceTimeRange', () => {
    it('returns only start time when duration is missing', () => {
      // 10:00 UTC = 13:00 Helsinki (EEST)
      const formatted = formatOccurrenceTimeRange('2026-10-04T10:00:00Z');
      expect(formatted).toBe('13:00');
    });

    it('returns start and end time range with en-dash when duration is given', () => {
      const formatted = formatOccurrenceTimeRange('2026-10-04T10:00:00Z', 90);
      expect(formatted).toBe('13:00–14:30');
    });
  });

  describe('formatOccurrenceTimeRangeWithDuration', () => {
    it('returns only start time when duration is missing or non-positive', () => {
      expect(
        formatOccurrenceTimeRangeWithDuration('2026-10-04T10:00:00Z')
      ).toBe('13:00');
      expect(
        formatOccurrenceTimeRangeWithDuration('2026-10-04T10:00:00Z', null)
      ).toBe('13:00');
      expect(
        formatOccurrenceTimeRangeWithDuration('2026-10-04T10:00:00Z', 0)
      ).toBe('13:00');
    });

    it('returns start–end time range with formatted duration in parentheses', () => {
      expect(
        formatOccurrenceTimeRangeWithDuration('2026-10-04T10:00:00Z', 90)
      ).toBe('13:00–14:30 (1 h 30 min)');
      expect(
        formatOccurrenceTimeRangeWithDuration('2026-10-04T10:00:00Z', 45)
      ).toBe('13:00–13:45 (45 min)');
      expect(
        formatOccurrenceTimeRangeWithDuration('2026-10-04T10:00:00Z', 120)
      ).toBe('13:00–15:00 (2 h)');
    });
  });

  describe('formatDuration', () => {
    it('returns null for empty or non-positive durations', () => {
      expect(formatDuration(null)).toBeNull();
      expect(formatDuration(undefined)).toBeNull();
      expect(formatDuration(0)).toBeNull();
      expect(formatDuration(-15)).toBeNull();
    });

    it('formats hours and minutes', () => {
      expect(formatDuration(90)).toEqual('1 h 30 min');
    });

    it('formats exact hours', () => {
      expect(formatDuration(60)).toEqual('1 h');
      expect(formatDuration(120)).toEqual('2 h');
    });

    it('formats minutes under an hour', () => {
      expect(formatDuration(45)).toEqual('45 min');
    });
  });

  describe('formatOccurrenceDateLong', () => {
    it('formats long date with capitalized weekday in Finnish', () => {
      const formatted = formatOccurrenceDateLong('2026-10-04T10:00:00Z', 'fi');
      expect(formatted).toBe('Su 4.10.2026');
    });

    it('respects Helsinki timezone across midnight boundary', () => {
      // 22:30 UTC on Oct 4 is 01:30 on Oct 5 in Helsinki
      const formatted = formatOccurrenceDateLong('2026-10-04T22:30:00Z', 'fi');
      expect(formatted).toBe('Ma 5.10.2026');
    });
  });

  describe('formatOccurrenceDateRange', () => {
    it('returns single date when start and end occur on the same day', () => {
      const formatted = formatOccurrenceDateRange(
        '2026-10-04T10:00:00Z',
        '2026-10-04T14:00:00Z'
      );
      expect(formatted).toBe('4.10.2026');
    });

    it('returns date range separated by en-dash when dates differ', () => {
      const formatted = formatOccurrenceDateRange(
        '2026-10-04T10:00:00Z',
        '2026-10-18T10:00:00Z'
      );
      expect(formatted).toBe('4.10.2026 – 18.10.2026');
    });
  });

  describe('getDateBadgeParts', () => {
    it('returns uppercase weekday, numeric day, and lowercase nominative month', () => {
      const parts = getDateBadgeParts('2026-10-04T10:00:00Z', 'fi');
      expect(parts).toEqual({
        weekday: 'SU',
        day: 4,
        month: 'lokakuu',
      });
    });

    it('correctly shifts date across midnight boundary in Helsinki timezone', () => {
      const parts = getDateBadgeParts('2026-10-04T22:30:00Z', 'fi');
      expect(parts).toEqual({
        weekday: 'MA',
        day: 5,
        month: 'lokakuu',
      });
    });
  });
});
