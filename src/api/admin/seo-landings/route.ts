import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { SEO_LANDING_MODULE } from "../../../modules/seo-landing"
import type SeoLandingModuleService from "../../../modules/seo-landing/service"
import { countProducts } from "../../../utils/generate-landings"
import { isValidSlug, slugify } from "../../../utils/slugify"

/** GET /admin/seo-landings — список со всеми фильтрами и статистикой. */
export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const seoService: SeoLandingModuleService = req.scope.resolve(SEO_LANDING_MODULE)

  const page = Math.max(1, Number(req.query.page) || 1)
  const limit = Math.min(100, Number(req.query.limit) || 20)
  const filters: Record<string, unknown> = {}

  if (req.query.status) filters.status = req.query.status
  if (req.query.template) filters.template = req.query.template
  if (req.query.q) filters.q = req.query.q

  const [landings, count] = await seoService.listAndCountLandingPages(filters, {
    skip: (page - 1) * limit,
    take: limit,
    order: { updated_at: "DESC" },
  })

  res.json({
    landings,
    count,
    offset: (page - 1) * limit,
    limit,
  })
}

/** POST /admin/seo-landings — создать страницу вручную или из шаблона. */
export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const seoService: SeoLandingModuleService = req.scope.resolve(SEO_LANDING_MODULE)
  const body = (req.body ?? {}) as any

  const slug = body.slug ? slugify(body.slug) : slugify(body.title ?? "")
  if (!slug || !isValidSlug(slug)) {
    res.status(400).json({ message: "Некорректный slug (разрешены a-z, 0-9 и дефис)." })
    return
  }

  const existing = await seoService.findLandingBySlug(slug)
  if (existing) {
    res.status(409).json({ message: `Slug "${slug}" уже занят.`, landing: existing })
    return
  }

  const filters = body.filters ?? {}
  const product_count = Object.keys(filters).length
    ? await countProducts(req.scope, filters)
    : 0

  const landing = await seoService.createLandingPages({
    slug,
    title: body.title ?? slug,
    description: body.description ?? null,
    template: body.template ?? "manual",
    source_type: "manual",
    filters,
    seo: body.seo ?? {},
    theme: body.theme ?? null,
    noindex: Boolean(body.noindex),
    priority: Number(body.priority ?? 0.6),
    product_count,
    status: body.status ?? "draft",
    auto_generated: false,
    checked_at: new Date(),
  } as any)

  res.status(201).json({ landing })
}
