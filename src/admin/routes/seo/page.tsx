import { defineRouteConfig } from "@medusajs/admin-sdk"
import { Globe } from "@medusajs/icons"
import {
  Badge,
  Button,
  Container,
  Heading,
  Table,
  Text,
  Toaster,
  toast,
} from "@medusajs/ui"
import { useCallback, useEffect, useState } from "react"

interface Landing {
  id: string
  slug: string
  title: string
  template: string
  status: string
  product_count: number
  noindex: boolean
  updated_at: string
}

const statusColor: Record<string, "green" | "orange" | "red" | "grey"> = {
  published: "green",
  empty: "orange",
  draft: "grey",
  archived: "red",
}

function SeoLandingsPage() {
  const [landings, setLandings] = useState<Landing[]>([])
  const [count, setCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch("/admin/seo-landings?limit=100", { credentials: "include" })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = (await res.json()) as { landings: Landing[]; count: number }
      setLandings(data.landings ?? [])
      setCount(data.count ?? 0)
    } catch (error) {
      toast.error("Не удалось загрузить страницы: " + String(error))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const generate = async () => {
    setBusy(true)
    try {
      const res = await fetch("/admin/seo-landings/generate", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: "{}",
      })
      const result = (await res.json()) as { created: number; updated: number }
      toast.success(`Готово: создано ${result.created}, обновлено ${result.updated}`)
      await load()
    } catch (error) {
      toast.error("Ошибка генерации: " + String(error))
    } finally {
      setBusy(false)
    }
  }

  const remove = async (id: string) => {
    if (!confirm("Удалить посадочную страницу?")) return
    try {
      const res = await fetch(`/admin/seo-landings/${id}`, {
        method: "DELETE",
        credentials: "include",
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      toast.success("Страница удалена")
      await load()
    } catch (error) {
      toast.error("Не удалось удалить: " + String(error))
    }
  }

  return (
    <Container className="p-0">
      <div className="flex items-center justify-between px-6 py-4">
        <div>
          <Heading level="h1">SEO Landings</Heading>
          <Text size="small" className="text-ui-fg-subtle">
            {count} страниц в таблице slugs
          </Text>
        </div>
        <Button variant="secondary" onClick={generate} isLoading={busy}>
          Сгенерировать из каталога
        </Button>
      </div>

      <Table>
        <Table.Header>
          <Table.Row>
            <Table.HeaderCell>Slug</Table.HeaderCell>
            <Table.HeaderCell>Заголовок</Table.HeaderCell>
            <Table.HeaderCell>Шаблон</Table.HeaderCell>
            <Table.HeaderCell>Статус</Table.HeaderCell>
            <Table.HeaderCell>Товаров</Table.HeaderCell>
            <Table.HeaderCell />
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {loading ? (
            <Table.Row>
              <Table.Cell colSpan={6}>
                <Text size="small" className="text-ui-fg-subtle">
                  Загрузка…
                </Text>
              </Table.Cell>
            </Table.Row>
          ) : landings.length === 0 ? (
            <Table.Row>
              <Table.Cell colSpan={6}>
                <Text size="small" className="text-ui-fg-subtle">
                  Пока нет страниц. Нажмите «Сгенерировать из каталога».
                </Text>
              </Table.Cell>
            </Table.Row>
          ) : (
            landings.map((landing) => (
              <Table.Row key={landing.id}>
                <Table.Cell>
                  <Text size="small" weight="plus">
                    /{landing.slug}
                  </Text>
                </Table.Cell>
                <Table.Cell>{landing.title}</Table.Cell>
                <Table.Cell>
                  <Badge size="2xsmall">{landing.template}</Badge>
                </Table.Cell>
                <Table.Cell>
                  <Badge size="2xsmall" color={statusColor[landing.status] ?? "grey"}>
                    {landing.status}
                  </Badge>
                </Table.Cell>
                <Table.Cell>{landing.product_count}</Table.Cell>
                <Table.Cell>
                  <Button size="small" variant="transparent" onClick={() => remove(landing.id)}>
                    Удалить
                  </Button>
                </Table.Cell>
              </Table.Row>
            ))
          )}
        </Table.Body>
      </Table>
      <Toaster />
    </Container>
  )
}

export const config = defineRouteConfig({
  label: "SEO Landings",
  icon: Globe,
})

export default SeoLandingsPage
