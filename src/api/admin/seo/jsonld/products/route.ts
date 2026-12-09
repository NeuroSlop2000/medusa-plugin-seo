import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"
import { buildProductJsonLd } from "../../../../../utils/jsonld"

const PRODUCT_FIELDS = [
  "id",
  "title",
  "handle",
  "description",
  "thumbnail",
  "images.url",
  "variants.sku",
  "variants.prices.amount",
  "variants.prices.currency_code",
]

/**
 * GET /admin/seo/jsonld/products?limit=20
 * Превью JSON-LD для админки: что именно плагин отдаёт витрине.
 */
export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20))

  const { data } = await query.graph({
    entity: "product",
    fields: PRODUCT_FIELDS,
    filters: { status: "published" },
    pagination: { take: limit, skip: 0 },
  })

  const items = (data ?? []).map((product: any) => {
    try {
      return {
        id: product.id,
        title: product.title,
        handle: product.handle,
        jsonld: buildProductJsonLd(product, undefined, {
          sellerName: process.env.SEO_SITE_NAME,
        }),
        error: null,
      }
    } catch (error) {
      return {
        id: product.id,
        title: product.title,
        handle: product.handle,
        jsonld: null,
        error: String(error),
      }
    }
  })

  res.json({ products: items, count: items.length })
}
