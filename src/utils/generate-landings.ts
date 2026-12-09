import { Modules } from "@medusajs/framework/utils"
import type { MedusaContainer } from "@medusajs/framework/types"
import { SEO_LANDING_MODULE } from "../modules/seo-landing"
import type SeoLandingModuleService from "../modules/seo-landing/service"
import { slugify } from "./slugify"

type LandingTemplate = "category" | "collection" | "tag" | "manual"

interface LandingSeed {
  slug: string
  title: string
  template: LandingTemplate
  source_type: LandingTemplate
  source_id: string
  source_handle: string | null
  filters: Record<string, unknown>
  seo: Record<string, unknown>
}

export interface GenerateResult {
  created: number
  updated: number
  skipped: number
  total: number
}

/** Фильтр посадочной страницы (Store API) -> фильтр Product Module. */
function toModuleFilters(filters: Record<string, unknown>): Record<string, unknown> {
  const moduleFilters: Record<string, unknown> = { status: "published" }

  for (const [key, value] of Object.entries(filters)) {
    if (value === undefined || value === null) continue;

    const values = Array.isArray(value) ? value : [value]

    if (key === "category_id") {
      moduleFilters.categories = { id: values }
    } else if (key === "tag_id") {
      moduleFilters.tags = { id: values }
    } else if (key === "collection_id") {
      moduleFilters.collection_id = values
    } else if (key === "q") {
      moduleFilters.q = values[0]
    }
  }

  return moduleFilters
}

/** Считает опубликованные товары, попадающие в фильтр посадочной страницы. */
export async function countProducts(
  container: MedusaContainer,
  filters: Record<string, unknown>
): Promise<number> {
  const productService = container.resolve(Modules.PRODUCT)
  const [, count] = await productService.listAndCountProducts(
    toModuleFilters(filters) as any,
    { select: ["id"], take: 1 }
  )
  return count
}

function seoFor(title: string, listLabel: string, template: LandingTemplate) {
  const metaTitle = `${title} — купить в интернет-магазине`
  const description = `${title}: подборка товаров в наличии. Доставка по России, удобная оплата.`

  return {
    title: metaTitle,
    description,
    h1: `${listLabel}: ${title}`,
    intro: `Актуальная подборка «${title}» — только товары в наличии. Цены и характеристики обновляются автоматически.`,
    noindex: false,
  }
}

/**
 * Автоматическая генерация посадочных страниц из каталога:
 * категория / коллекция / тег -> slug -> шаблон + фильтр.
 * Пустые списки получают статус "empty" и не попадают в sitemap.
 */
export async function generateLandings(
  container: MedusaContainer,
  options: { include?: LandingTemplate[] } = {}
): Promise<GenerateResult> {
  const include = options.include ?? ["category", "collection", "tag"]
  const productService = container.resolve(Modules.PRODUCT)
  const seoService: SeoLandingModuleService = container.resolve(SEO_LANDING_MODULE)

  const seeds: LandingSeed[] = []

  if (include.includes("category")) {
    const [categories] = await productService.listAndCountProductCategories(
      {},
      { take: 1000 }
    )
    for (const category of categories as any[]) {
      const slug = slugify(category.handle || category.name)
      seeds.push({
        slug,
        title: category.name,
        template: "category",
        source_type: "category",
        source_id: category.id,
        source_handle: category.handle ?? null,
        filters: { category_id: [category.id] },
        seo: seoFor(category.name, "Категория", "category"),
      })
    }
  }

  if (include.includes("collection")) {
    const [collections] = await productService.listAndCountProductCollections(
      {},
      { take: 1000 }
    )
    for (const collection of collections as any[]) {
      const slug = slugify(collection.handle || collection.title)
      seeds.push({
        slug,
        title: collection.title,
        template: "collection",
        source_type: "collection",
        source_id: collection.id,
        source_handle: collection.handle ?? null,
        filters: { collection_id: [collection.id] },
        seo: seoFor(collection.title, "Коллекция", "collection"),
      })
    }
  }

  if (include.includes("tag")) {
    const [tags] = await productService.listAndCountProductTags({}, { take: 1000 })
    for (const tag of tags as any[]) {
      const slug = slugify(tag.value)
      seeds.push({
        slug,
        title: tag.value,
        template: "tag",
        source_type: "tag",
        source_id: tag.id,
        source_handle: tag.value,
        filters: { tag_id: [tag.id] },
        seo: seoFor(tag.value, "Подборка", "tag"),
      })
    }
  }

  let created = 0
  let updated = 0
  let skipped = 0

  for (const seed of seeds) {
    if (!seed.slug) {
      skipped++
      continue
    }

    const count = await countProducts(container, seed.filters)
    const { created: wasCreated } = await seoService.upsertGeneratedLanding({
      ...seed,
      product_count: count,
    })
    if (wasCreated) {
      created++
    } else {
      updated++
    }
  }

  return { created, updated, skipped, total: seeds.length }
}

/** Экранирование регулярного выражения. */
function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

/**
 * Считает товары, где запрос встречается как отдельное слово в названии
 * или описании. Это отсекает незавершённый ввод («med», «medu») и опечатки
 * вроде кириллической «медузы», которые Meilisearch находит по толерантности.
 */
export async function countWordMatchedProducts(
  container: MedusaContainer,
  rawQuery: string
): Promise<number> {
  const query = String(rawQuery ?? "").replace(/\s+/g, " ").trim()
  if (!query) return 0

  const productService = container.resolve(Modules.PRODUCT)
  const products = await productService.listProducts(
    { q: query, status: "published" },
    { take: 200, select: ["id", "title", "description"] }
  )

  const body = escapeRegex(query).replace(/\s+/g, "\\s+")
  const pattern = new RegExp(`(^|[^a-zа-яё0-9])${body}([^a-zа-яё0-9]|$)`, "i")

  return (products as unknown as any[]).filter(
    (product) =>
      pattern.test(product.title ?? "") || pattern.test(product.description ?? "")
  ).length
}

/**
 * Поисковый запрос с достаточным числом товаров превращается в посадочную
 * страницу: появляется в таблице slugs, отдаётся витриной и попадает в sitemap.
 */
export async function trackSearchQuery(
  container: MedusaContainer,
  rawQuery: string,
  options: { minProducts?: number } = {}
): Promise<{ created: boolean; slug: string | null; product_count: number }> {
  const query = String(rawQuery ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 80)

  const minQueryLength = Number(process.env.SEO_SEARCH_MIN_QUERY_LENGTH ?? 3)
  if (!query || query.length < minQueryLength) {
    return { created: false, slug: null, product_count: 0 }
  }

  const minProducts =
    options.minProducts ?? Number(process.env.SEO_SEARCH_MIN_PRODUCTS ?? 3)

  const product_count = await countWordMatchedProducts(container, query)
  if (product_count < minProducts) {
    return { created: false, slug: null, product_count }
  }

  const seoService: SeoLandingModuleService = container.resolve(SEO_LANDING_MODULE)
  const slug = `search-${slugify(query) || "query"}`

  const { landing, created } = await seoService.upsertGeneratedLanding({
    slug,
    title: `Поиск: ${query}`,
    template: "search",
    source_type: "search",
    source_id: null,
    source_handle: query,
    filters: { q: query },
    seo: {
      title: `Найдено ${product_count} товаров по запросу «${query}»`,
      h1: `Найдено ${product_count} товаров по запросу «${query}»`,
      description: `Товары по запросу «${query}» в каталоге магазина.`,
    },
    product_count,
  })

  return { created, slug: landing?.slug ?? slug, product_count }
}

/** Пересчитывает product_count и статус empty у всех страниц. */
export async function refreshAllStats(
  container: MedusaContainer
): Promise<{ checked: number; markedEmpty: number; removed: number }> {
  const seoService: SeoLandingModuleService = container.resolve(SEO_LANDING_MODULE)
  const landings = await seoService.listLandingPages({}, { take: 1000 })

  let checked = 0
  let markedEmpty = 0
  let removed = 0

  for (const landing of landings as any[]) {
    if (landing.status === "archived") {
      continue
    }

    let count: number

    if (landing.template === "search") {
      // Поисковые страницы перепроверяем по слову: незавершённый ввод и опечатки
      // не должны висеть в индексе. Мусорные автогенерённые страницы удаляем.
      const query =
        landing.source_handle ?? (landing.filters?.q as string | undefined) ?? ""
      count = await countWordMatchedProducts(container, query)

      if (count === 0 && landing.auto_generated) {
        await seoService.deleteLandingPages(landing.id)
        removed++
        continue
      }
    } else {
      count = await countProducts(container, landing.filters ?? {})
    }

    const status =
      landing.status === "draft"
        ? "draft"
        : count > 0
          ? "published"
          : "empty"

    if (count === 0 && status === "empty" && landing.status !== "empty") {
      markedEmpty++
    }

    if (count !== landing.product_count || status !== landing.status) {
      await seoService.updateLandingPages({
        id: landing.id,
        product_count: count,
        status,
        checked_at: new Date(),
      })
    }
    checked++
  }

  return { checked, markedEmpty, removed }
}
