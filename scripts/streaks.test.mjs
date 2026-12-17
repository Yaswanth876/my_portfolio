import assert from 'node:assert/strict'
import { test } from 'node:test'
import { streaks } from './streaks.mjs'

for (const [name, counts, currentStreak, longestStreak] of [
  ['active today', [1, 0, 2, 3], 2, 2],
  ['today is still open', [2, 1, 4, 0], 3, 3],
  ['missed yesterday too', [1, 3, 0, 0], 0, 2],
]) {
  test(name, () => {
    const days = counts.map((count, i) => ({ date: '2026-01-0' + (i + 1), count }))
    assert.deepEqual(streaks(days, '2026-01-04'), { currentStreak, longestStreak })
  })
}
