"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GET = GET;
const sitemap_1 = require("../../../../utils/sitemap");
const sitemap_xml_1 = require("../../../../utils/sitemap-xml");
const ALLOWED = ["pages", "products", "search"];
/**
 * GET /seo/sitemap/:source?chunk=1
 * Готовая часть sitemap (XML) для источника pages | products | search.
 * Плагин сам проверяет границы частей и отдаёт 404 за пределами.
 */
async function GET(req, res) {
    const source = String(req.params.source ?? "");
    if (!ALLOWED.includes(source)) {
        res.status(404).json({ message: "Неизвестный источник sitemap." });
        return;
    }
    const pageSize = (0, sitemap_1.sitemapPageSize)();
    const total = await (0, sitemap_1.sitemapTotal)(req.scope, source);
    const chunks = Math.ceil(total / pageSize);
    const chunk = Math.max(1, Number(req.query.chunk ?? 1) || 1);
    if (chunks === 0 || chunk > chunks) {
        res.status(404).json({ message: "Часть sitemap не найдена." });
        return;
    }
    const { entries } = await (0, sitemap_1.sitemapChunk)(req.scope, source, (chunk - 1) * pageSize, pageSize);
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=600");
    res.send((0, sitemap_xml_1.renderUrlset)(entries));
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicm91dGUuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi8uLi9zcmMvYXBpL3Nlby9zaXRlbWFwcy9bc291cmNlXS9yb3V0ZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOztBQWdCQSxrQkF1QkM7QUF0Q0QsdURBS2tDO0FBQ2xDLCtEQUE0RDtBQUU1RCxNQUFNLE9BQU8sR0FBb0IsQ0FBQyxPQUFPLEVBQUUsVUFBVSxFQUFFLFFBQVEsQ0FBQyxDQUFBO0FBRWhFOzs7O0dBSUc7QUFDSSxLQUFLLFVBQVUsR0FBRyxDQUFDLEdBQWtCLEVBQUUsR0FBbUI7SUFDL0QsTUFBTSxNQUFNLEdBQUcsTUFBTSxDQUFDLEdBQUcsQ0FBQyxNQUFNLENBQUMsTUFBTSxJQUFJLEVBQUUsQ0FBa0IsQ0FBQTtJQUUvRCxJQUFJLENBQUMsT0FBTyxDQUFDLFFBQVEsQ0FBQyxNQUFNLENBQUMsRUFBRSxDQUFDO1FBQzlCLEdBQUcsQ0FBQyxNQUFNLENBQUMsR0FBRyxDQUFDLENBQUMsSUFBSSxDQUFDLEVBQUUsT0FBTyxFQUFFLCtCQUErQixFQUFFLENBQUMsQ0FBQTtRQUNsRSxPQUFNO0lBQ1IsQ0FBQztJQUVELE1BQU0sUUFBUSxHQUFHLElBQUEseUJBQWUsR0FBRSxDQUFBO0lBQ2xDLE1BQU0sS0FBSyxHQUFHLE1BQU0sSUFBQSxzQkFBWSxFQUFDLEdBQUcsQ0FBQyxLQUFLLEVBQUUsTUFBTSxDQUFDLENBQUE7SUFDbkQsTUFBTSxNQUFNLEdBQUcsSUFBSSxDQUFDLElBQUksQ0FBQyxLQUFLLEdBQUcsUUFBUSxDQUFDLENBQUE7SUFDMUMsTUFBTSxLQUFLLEdBQUcsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDLEVBQUUsTUFBTSxDQUFDLEdBQUcsQ0FBQyxLQUFLLENBQUMsS0FBSyxJQUFJLENBQUMsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFBO0lBRTVELElBQUksTUFBTSxLQUFLLENBQUMsSUFBSSxLQUFLLEdBQUcsTUFBTSxFQUFFLENBQUM7UUFDbkMsR0FBRyxDQUFDLE1BQU0sQ0FBQyxHQUFHLENBQUMsQ0FBQyxJQUFJLENBQUMsRUFBRSxPQUFPLEVBQUUsMkJBQTJCLEVBQUUsQ0FBQyxDQUFBO1FBQzlELE9BQU07SUFDUixDQUFDO0lBRUQsTUFBTSxFQUFFLE9BQU8sRUFBRSxHQUFHLE1BQU0sSUFBQSxzQkFBWSxFQUFDLEdBQUcsQ0FBQyxLQUFLLEVBQUUsTUFBTSxFQUFFLENBQUMsS0FBSyxHQUFHLENBQUMsQ0FBQyxHQUFHLFFBQVEsRUFBRSxRQUFRLENBQUMsQ0FBQTtJQUUzRixHQUFHLENBQUMsU0FBUyxDQUFDLGNBQWMsRUFBRSxnQ0FBZ0MsQ0FBQyxDQUFBO0lBQy9ELEdBQUcsQ0FBQyxTQUFTLENBQUMsZUFBZSxFQUFFLHFCQUFxQixDQUFDLENBQUE7SUFDckQsR0FBRyxDQUFDLElBQUksQ0FBQyxJQUFBLDBCQUFZLEVBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQTtBQUNqQyxDQUFDIn0=