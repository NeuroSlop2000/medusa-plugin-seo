"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GET = GET;
const sitemap_1 = require("../../../../../utils/sitemap");
/**
 * GET /store/seo-landings/sitemap/search?offset=0&limit=10000
 * Поисковые подборки — самый быстрорастущий источник, поэтому отдельно.
 */
async function GET(req, res) {
    const offset = Math.max(0, Number(req.query.offset) || 0);
    const limit = Math.min((0, sitemap_1.sitemapPageSize)(), Math.max(1, Number(req.query.limit) || (0, sitemap_1.sitemapPageSize)()));
    const { entries, total } = await (0, sitemap_1.sitemapChunk)(req.scope, "search", offset, limit);
    res.json({
        source: "search",
        offset,
        limit,
        total,
        next_offset: offset + entries.length,
        done: offset + entries.length >= total,
        entries,
    });
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicm91dGUuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9zcmMvYXBpL3N0b3JlL3Nlby1sYW5kaW5ncy9zaXRlbWFwL3NlYXJjaC9yb3V0ZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOztBQU9BLGtCQWtCQztBQXhCRCwwREFBNEU7QUFFNUU7OztHQUdHO0FBQ0ksS0FBSyxVQUFVLEdBQUcsQ0FBQyxHQUFrQixFQUFFLEdBQW1CO0lBQy9ELE1BQU0sTUFBTSxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQyxFQUFFLE1BQU0sQ0FBQyxHQUFHLENBQUMsS0FBSyxDQUFDLE1BQU0sQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFBO0lBQ3pELE1BQU0sS0FBSyxHQUFHLElBQUksQ0FBQyxHQUFHLENBQ3BCLElBQUEseUJBQWUsR0FBRSxFQUNqQixJQUFJLENBQUMsR0FBRyxDQUFDLENBQUMsRUFBRSxNQUFNLENBQUMsR0FBRyxDQUFDLEtBQUssQ0FBQyxLQUFLLENBQUMsSUFBSSxJQUFBLHlCQUFlLEdBQUUsQ0FBQyxDQUMxRCxDQUFBO0lBRUQsTUFBTSxFQUFFLE9BQU8sRUFBRSxLQUFLLEVBQUUsR0FBRyxNQUFNLElBQUEsc0JBQVksRUFBQyxHQUFHLENBQUMsS0FBSyxFQUFFLFFBQVEsRUFBRSxNQUFNLEVBQUUsS0FBSyxDQUFDLENBQUE7SUFFakYsR0FBRyxDQUFDLElBQUksQ0FBQztRQUNQLE1BQU0sRUFBRSxRQUFRO1FBQ2hCLE1BQU07UUFDTixLQUFLO1FBQ0wsS0FBSztRQUNMLFdBQVcsRUFBRSxNQUFNLEdBQUcsT0FBTyxDQUFDLE1BQU07UUFDcEMsSUFBSSxFQUFFLE1BQU0sR0FBRyxPQUFPLENBQUMsTUFBTSxJQUFJLEtBQUs7UUFDdEMsT0FBTztLQUNSLENBQUMsQ0FBQTtBQUNKLENBQUMifQ==