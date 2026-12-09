"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GET = GET;
const seo_landing_1 = require("../../../../modules/seo-landing");
/**
 * GET /store/seo-landings/:slug
 * Публичная точка для SSR-фронтенда. Возвращает данные посадочной страницы.
 * Пустышки (product_count = 0) и неопубликованные страницы отдают 404,
 * alias'ы — 301-редирект.
 */
async function GET(req, res) {
    const seoService = req.scope.resolve(seo_landing_1.SEO_LANDING_MODULE);
    const slug = String(req.params.slug ?? "").toLowerCase();
    const landing = await seoService.findLandingBySlug(slug);
    if (!landing) {
        const alias = await seoService.findAliasBySlug(slug);
        if (alias) {
            const target = alias.target_path
                ? alias.target_path
                : alias.landing_id
                    ? await seoService
                        .retrieveLandingPage(alias.landing_id)
                        .then((l) => `/${l.slug}`)
                        .catch(() => null)
                    : null;
            if (target) {
                res.redirect(alias.status_code ?? 301, target);
                return;
            }
        }
        res.status(404).json({ message: "Страница не найдена." });
        return;
    }
    if (landing.status !== "published" || landing.product_count === 0) {
        res.status(404).json({
            message: landing.status === "empty"
                ? "Пустая подборка: нет товаров, страница скрыта от индексации."
                : "Страница не опубликована.",
        });
        return;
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
    });
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicm91dGUuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi8uLi9zcmMvYXBpL3N0b3JlL3Nlby1sYW5kaW5ncy9bc2x1Z10vcm91dGUudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7QUFVQSxrQkFtREM7QUE1REQsaUVBQW9FO0FBR3BFOzs7OztHQUtHO0FBQ0ksS0FBSyxVQUFVLEdBQUcsQ0FBQyxHQUFrQixFQUFFLEdBQW1CO0lBQy9ELE1BQU0sVUFBVSxHQUE0QixHQUFHLENBQUMsS0FBSyxDQUFDLE9BQU8sQ0FBQyxnQ0FBa0IsQ0FBQyxDQUFBO0lBQ2pGLE1BQU0sSUFBSSxHQUFHLE1BQU0sQ0FBQyxHQUFHLENBQUMsTUFBTSxDQUFDLElBQUksSUFBSSxFQUFFLENBQUMsQ0FBQyxXQUFXLEVBQUUsQ0FBQTtJQUV4RCxNQUFNLE9BQU8sR0FBRyxNQUFNLFVBQVUsQ0FBQyxpQkFBaUIsQ0FBQyxJQUFJLENBQUMsQ0FBQTtJQUV4RCxJQUFJLENBQUMsT0FBTyxFQUFFLENBQUM7UUFDYixNQUFNLEtBQUssR0FBRyxNQUFNLFVBQVUsQ0FBQyxlQUFlLENBQUMsSUFBSSxDQUFDLENBQUE7UUFDcEQsSUFBSSxLQUFLLEVBQUUsQ0FBQztZQUNWLE1BQU0sTUFBTSxHQUFHLEtBQUssQ0FBQyxXQUFXO2dCQUM5QixDQUFDLENBQUMsS0FBSyxDQUFDLFdBQVc7Z0JBQ25CLENBQUMsQ0FBQyxLQUFLLENBQUMsVUFBVTtvQkFDaEIsQ0FBQyxDQUFDLE1BQU0sVUFBVTt5QkFDYixtQkFBbUIsQ0FBQyxLQUFLLENBQUMsVUFBVSxDQUFDO3lCQUNyQyxJQUFJLENBQUMsQ0FBQyxDQUFNLEVBQUUsRUFBRSxDQUFDLElBQUksQ0FBQyxDQUFDLElBQUksRUFBRSxDQUFDO3lCQUM5QixLQUFLLENBQUMsR0FBRyxFQUFFLENBQUMsSUFBSSxDQUFDO29CQUN0QixDQUFDLENBQUMsSUFBSSxDQUFBO1lBRVYsSUFBSSxNQUFNLEVBQUUsQ0FBQztnQkFDWCxHQUFHLENBQUMsUUFBUSxDQUFDLEtBQUssQ0FBQyxXQUFXLElBQUksR0FBRyxFQUFFLE1BQU0sQ0FBQyxDQUFBO2dCQUM5QyxPQUFNO1lBQ1IsQ0FBQztRQUNILENBQUM7UUFFRCxHQUFHLENBQUMsTUFBTSxDQUFDLEdBQUcsQ0FBQyxDQUFDLElBQUksQ0FBQyxFQUFFLE9BQU8sRUFBRSxzQkFBc0IsRUFBRSxDQUFDLENBQUE7UUFDekQsT0FBTTtJQUNSLENBQUM7SUFFRCxJQUFJLE9BQU8sQ0FBQyxNQUFNLEtBQUssV0FBVyxJQUFJLE9BQU8sQ0FBQyxhQUFhLEtBQUssQ0FBQyxFQUFFLENBQUM7UUFDbEUsR0FBRyxDQUFDLE1BQU0sQ0FBQyxHQUFHLENBQUMsQ0FBQyxJQUFJLENBQUM7WUFDbkIsT0FBTyxFQUNMLE9BQU8sQ0FBQyxNQUFNLEtBQUssT0FBTztnQkFDeEIsQ0FBQyxDQUFDLDhEQUE4RDtnQkFDaEUsQ0FBQyxDQUFDLDJCQUEyQjtTQUNsQyxDQUFDLENBQUE7UUFDRixPQUFNO0lBQ1IsQ0FBQztJQUVELEdBQUcsQ0FBQyxJQUFJLENBQUM7UUFDUCxPQUFPLEVBQUU7WUFDUCxJQUFJLEVBQUUsT0FBTyxDQUFDLElBQUk7WUFDbEIsS0FBSyxFQUFFLE9BQU8sQ0FBQyxLQUFLO1lBQ3BCLFdBQVcsRUFBRSxPQUFPLENBQUMsV0FBVztZQUNoQyxRQUFRLEVBQUUsT0FBTyxDQUFDLFFBQVE7WUFDMUIsT0FBTyxFQUFFLE9BQU8sQ0FBQyxPQUFPLElBQUksRUFBRTtZQUM5QixHQUFHLEVBQUUsT0FBTyxDQUFDLEdBQUcsSUFBSSxFQUFFO1lBQ3RCLEtBQUssRUFBRSxPQUFPLENBQUMsS0FBSztZQUNwQixhQUFhLEVBQUUsT0FBTyxDQUFDLGFBQWE7WUFDcEMsVUFBVSxFQUFFLE9BQU8sQ0FBQyxVQUFVO1NBQy9CO0tBQ0YsQ0FBQyxDQUFBO0FBQ0osQ0FBQyJ9