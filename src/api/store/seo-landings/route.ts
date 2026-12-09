import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { SEO_LANDING_MODULE } from "../../../modules/seo-landing"
import type SeoLandingModuleService from "../../../modules/seo-landing/service"

/**
 * GET /store/seo-landings
 * Опубликованные непустые страницы — для главной, меню и sitemap.
 */
export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const seoService: SeoLandingModuleService = req.scope.resolve(SEO_LANDING_MODULE)

  const landings = await seoService.listLandingPages(
    { status: "published", noindex: false },
    { take: 500, order: { priority: "DESC", updated_at: "DESC" } }
  )

  res.json({
    landings: (landings as any[])
      .filter((landing) => landing.product_count > 0)
      .map((landing) => ({
        slug: landing.slug,
        title: landing.title,
        description: landing.description,
        template: landing.template,
        theme: landing.theme,
        product_count: landing.product_count,
        updated_at: landing.updated_at,
      })),
  })
}
