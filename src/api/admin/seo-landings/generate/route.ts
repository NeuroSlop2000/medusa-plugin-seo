import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { generateLandings, refreshAllStats } from "../../../../utils/generate-landings"

/**
 * POST /admin/seo-landings/generate
 * Генерирует посадочные страницы из категорий, коллекций и тегов.
 * Body: { include?: ("category"|"collection"|"tag")[], statsOnly?: boolean }
 */
export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const body = (req.body ?? {}) as any

  if (body.statsOnly) {
    const stats = await refreshAllStats(req.scope)
    res.json(stats)
    return
  }

  const include = Array.isArray(body.include) && body.include.length
    ? body.include
    : undefined

  const result = await generateLandings(req.scope, { include })
  res.json(result)
}
