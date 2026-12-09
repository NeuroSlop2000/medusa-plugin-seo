import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { sitemapChunk, sitemapPageSize } from "../../../../../utils/sitemap"

/**
 * GET /store/seo-landings/sitemap/search?offset=0&limit=10000
 * Поисковые подборки — самый быстрорастущий источник, поэтому отдельно.
 */
export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const offset = Math.max(0, Number(req.query.offset) || 0)
  const limit = Math.min(
    sitemapPageSize(),
    Math.max(1, Number(req.query.limit) || sitemapPageSize())
  )

  const { entries, total } = await sitemapChunk(req.scope, "search", offset, limit)

  res.json({
    source: "search",
    offset,
    limit,
    total,
    next_offset: offset + entries.length,
    done: offset + entries.length >= total,
    entries,
  })
}
