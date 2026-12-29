import { isMonday } from './clock'
import { copy } from './locale'

export function farewell(hired: boolean): string {
  const { monday, hired: anyOtherDay, unhired } = copy.value.goodbye
  if (!hired) return unhired
  return isMonday ? monday : anyOtherDay
}
