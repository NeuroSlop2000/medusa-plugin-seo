import type { SubscriberArgs, SubscriberConfig } from "@medusajs/framework"
import { refreshAllStats } from "../utils/generate-landings"

/**
 * Каталог изменился — пересчитываем наполненность посадочных страниц.
 * Так «фильтр пустышек» работает и без ночного джоба.
 */
export default async function productCatalogChangedHandler({
  event,
  container,
}: SubscriberArgs<{ id: string }>) {
  try {
    await refreshAllStats(container)
  } catch (error) {
    console.error(
      `[seo-landing] не удалось обновить статистику после ${event?.name}:`,
      error
    )
  }
}

export const config: SubscriberConfig = {
  event: ["product.created", "product.updated", "product.deleted"],
}
