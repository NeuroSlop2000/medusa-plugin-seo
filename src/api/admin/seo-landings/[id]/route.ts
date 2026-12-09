import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { SEO_LANDING_MODULE } from "../../../../modules/seo-landing"
import type SeoLandingModuleService from "../../../../modules/seo-landing/service"
import { countProducts } from "../../../../utils/generate-landings"
import { isValidSlug, slugify } from "../../../../utils/slugify"

/** GET /admin/seo-landings/:id */
export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const seoService: SeoLandingModuleService = req.scope.resolve(SEO_LANDING_MODULE)
  const landing = await seoService.retrieveLandingPage(req.params.id)

  if (!landing || (landing as any).deleted_at) {
    res.status(404).json({ message: "Страница не найдена." })
    return
  }

  res.json({ landing })
}

/** POST /admin/seo-landings/:id — обновление; ручные правки фиксируются. */
export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const seoService: SeoLandingModuleService = req.scope.resolve(SEO_LANDING_MODULE)
  const body = (req.body ?? {}) as any
  const current = (await seoService.retrieveLandingPage(req.params.id)) as any

  if (!current || current.deleted_at) {
    res.status(404).json({ message: "Страница не найдена." })
    return
  }

  const update: Record<string, unknown> = { id: current.id }

  if (body.slug !== undefined) {
    const slug = slugify(body.slug)
    if (!isValidSlug(slug)) {
      res.status(400).json({ message: "Некорректный slug." })
      return
    }
    const clash = await seoService.findLandingBySlug(slug)
    if (clash && clash.id !== current.id) {
      res.status(409).json({ message: `Slug "${slug}" уже занят.` })
      return
    }
    update.slug = slug
  }

  for (const key of [
    "title",
    "description",
    "template",
    "seo",
    "theme",
    "noindex",
    "priority",
    "status",
  ]) {
    if (body[key] !== undefined) update[key] = body[key]
  }

  if (body.filters !== undefined) {
    update.filters = body.filters
    update.product_count = await countProducts(req.scope, body.filters)
  }

  // Любая ручная правка помечает страницу как ручную, чтобы синхронизация её не перетёрла.
  update.auto_generated = false

  const landing = await seoService.updateLandingPages(update as any)
  res.json({ landing })
}

/** DELETE /admin/seo-landings/:id */
export async function DELETE(req: MedusaRequest, res: MedusaResponse) {
  const seoService: SeoLandingModuleService = req.scope.resolve(SEO_LANDING_MODULE)
  await seoService.deleteLandingPages(req.params.id)
  res.status(200).json({ id: req.params.id, deleted: true })
}
