import { Modules } from "@medusajs/framework/utils"
import type { MedusaContainer } from "@medusajs/framework/types"
import { SEO_LANDING_MODULE } from "../modules/seo-landing"
import type SeoLandingModuleService from "../modules/seo-landing/service"

/**
 * Sitemap-источники плагина.
 * pages  — посадочные из каталога (категории/коллекции/теги/manual)
 * search — поисковые подборки, самый быстрорастущий источник
 * products — карточки товаров
 */
export const SITEMAP_SOURCES = ["pages", "search", "products"] as const
export type SitemapSource = (typeof SITEMAP_SOURCES)[number]

export interface SitemapEntry {
  path: string
  last_modified: string
  changefreq: string
  priority: number
}

/**
 * Лимит протокола — 50 000 URL и 50 МБ на файл. Берём запас:
 * ограничиваем и число строк, и расчётный вес (макс. ~2 КБ на запись).
 * Благодаря этому один файл гарантированно не превысит лимиты,
 * а границы частей остаются детерминированными (offset = chunk * size).
 */
export function sitemapPageSize(): number {
  const maxUrls = Number(process.env.SEO_SITEMAP_MAX_URLS ?? 10000)
  const maxBytes = Number(process.env.SEO_SITEMAP_MAX_BYTES ?? 20 * 1024 * 1024)
  const maxEntryBytes = 2048

  return Math.max(1, Math.min(maxUrls, Math.floor(maxBytes / maxEntryBytes)))
}

function landingFilters(source: SitemapSource): Record<string, unknown> {
  if (source === "search") {
    return { status: "published", noindex: false, template: "search" }
  }

  return {
    status: "published",
    noindex: false,
    template: { $ne: "search" },
  }
}

/** Количество записей источника (для индекса и разбиения на части). */
export async function sitemapTotal(
  container: MedusaContainer,
  source: SitemapSource
): Promise<number> {
  if (source === "products") {
    const productService = container.resolve(Modules.PRODUCT)
    const [, count] = await productService.listAndCountProducts(
      { status: "published" },
      { take: 1, select: ["id"] }
    )
    return count
  }

  const seoService: SeoLandingModuleService = container.resolve(SEO_LANDING_MODULE)
  const [, count] = await seoService.listAndCountLandingPages(
    landingFilters(source) as any,
    { take: 1, select: ["id"] }
  )
  return count
}

/** Одна порция sitemap-записей источника. */
export async function sitemapChunk(
  container: MedusaContainer,
  source: SitemapSource,
  offset: number,
  limit: number
): Promise<{ entries: SitemapEntry[]; total: number }> {
  const take = Math.min(limit, sitemapPageSize())

  if (source === "products") {
    const productService = container.resolve(Modules.PRODUCT)
    const [products, total] = await productService.listAndCountProducts(
      { status: "published" },
      {
        skip: offset,
        take,
        select: ["id", "handle", "updated_at"],
        order: { updated_at: "DESC" },
      }
    )

    const entries = (products as any[])
      .filter((product) => Boolean(product.handle))
      .map((product) => ({
        path: `/products/${product.handle}`,
        last_modified: new Date(product.updated_at ?? Date.now()).toISOString(),
        changefreq: "weekly",
        priority: 0.8,
      }))

    return { entries, total }
  }

  const seoService: SeoLandingModuleService = container.resolve(SEO_LANDING_MODULE)
  const [landings, total] = await seoService.listAndCountLandingPages(
    landingFilters(source) as any,
    {
      skip: offset,
      take,
      order: { updated_at: "DESC" },
    }
  )

  const entries = (landings as any[])
    .filter((landing) => landing.product_count > 0)
    .map((landing) => ({
      path: `/${landing.slug}`,
      last_modified: new Date(landing.updated_at ?? Date.now()).toISOString(),
      changefreq: landing.template === "category" ? "daily" : "weekly",
      priority: landing.priority ?? 0.6,
    }))

  return { entries, total }
}
