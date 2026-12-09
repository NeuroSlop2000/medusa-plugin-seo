import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { trackSearchQuery } from "../../../../utils/generate-landings"
import { isValidSlug, slugify } from "../../../../utils/slugify"

/**
 * POST /store/seo-landings/search { q }
 * Вызывается витриной после поиска. Если по запросу достаточно товаров,
 * создаётся посадочная страница и она сразу попадает в sitemap.
 */
export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const body = (req.body ?? {}) as { q?: string }
  const query = String(body.q ?? "").trim()

  if (!query) {
    res.status(400).json({ message: "Поле q обязательно." })
    return
  }

  const result = await trackSearchQuery(req.scope, query)
  res.json({
    ...result,
    slug: result.slug && isValidSlug(result.slug) ? result.slug : slugify(result.slug ?? ""),
  })
}
