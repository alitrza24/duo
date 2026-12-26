export function getDaysTogether(dateString) {
  if (!dateString) return 0

  const startDate = new Date(dateString)
  const today = new Date()

  const start = Date.UTC(
    startDate.getFullYear(),
    startDate.getMonth(),
    startDate.getDate()
  )

  const current = Date.UTC(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  )

  return Math.floor((current - start) / (1000 * 60 * 60 * 24)) + 1
}