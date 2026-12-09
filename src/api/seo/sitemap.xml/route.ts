import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import {
  SITEMAP_SOURCES,
  sitemapPageSize,
  sitemapTotal,
} from "../../../utils/sitemap"
import {
  renderSitemapIndex,
  sitemapFileNames,
  sitemapPrefix,
} from "../../../utils/sitemap-xml"

/**
 * GET /seo/sitemap.xml
 * Индекс sitemap. Плагин отдаёт готовый XML, чтобы витрине не приходилось
 * знать про разбиение на части: она просто проксирует этот ответ.
 */
export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const pageSize = sitemapPageSize()
  const locations: string[] = []

  for (const source of SITEMAP_SOURCES) {
    const total = await sitemapTotal(req.scope, source)
    const chunks = Math.ceil(total / pageSize)
    locations.push(...sitemapFileNames(sitemapPrefix(source), chunks))
  }

  res.setHeader("Content-Type", "application/xml; charset=utf-8")
  res.setHeader("Cache-Control", "public, max-age=600")
  res.send(renderSitemapIndex(locations))
}
