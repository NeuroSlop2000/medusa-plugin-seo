"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GET = GET;
const sitemap_1 = require("../../../../../utils/sitemap");
/**
 * GET /store/seo-landings/sitemap/products?offset=0&limit=10000
 * Карточки опубликованных товаров.
 */
async function GET(req, res) {
    const offset = Math.max(0, Number(req.query.offset) || 0);
    const limit = Math.min((0, sitemap_1.sitemapPageSize)(), Math.max(1, Number(req.query.limit) || (0, sitemap_1.sitemapPageSize)()));
    const { entries, total } = await (0, sitemap_1.sitemapChunk)(req.scope, "products", offset, limit);
    res.json({
        source: "products",
        offset,
        limit,
        total,
        next_offset: offset + entries.length,
        done: offset + entries.length >= total,
        entries,
    });
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicm91dGUuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9zcmMvYXBpL3N0b3JlL3Nlby1sYW5kaW5ncy9zaXRlbWFwL3Byb2R1Y3RzL3JvdXRlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7O0FBT0Esa0JBa0JDO0FBeEJELDBEQUE0RTtBQUU1RTs7O0dBR0c7QUFDSSxLQUFLLFVBQVUsR0FBRyxDQUFDLEdBQWtCLEVBQUUsR0FBbUI7SUFDL0QsTUFBTSxNQUFNLEdBQUcsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDLEVBQUUsTUFBTSxDQUFDLEdBQUcsQ0FBQyxLQUFLLENBQUMsTUFBTSxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUE7SUFDekQsTUFBTSxLQUFLLEdBQUcsSUFBSSxDQUFDLEdBQUcsQ0FDcEIsSUFBQSx5QkFBZSxHQUFFLEVBQ2pCLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQyxFQUFFLE1BQU0sQ0FBQyxHQUFHLENBQUMsS0FBSyxDQUFDLEtBQUssQ0FBQyxJQUFJLElBQUEseUJBQWUsR0FBRSxDQUFDLENBQzFELENBQUE7SUFFRCxNQUFNLEVBQUUsT0FBTyxFQUFFLEtBQUssRUFBRSxHQUFHLE1BQU0sSUFBQSxzQkFBWSxFQUFDLEdBQUcsQ0FBQyxLQUFLLEVBQUUsVUFBVSxFQUFFLE1BQU0sRUFBRSxLQUFLLENBQUMsQ0FBQTtJQUVuRixHQUFHLENBQUMsSUFBSSxDQUFDO1FBQ1AsTUFBTSxFQUFFLFVBQVU7UUFDbEIsTUFBTTtRQUNOLEtBQUs7UUFDTCxLQUFLO1FBQ0wsV0FBVyxFQUFFLE1BQU0sR0FBRyxPQUFPLENBQUMsTUFBTTtRQUNwQyxJQUFJLEVBQUUsTUFBTSxHQUFHLE9BQU8sQ0FBQyxNQUFNLElBQUksS0FBSztRQUN0QyxPQUFPO0tBQ1IsQ0FBQyxDQUFBO0FBQ0osQ0FBQyJ9