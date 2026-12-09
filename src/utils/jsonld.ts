import { sitemapBaseUrl } from "./sitemap-xml"

export interface ProductJsonLd {
  "@context": "https://schema.org"
  "@type": "Product"
  name: string
  description?: string
  image?: string[]
  sku?: string
  url: string
  offers?: {
    "@type": "Offer"
    price: number
    priceCurrency: string
    url: string
    seller?: { "@type": "Organization"; name?: string }
  }
}

function toAmount(value: unknown): number | null {
  if (value === null || value === undefined) return null
  const numeric = Number(value)
  return Number.isFinite(numeric) ? numeric : null
}

/** Минимальная цена среди вариантов (первая валюта, которая встретилась). */
function bestPrice(product: any): { amount: number; currency: string } | null {
  const byCurrency = new Map<string, number>()

  for (const variant of product.variants ?? []) {
    for (const price of variant.prices ?? []) {
      const amount = toAmount(price.amount)
      if (amount === null || !price.currency_code) continue

      const currency = String(price.currency_code).toUpperCase()
      const current = byCurrency.get(currency)
      if (current === undefined || amount < current) {
        byCurrency.set(currency, amount)
      }
    }
  }

  const first = byCurrency.entries().next()
  if (first.done) return null

  const [currency, amount] = first.value
  return { amount, currency }
}

/**
 * JSON-LD карточки товара. Живёт в плагине, чтобы любой фронтенд получал
 * одинаковые структурированные данные и не дублировал правила schema.org.
 */
export function buildProductJsonLd(
  product: any,
  siteUrl: string = sitemapBaseUrl(),
  options: { sellerName?: string } = {}
): ProductJsonLd {
  const base = siteUrl.replace(/\/$/, "")
  const url = `${base}/products/${product.handle}`
  const price = bestPrice(product)

  const images = [product.thumbnail, ...(product.images ?? []).map((image: any) => image.url)]
    .filter((image): image is string => Boolean(image))
    .map((image) => (image.startsWith("http") ? image : `${base}${image}`))

  const uniqueImages = [...new Set(images)]

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description ?? undefined,
    image: uniqueImages.length ? uniqueImages : undefined,
    sku: product.variants?.find((variant: any) => variant.sku)?.sku ?? undefined,
    url,
    offers: price
      ? {
          "@type": "Offer",
          price: price.amount,
          priceCurrency: price.currency,
          url,
          seller: options.sellerName
            ? { "@type": "Organization", name: options.sellerName }
            : undefined,
        }
      : undefined,
  }
}
