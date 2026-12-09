"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.POST = POST;
const generate_landings_1 = require("../../../../utils/generate-landings");
const slugify_1 = require("../../../../utils/slugify");
/**
 * POST /store/seo-landings/search { q }
 * Вызывается витриной после поиска. Если по запросу достаточно товаров,
 * создаётся посадочная страница и она сразу попадает в sitemap.
 */
async function POST(req, res) {
    const body = (req.body ?? {});
    const query = String(body.q ?? "").trim();
    if (!query) {
        res.status(400).json({ message: "Поле q обязательно." });
        return;
    }
    const result = await (0, generate_landings_1.trackSearchQuery)(req.scope, query);
    res.json({
        ...result,
        slug: result.slug && (0, slugify_1.isValidSlug)(result.slug) ? result.slug : (0, slugify_1.slugify)(result.slug ?? ""),
    });
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicm91dGUuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi8uLi9zcmMvYXBpL3N0b3JlL3Nlby1sYW5kaW5ncy9zZWFyY2gvcm91dGUudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7QUFTQSxvQkFjQztBQXRCRCwyRUFBc0U7QUFDdEUsdURBQWdFO0FBRWhFOzs7O0dBSUc7QUFDSSxLQUFLLFVBQVUsSUFBSSxDQUFDLEdBQWtCLEVBQUUsR0FBbUI7SUFDaEUsTUFBTSxJQUFJLEdBQUcsQ0FBQyxHQUFHLENBQUMsSUFBSSxJQUFJLEVBQUUsQ0FBbUIsQ0FBQTtJQUMvQyxNQUFNLEtBQUssR0FBRyxNQUFNLENBQUMsSUFBSSxDQUFDLENBQUMsSUFBSSxFQUFFLENBQUMsQ0FBQyxJQUFJLEVBQUUsQ0FBQTtJQUV6QyxJQUFJLENBQUMsS0FBSyxFQUFFLENBQUM7UUFDWCxHQUFHLENBQUMsTUFBTSxDQUFDLEdBQUcsQ0FBQyxDQUFDLElBQUksQ0FBQyxFQUFFLE9BQU8sRUFBRSxxQkFBcUIsRUFBRSxDQUFDLENBQUE7UUFDeEQsT0FBTTtJQUNSLENBQUM7SUFFRCxNQUFNLE1BQU0sR0FBRyxNQUFNLElBQUEsb0NBQWdCLEVBQUMsR0FBRyxDQUFDLEtBQUssRUFBRSxLQUFLLENBQUMsQ0FBQTtJQUN2RCxHQUFHLENBQUMsSUFBSSxDQUFDO1FBQ1AsR0FBRyxNQUFNO1FBQ1QsSUFBSSxFQUFFLE1BQU0sQ0FBQyxJQUFJLElBQUksSUFBQSxxQkFBVyxFQUFDLE1BQU0sQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUMsTUFBTSxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsSUFBQSxpQkFBTyxFQUFDLE1BQU0sQ0FBQyxJQUFJLElBQUksRUFBRSxDQUFDO0tBQ3pGLENBQUMsQ0FBQTtBQUNKLENBQUMifQ==