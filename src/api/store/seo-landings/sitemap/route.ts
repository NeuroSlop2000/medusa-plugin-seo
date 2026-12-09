import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import {
  SITEMAP_SOURCES,
  sitemapPageSize,
  sitemapTotal,
} from "../../../../utils/sitemap"

/**
 * GET /store/seo-landings/sitemap
 * Метаданные для sitemap-индекса: сколько записей в каждом источнике
 * и на сколько частей их делить.
 */
export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const pageSize = sitemapPageSize()

  const sources: { source: string; total: number; chunks: number }[] = []
  for (const source of SITEMAP_SOURCES) {
    const total = await sitemapTotal(req.scope, source)
    sources.push({
      source,
      total,
      chunks: Math.ceil(total / pageSize),
    })
  }

  res.json({
    page_size: pageSize,
    max_urls: Number(process.env.SEO_SITEMAP_MAX_URLS ?? 10000),
    max_bytes: Number(process.env.SEO_SITEMAP_MAX_BYTES ?? 20 * 1024 * 1024),
    sources,
  })
}
