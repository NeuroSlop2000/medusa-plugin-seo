"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GET = GET;
const sitemap_1 = require("../../../../../utils/sitemap");
/**
 * GET /store/seo-landings/sitemap/pages?offset=0&limit=10000
 * Посадочные страницы каталога (без поисковых подборок).
 */
async function GET(req, res) {
    const offset = Math.max(0, Number(req.query.offset) || 0);
    const limit = Math.min((0, sitemap_1.sitemapPageSize)(), Math.max(1, Number(req.query.limit) || (0, sitemap_1.sitemapPageSize)()));
    const { entries, total } = await (0, sitemap_1.sitemapChunk)(req.scope, "pages", offset, limit);
    res.json({
        source: "pages",
        offset,
        limit,
        total,
        next_offset: offset + entries.length,
        done: offset + entries.length >= total,
        entries,
    });
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicm91dGUuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9zcmMvYXBpL3N0b3JlL3Nlby1sYW5kaW5ncy9zaXRlbWFwL3BhZ2VzL3JvdXRlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7O0FBT0Esa0JBa0JDO0FBeEJELDBEQUE0RTtBQUU1RTs7O0dBR0c7QUFDSSxLQUFLLFVBQVUsR0FBRyxDQUFDLEdBQWtCLEVBQUUsR0FBbUI7SUFDL0QsTUFBTSxNQUFNLEdBQUcsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDLEVBQUUsTUFBTSxDQUFDLEdBQUcsQ0FBQyxLQUFLLENBQUMsTUFBTSxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUE7SUFDekQsTUFBTSxLQUFLLEdBQUcsSUFBSSxDQUFDLEdBQUcsQ0FDcEIsSUFBQSx5QkFBZSxHQUFFLEVBQ2pCLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQyxFQUFFLE1BQU0sQ0FBQyxHQUFHLENBQUMsS0FBSyxDQUFDLEtBQUssQ0FBQyxJQUFJLElBQUEseUJBQWUsR0FBRSxDQUFDLENBQzFELENBQUE7SUFFRCxNQUFNLEVBQUUsT0FBTyxFQUFFLEtBQUssRUFBRSxHQUFHLE1BQU0sSUFBQSxzQkFBWSxFQUFDLEdBQUcsQ0FBQyxLQUFLLEVBQUUsT0FBTyxFQUFFLE1BQU0sRUFBRSxLQUFLLENBQUMsQ0FBQTtJQUVoRixHQUFHLENBQUMsSUFBSSxDQUFDO1FBQ1AsTUFBTSxFQUFFLE9BQU87UUFDZixNQUFNO1FBQ04sS0FBSztRQUNMLEtBQUs7UUFDTCxXQUFXLEVBQUUsTUFBTSxHQUFHLE9BQU8sQ0FBQyxNQUFNO1FBQ3BDLElBQUksRUFBRSxNQUFNLEdBQUcsT0FBTyxDQUFDLE1BQU0sSUFBSSxLQUFLO1FBQ3RDLE9BQU87S0FDUixDQUFDLENBQUE7QUFDSixDQUFDIn0=