"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GET = GET;
const sitemap_1 = require("../../../../utils/sitemap");
/**
 * GET /store/seo-landings/sitemap
 * Метаданные для sitemap-индекса: сколько записей в каждом источнике
 * и на сколько частей их делить.
 */
async function GET(req, res) {
    const pageSize = (0, sitemap_1.sitemapPageSize)();
    const sources = [];
    for (const source of sitemap_1.SITEMAP_SOURCES) {
        const total = await (0, sitemap_1.sitemapTotal)(req.scope, source);
        sources.push({
            source,
            total,
            chunks: Math.ceil(total / pageSize),
        });
    }
    res.json({
        page_size: pageSize,
        max_urls: Number(process.env.SEO_SITEMAP_MAX_URLS ?? 10000),
        max_bytes: Number(process.env.SEO_SITEMAP_MAX_BYTES ?? 20 * 1024 * 1024),
        sources,
    });
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicm91dGUuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi8uLi9zcmMvYXBpL3N0b3JlL3Nlby1sYW5kaW5ncy9zaXRlbWFwL3JvdXRlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7O0FBWUEsa0JBbUJDO0FBOUJELHVEQUlrQztBQUVsQzs7OztHQUlHO0FBQ0ksS0FBSyxVQUFVLEdBQUcsQ0FBQyxHQUFrQixFQUFFLEdBQW1CO0lBQy9ELE1BQU0sUUFBUSxHQUFHLElBQUEseUJBQWUsR0FBRSxDQUFBO0lBRWxDLE1BQU0sT0FBTyxHQUF3RCxFQUFFLENBQUE7SUFDdkUsS0FBSyxNQUFNLE1BQU0sSUFBSSx5QkFBZSxFQUFFLENBQUM7UUFDckMsTUFBTSxLQUFLLEdBQUcsTUFBTSxJQUFBLHNCQUFZLEVBQUMsR0FBRyxDQUFDLEtBQUssRUFBRSxNQUFNLENBQUMsQ0FBQTtRQUNuRCxPQUFPLENBQUMsSUFBSSxDQUFDO1lBQ1gsTUFBTTtZQUNOLEtBQUs7WUFDTCxNQUFNLEVBQUUsSUFBSSxDQUFDLElBQUksQ0FBQyxLQUFLLEdBQUcsUUFBUSxDQUFDO1NBQ3BDLENBQUMsQ0FBQTtJQUNKLENBQUM7SUFFRCxHQUFHLENBQUMsSUFBSSxDQUFDO1FBQ1AsU0FBUyxFQUFFLFFBQVE7UUFDbkIsUUFBUSxFQUFFLE1BQU0sQ0FBQyxPQUFPLENBQUMsR0FBRyxDQUFDLG9CQUFvQixJQUFJLEtBQUssQ0FBQztRQUMzRCxTQUFTLEVBQUUsTUFBTSxDQUFDLE9BQU8sQ0FBQyxHQUFHLENBQUMscUJBQXFCLElBQUksRUFBRSxHQUFHLElBQUksR0FBRyxJQUFJLENBQUM7UUFDeEUsT0FBTztLQUNSLENBQUMsQ0FBQTtBQUNKLENBQUMifQ==