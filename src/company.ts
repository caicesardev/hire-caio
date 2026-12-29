const MAX_LENGTH = 30

const capitalise = (word: string) => word.charAt(0).toUpperCase() + word.slice(1)

export function companyFromPath(path: string): string | undefined {
  const slug = path.split('/')[1]?.toLowerCase() ?? ''
  const isName = slug.length <= MAX_LENGTH && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)
  return isName ? slug.split('-').map(capitalise).join(' ') : undefined
}
