export type StudyData = {
  dates: string[]
}

export const studyData: StudyData = {
  dates: []
}

export function addStudyDate() {
  const today = new Date().toISOString().split("T")[0]

  if (studyData.dates.includes(today)) {
    return {
      success: false,
      message: "You have already marked today."
    }
  }

  studyData.dates.push(today)

  return {
    success: true,
    message: "Study marked successfully"
  }
}

export function calculateStats() {
  const sortedDates = [...studyData.dates].sort(
    (a, b) => new Date(b).getTime() - new Date(a).getTime()
  )

  const totalDays = sortedDates.length
  const lastStudyDate = sortedDates[0] || null

  let streak = 0

  if (sortedDates.length === 0) {
    return {
      currentStreak: 0,
      totalDays,
      lastStudyDate
    }
  }

  const today = new Date()
  let expectedDate = new Date(today)

  for (let date of sortedDates) {
    const studyDate = new Date(date)

    const diff =
      (expectedDate.getTime() - studyDate.getTime()) /
      (1000 * 60 * 60 * 24)

    if (Math.floor(diff) === 0 || Math.floor(diff) === 1) {
      streak++
      expectedDate = studyDate
    } else {
      break
    }
  }

  return {
    currentStreak: streak,
    totalDays,
    lastStudyDate
  }
}