import { MedusaService } from "@medusajs/framework/utils"
import LandingPage from "./models/landing-page"
import SlugAlias from "./models/slug-alias"

export type LandingFilters = Record<string, unknown>

class SeoLandingModuleService extends MedusaService({
  LandingPage,
  SlugAlias,
}) {
  /** Поиск страницы по slug (таблица slugs — источник истины для роутинга). */
  async findLandingBySlug(slug: string): Promise<any | null> {
    const [landing] = await this.listLandingPages({ slug }, { take: 1 })
    return landing ?? null
  }

  async findAliasBySlug(slug: string): Promise<any | null> {
    const [alias] = await this.listSlugAliases({ slug }, { take: 1 })
    return alias ?? null
  }

  /**
   * Создаёт или обновляет автогенерённую страницу.
   * Ручные правки (auto_generated=false) не перетираются.
   */
  async upsertGeneratedLanding(input: {
    slug: string
    title: string
    template: "category" | "collection" | "tag" | "search" | "manual"
    source_type: "category" | "collection" | "tag" | "search" | "manual"
    source_id?: string | null
    source_handle?: string | null
    filters: LandingFilters
    seo?: Record<string, unknown>
    product_count: number
  }): Promise<{ landing: any; created: boolean }> {
    const existing = await this.findLandingBySlug(input.slug)

    if (existing) {
      if (!existing.auto_generated) {
        return { landing: existing, created: false }
      }

      const status =
        existing.status === "archived"
          ? existing.status
          : existing.status === "draft"
            ? "draft"
            : input.product_count > 0
              ? "published"
              : "empty"

      const landing = await this.updateLandingPages({
        id: existing.id,
        title: input.title,
        filters: input.filters,
        source_id: input.source_id ?? null,
        source_handle: input.source_handle ?? null,
        product_count: input.product_count,
        status,
        checked_at: new Date(),
      })

      return { landing, created: false }
    }

    const landing = await this.createLandingPages({
      slug: input.slug,
      title: input.title,
      template: input.template,
      source_type: input.source_type,
      source_id: input.source_id ?? null,
      source_handle: input.source_handle ?? null,
      filters: input.filters,
      seo: input.seo ?? {},
      product_count: input.product_count,
      status: input.product_count > 0 ? "published" : "empty",
      auto_generated: true,
      checked_at: new Date(),
    } as any)

    return { landing, created: true }
  }
}

export default SeoLandingModuleService
