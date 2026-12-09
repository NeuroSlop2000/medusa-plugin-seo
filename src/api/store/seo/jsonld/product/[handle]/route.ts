import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"
import { buildProductJsonLd } from "../../../../../../utils/jsonld"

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
 * GET /store/seo/jsonld/product/:handle
 * Готовый JSON-LD Product для карточки товара. Витрина просто вставляет его
 * в <script type="application/ld+json">.
 */
export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)
  const handle = String(req.params.handle ?? "")

  const { data } = await query.graph({
    entity: "product",
    fields: PRODUCT_FIELDS,
    filters: { handle, status: "published" },
  })

  const product = data?.[0]

  if (!product) {
    res.status(404).json({ message: "Товар не найден." })
    return
  }

  res.json({
    handle,
    jsonld: buildProductJsonLd(product, undefined, {
      sellerName: process.env.SEO_SITE_NAME,
    }),
  })
}
