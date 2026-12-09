import type { MedusaContainer } from "@medusajs/framework/types"
import { refreshAllStats } from "../utils/generate-landings"

/** Страховка: раз в 30 минут пересчитываем наполненность всех страниц. */
export default async function syncSeoLandingsJob(container: MedusaContainer) {
  const result = await refreshAllStats(container)
  console.log(
    `[seo-landing] проверено ${result.checked} страниц, помечено пустыми: ${result.markedEmpty}`
  )
}

export const config = {
  name: "sync-seo-landings",
  schedule: "*/30 * * * *",
}
