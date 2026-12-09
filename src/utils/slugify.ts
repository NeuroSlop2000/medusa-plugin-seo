/**
 * Транслитерация в slug без внешних зависимостей.
 * Нужна, потому что handle'ы Medusa часто пустые или латинские, а названия
 * категорий/коллекций у русских магазинов кириллические.
 */

const TRANSLIT: Record<string, string> = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "e", ж: "zh",
  з: "z", и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o",
  п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "h", ц: "ts",
  ч: "ch", ш: "sh", щ: "sch", ъ: "", ы: "y", ь: "", э: "e", ю: "yu",
  я: "ya",
}

export function slugify(input: string): string {
  const normalized = (input ?? "")
    .toLowerCase()
    .trim()
    .split("")
    .map((char) => TRANSLIT[char] ?? char)
    .join("")

  return normalized
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120)
}

/** Проверяет формат slug, чтобы не пускать в таблицу мусор. */
export function isValidSlug(slug: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)
}
