"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GET = GET;
exports.POST = POST;
const seo_landing_1 = require("../../../modules/seo-landing");
const generate_landings_1 = require("../../../utils/generate-landings");
const slugify_1 = require("../../../utils/slugify");
/** GET /admin/seo-landings — список со всеми фильтрами и статистикой. */
async function GET(req, res) {
    const seoService = req.scope.resolve(seo_landing_1.SEO_LANDING_MODULE);
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Number(req.query.limit) || 20);
    const filters = {};
    if (req.query.status)
        filters.status = req.query.status;
    if (req.query.template)
        filters.template = req.query.template;
    if (req.query.q)
        filters.q = req.query.q;
    const [landings, count] = await seoService.listAndCountLandingPages(filters, {
        skip: (page - 1) * limit,
        take: limit,
        order: { updated_at: "DESC" },
    });
    res.json({
        landings,
        count,
        offset: (page - 1) * limit,
        limit,
    });
}
/** POST /admin/seo-landings — создать страницу вручную или из шаблона. */
async function POST(req, res) {
    const seoService = req.scope.resolve(seo_landing_1.SEO_LANDING_MODULE);
    const body = (req.body ?? {});
    const slug = body.slug ? (0, slugify_1.slugify)(body.slug) : (0, slugify_1.slugify)(body.title ?? "");
    if (!slug || !(0, slugify_1.isValidSlug)(slug)) {
        res.status(400).json({ message: "Некорректный slug (разрешены a-z, 0-9 и дефис)." });
        return;
    }
    const existing = await seoService.findLandingBySlug(slug);
    if (existing) {
        res.status(409).json({ message: `Slug "${slug}" уже занят.`, landing: existing });
        return;
    }
    const filters = body.filters ?? {};
    const product_count = Object.keys(filters).length
        ? await (0, generate_landings_1.countProducts)(req.scope, filters)
        : 0;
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
    });
    res.status(201).json({ landing });
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicm91dGUuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvYXBpL2FkbWluL3Nlby1sYW5kaW5ncy9yb3V0ZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOztBQU9BLGtCQXVCQztBQUdELG9CQXVDQztBQXZFRCw4REFBaUU7QUFFakUsd0VBQWdFO0FBQ2hFLG9EQUE2RDtBQUU3RCx5RUFBeUU7QUFDbEUsS0FBSyxVQUFVLEdBQUcsQ0FBQyxHQUFrQixFQUFFLEdBQW1CO0lBQy9ELE1BQU0sVUFBVSxHQUE0QixHQUFHLENBQUMsS0FBSyxDQUFDLE9BQU8sQ0FBQyxnQ0FBa0IsQ0FBQyxDQUFBO0lBRWpGLE1BQU0sSUFBSSxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQyxFQUFFLE1BQU0sQ0FBQyxHQUFHLENBQUMsS0FBSyxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFBO0lBQ3JELE1BQU0sS0FBSyxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsR0FBRyxFQUFFLE1BQU0sQ0FBQyxHQUFHLENBQUMsS0FBSyxDQUFDLEtBQUssQ0FBQyxJQUFJLEVBQUUsQ0FBQyxDQUFBO0lBQzFELE1BQU0sT0FBTyxHQUE0QixFQUFFLENBQUE7SUFFM0MsSUFBSSxHQUFHLENBQUMsS0FBSyxDQUFDLE1BQU07UUFBRSxPQUFPLENBQUMsTUFBTSxHQUFHLEdBQUcsQ0FBQyxLQUFLLENBQUMsTUFBTSxDQUFBO0lBQ3ZELElBQUksR0FBRyxDQUFDLEtBQUssQ0FBQyxRQUFRO1FBQUUsT0FBTyxDQUFDLFFBQVEsR0FBRyxHQUFHLENBQUMsS0FBSyxDQUFDLFFBQVEsQ0FBQTtJQUM3RCxJQUFJLEdBQUcsQ0FBQyxLQUFLLENBQUMsQ0FBQztRQUFFLE9BQU8sQ0FBQyxDQUFDLEdBQUcsR0FBRyxDQUFDLEtBQUssQ0FBQyxDQUFDLENBQUE7SUFFeEMsTUFBTSxDQUFDLFFBQVEsRUFBRSxLQUFLLENBQUMsR0FBRyxNQUFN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