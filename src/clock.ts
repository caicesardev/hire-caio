const MONDAY = 1
const SUNRISE_HOUR = 6

const openedAt = new Date()

export const isMonday = openedAt.getDay() === MONDAY
export const isSmallHours = openedAt.getHours() < SUNRISE_HOUR
