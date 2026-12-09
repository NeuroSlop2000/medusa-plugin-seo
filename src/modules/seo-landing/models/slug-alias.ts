import { model } from "@medusajs/framework/utils"

/**
 * Дополнительные slug'и: канонический alias для страницы или 301-редирект
 * со старого адреса. Таблица нужна, чтобы при смене slug'а не терять трафик.
 */
const SlugAlias = model.define("seo_slug_alias", {
  id: model.id().primaryKey(),
  slug: model.text().unique(),
  /** ID посадочной страницы, если alias указывает на неё. */
  landing_id: model.text().nullable(),
  /** Внутренний путь для редиректа, если alias не привязан к странице. */
  target_path: model.text().nullable(),
  status_code: model.number().default(301),
  is_canonical: model.boolean().default(false),
}).indexes([
  {
    on: ["landing_id"],
    name: "IDX_seo_slug_alias_landing",
  },
])

export default SlugAlias
