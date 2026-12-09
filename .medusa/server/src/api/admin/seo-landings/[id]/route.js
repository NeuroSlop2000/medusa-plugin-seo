"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GET = GET;
exports.POST = POST;
exports.DELETE = DELETE;
const seo_landing_1 = require("../../../../modules/seo-landing");
const generate_landings_1 = require("../../../../utils/generate-landings");
const slugify_1 = require("../../../../utils/slugify");
/** GET /admin/seo-landings/:id */
async function GET(req, res) {
    const seoService = req.scope.resolve(seo_landing_1.SEO_LANDING_MODULE);
    const landing = await seoService.retrieveLandingPage(req.params.id);
    if (!landing || landing.deleted_at) {
        res.status(404).json({ message: "Страница не найдена." });
        return;
    }
    res.json({ landing });
}
/** POST /admin/seo-landings/:id — обновление; ручные правки фиксируются. */
async function POST(req, res) {
    const seoService = req.scope.resolve(seo_landing_1.SEO_LANDING_MODULE);
    const body = (req.body ?? {});
    const current = (await seoService.retrieveLandingPage(req.params.id));
    if (!current || current.deleted_at) {
        res.status(404).json({ message: "Страница не найдена." });
        return;
    }
    const update = { id: current.id };
    if (body.slug !== undefined) {
        const slug = (0, slugify_1.slugify)(body.slug);
        if (!(0, slugify_1.isValidSlug)(slug)) {
            res.status(400).json({ message: "Некорректный slug." });
            return;
        }
        const clash = await seoService.findLandingBySlug(slug);
        if (clash && clash.id !== current.id) {
            res.status(409).json({ message: `Slug "${slug}" уже занят.` });
            return;
        }
        update.slug = slug;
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
        if (body[key] !== undefined)
            update[key] = body[key];
    }
    if (body.filters !== undefined) {
        update.filters = body.filters;
        update.product_count = await (0, generate_landings_1.countProducts)(req.scope, body.filters);
    }
    // Любая ручная правка помечает страницу как ручную, чтобы синхронизация её не перетёрла.
    update.auto_generated = false;
    const landing = await seoService.updateLandingPages(update);
    res.json({ landing });
}
/** DELETE /admin/seo-landings/:id */
async function DELETE(req, res) {
    const seoService = req.scope.resolve(seo_landing_1.SEO_LANDING_MODULE);
    await seoService.deleteLandingPages(req.params.id);
    res.status(200).json({ id: req.params.id, deleted: true });
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicm91dGUuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi8uLi9zcmMvYXBpL2FkbWluL3Nlby1sYW5kaW5ncy9baWRdL3JvdXRlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7O0FBT0Esa0JBVUM7QUFHRCxvQkFpREM7QUFHRCx3QkFJQztBQTNFRCxpRUFBb0U7QUFFcEUsMkVBQW1FO0FBQ25FLHVEQUFnRTtBQUVoRSxrQ0FBa0M7QUFDM0IsS0FBSyxVQUFVLEdBQUcsQ0FBQyxHQUFrQixFQUFFLEdBQW1CO0lBQy9ELE1BQU0sVUFBVSxHQUE0QixHQUFHLENBQUMsS0FBSyxDQUFDLE9BQU8sQ0FBQyxnQ0FBa0IsQ0FBQyxDQUFBO0lBQ2pGLE1BQU0sT0FBTyxHQUFHLE1BQU0sVUFBVSxDQUFDLG1CQUFtQixDQUFDLEdBQUcsQ0FBQyxNQUFNLENBQUMsRUFBRSxDQUFDLENBQUE7SUFFbkUsSUFBSSxDQUFDLE9BQU8sSUFBSyxPQUFlLENBQUMsVUFBVSxFQUFFLENBQUM7UUFDNUMsR0FBRyxDQUFDLE1BQU0sQ0FBQyxHQUFHLENBQUMsQ0FBQyxJQUFJLENBQUMsRUFBRSxPQUFPLEVBQUUsc0JBQXNCLEVBQUUsQ0FBQyxDQUFBO1FBQ3pELE9BQU07SUFDUixDQUFDO0lBRUQsR0FBRyxDQUFDLElBQUksQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLENBQUE7QUFDdkIsQ0FBQztBQUVELDRFQUE0RTtBQUNyRSxLQUFLLFVBQVUsSUFBSSxDQUFDLEdBQWtCLEVBQUUsR0FBbUI7SUFDaEUsTUFBTSxVQUFVLEdBQTRCLEdBQUcsQ0FBQyxLQUFLLENBQUMsT0FBTyxDQUFDLGdDQUFrQixDQUFDLENBQUE7SUFDakYsTUFBTSxJQUFJLEdBQUcsQ0FBQyxHQUFHLENBQUMsSUFBSSxJQUFJLEVBQUUsQ0FBUSxDQUFBO0lBQ3BDLE1BQU0sT0FBTyxHQUFHLENBQUMsTUFBTSxVQUFVLENBQUMsbUJBQW1CLENBQUMsR0FBRyxDQUFDLE1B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