/** Every route is bilingual: /path is English, /ar/path is Arabic. These
 * helpers convert between the two so the language toggle and I18nProvider
 * can work generically across the whole site, not just the homepage. */

export function isArabicPath(pathname: string): boolean {
  return pathname === '/ar' || pathname.startsWith('/ar/')
}

export function toEnglishPath(pathname: string): string {
  if (!isArabicPath(pathname)) return pathname
  const rest = pathname.slice('/ar'.length)
  return rest === '' ? '/' : rest
}

export function toArabicPath(pathname: string): string {
  if (isArabicPath(pathname)) return pathname
  return pathname === '/' ? '/ar' : `/ar${pathname}`
}
