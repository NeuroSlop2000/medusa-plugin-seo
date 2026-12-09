import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { SEO_LANDING_MODULE } from "../../../../modules/seo-landing"
import type SeoLandingModuleService from "../../../../modules/seo-landing/service"

/**
 * GET /store/seo-landings/:slug
 * Публичная точка для SSR-фронтенда. Возвращает данные посадочной страницы.
 * Пустышки (product_count = 0) и неопубликованные страницы отдают 404,
 * alias'ы — 301-редирект.
 */
export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const seoService: SeoLandingModuleService = req.scope.resolve(SEO_LANDING_MODULE)
  const slug = String(req.params.slug ?? "").toLowerCase()

  const landing = await seoService.findLandingBySlug(slug)

  if (!landing) {
    const alias = await seoService.findAliasBySlug(slug)
    if (alias) {
      const target = alias.target_path
        ? alias.target_path
        : alias.landing_id
          ? await seoService
              .retrieveLandingPage(alias.landing_id)
              .then((l: any) => `/${l.slug}`)
              .catch(() => null)
          : null

      if (target) {
        res.redirect(alias.status_code ?? 301, target)
        return
      }
    }

    res.status(404).json({ message: "Страница не найдена." })
    return
  }

  if (landing.status !== "published" || landing.product_count === 0) {
    res.status(404).json({
      message:
        landing.status === "empty"
          ? "Пустая подборка: нет товаров, страница скрыта от индексации."
          : "Страница не опубликована.",
    })
    return
  }

  res.json({
    landing: {
      slug: landing.slug,
      title: landing.title,
      description: landing.description,
      template: landing.template,
      filters: landing.filters ?? {},
      seo: landing.seo ?? {},
      theme: landing.theme,
      product_count: landing.product_count,
      updated_at: landing.updated_at,
    },
  })
}
