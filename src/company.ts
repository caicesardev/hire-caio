const MAX_LENGTH = 30
const BACK_DOORS = ['wp-admin', 'wp-login.php', 'admin', 'login']

const firstSegment = (path: string) => path.split('/')[1]?.toLowerCase() ?? ''

const capitalise = (word: string) => word.charAt(0).toUpperCase() + word.slice(1)

export function companyFromPath(path: string): string | undefined {
  const slug = firstSegment(path)
  const isName = slug.length <= MAX_LENGTH && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)
  return isName ? slug.split('-').map(capitalise).join(' ') : undefined
}

export function isBackDoor(path: string): boolean {
  return BACK_DOORS.includes(firstSegment(path))
}
