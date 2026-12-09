import { defineRouteConfig } from "@medusajs/admin-sdk"
import { Code } from "@medusajs/icons"
import { Container, Heading, Text } from "@medusajs/ui"
import { useEffect, useState } from "react"

interface ProductJsonLd {
  id: string
  title: string
  handle: string
  jsonld: Record<string, unknown> | null
  error?: string | null
}

/** Страница плагина: JSON-LD, который получают карточки товаров. */
function SeoJsonLdPage() {
  const [products, setProducts] = useState<ProductJsonLd[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true

    fetch("/admin/seo/jsonld/products?limit=20", { credentials: "include" })
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return (await res.json()) as { products: ProductJsonLd[] }
      })
      .then((data) => {
        if (active) setProducts(data.products ?? [])
      })
      .catch((err) => {
        if (active) setError(String(err))
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  return (
    <Container className="p-0">
      <div className="px-6 py-4">
        <Heading level="h1">SEO JSON-LD</Heading>
        <Text size="small" className="text-ui-fg-subtle">
          Структурированные данные Product, которые плагин отдаёт витрине
        </Text>
      </div>

      <div className="px-6 pb-8 space-y-4">
        {loading && <Text size="small">Загрузка…</Text>}
        {error && <Text size="small">Ошибка: {error}</Text>}
        {!loading && !error && products.length === 0 && (
          <Text size="small">Нет опубликованных товаров.</Text>
        )}

        {products.map((product) => (
          <div key={product.id} className="rounded-lg border border-ui-border-base p-4">
            <div className="mb-2">
              <Text weight="plus">{product.title}</Text>
              <Text size="small" className="text-ui-fg-subtle">
                /products/{product.handle}
              </Text>
            </div>
            <pre className="overflow-x-auto rounded bg-ui-bg-subtle p-3 text-xs">
              {product.jsonld
                ? JSON.stringify(product.jsonld, null, 2)
                : `JSON-LD не сгенерирован${product.error ? `: ${product.error}` : ""}`}
            </pre>
          </div>
        ))}
      </div>
    </Container>
  )
}

export const config = defineRouteConfig({
  label: "SEO JSON-LD",
  icon: Code,
})

export default SeoJsonLdPage
