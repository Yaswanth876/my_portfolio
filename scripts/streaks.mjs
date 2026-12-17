// The calendar is chronological. A missing date breaks a run just like a zero.
export function streaks(days, today) {
  const day = 86400000
  let lastActive
  let run = 0
  let longestStreak = 0
  for (const { date, count } of days) {
    if (!count) continue
    const time = Date.parse(date)
    run = time - lastActive === day ? run + 1 : 1
    longestStreak = Math.max(run, longestStreak)
    lastActive = time
  }
  const age = Date.parse(today) - lastActive
  return { currentStreak: age === 0 || age === day ? run : 0, longestStreak }
}
