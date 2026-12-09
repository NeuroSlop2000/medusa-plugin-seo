import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import {
  sitemapChunk,
  sitemapPageSize,
  sitemapTotal,
  type SitemapSource,
} from "../../../../utils/sitemap"
import { renderUrlset } from "../../../../utils/sitemap-xml"

const ALLOWED: SitemapSource[] = ["pages", "products", "search"]

/**
 * GET /seo/sitemap/:source?chunk=1
 * Готовая часть sitemap (XML) для источника pages | products | search.
 * Плагин сам проверяет границы частей и отдаёт 404 за пределами.
 */
export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const source = String(req.params.source ?? "") as SitemapSource

  if (!ALLOWED.includes(source)) {
    res.status(404).json({ message: "Неизвестный источник sitemap." })
    return
  }

  const pageSize = sitemapPageSize()
  const total = await sitemapTotal(req.scope, source)
  const chunks = Math.ceil(total / pageSize)
  const chunk = Math.max(1, Number(req.query.chunk ?? 1) || 1)

  if (chunks === 0 || chunk > chunks) {
    res.status(404).json({ message: "Часть sitemap не найдена." })
    return
  }

  const { entries } = await sitemapChunk(req.scope, source, (chunk - 1) * pageSize, pageSize)

  res.setHeader("Content-Type", "application/xml; charset=utf-8")
  res.setHeader("Cache-Control", "public, max-age=600")
  res.send(renderUrlset(entries))
}
