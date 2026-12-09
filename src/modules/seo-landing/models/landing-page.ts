import { model } from "@medusajs/framework/utils"

export const LANDING_TEMPLATES = [
  "category",
  "collection",
  "tag",
  "search",
  "manual",
] as const

export type LandingTemplate = (typeof LANDING_TEMPLATES)[number]

export const LANDING_STATUSES = [
  "draft",
  "published",
  "empty",
  "archived",
] as const

export type LandingStatus = (typeof LANDING_STATUSES)[number]

/**
 * Строка таблицы slugs: одна посадочная страница = один уникальный slug.
 * Для каждого slug хранится шаблон SSR, фильтр товаров и SEO-мета.
 */
const LandingPage = model.define("seo_landing_page", {
  id: model.id().primaryKey(),
  slug: model.text().unique(),
  title: model.text(),
  description: model.text().nullable(),
  /** Ключ шаблона, по которому фронтенд выбирает вёрстку (landing-template). */
  template: model
    .enum(["category", "collection", "tag", "search", "manual"])
    .default("manual"),
  /** Сущность каталога, из которой сгенерирована страница. */
  source_type: model
    .enum(["category", "collection", "tag", "search", "manual"])
    .default("manual"),
  source_id: model.text().nullable(),
  source_handle: model.text().nullable(),
  /** Фильтр товаров, совместимый с Store API /store/products. */
  filters: model.json().default({}),
  /** SEO-мета: title, description, og_image, h1, intro, faq[]. */
  seo: model.json().default({}),
  /** Ключ темы из Strapi (theme presets в CMS). */
  theme: model.text().nullable(),
  /** Сколько опубликованных товаров попадает в фильтр. 0 = пустышка. */
  product_count: model.number().default(0),
  status: model
    .enum(["draft", "published", "empty", "archived"])
    .default("draft"),
  noindex: model.boolean().default(false),
  priority: model.float().default(0.6),
  /** Создана автоматически (можно перезаписывать при синхронизации). */
  auto_generated: model.boolean().default(true),
  checked_at: model.dateTime().nullable(),
}).indexes([
  {
    on: ["status", "template"],
    name: "IDX_seo_landing_status_template",
  },
  {
    on: ["source_type", "source_id"],
    name: "IDX_seo_landing_source",
  },
])

export default LandingPage
