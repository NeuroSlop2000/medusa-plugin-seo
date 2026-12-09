"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GET = GET;
const sitemap_1 = require("../../../utils/sitemap");
const sitemap_xml_1 = require("../../../utils/sitemap-xml");
/**
 * GET /seo/sitemap.xml
 * Индекс sitemap. Плагин отдаёт готовый XML, чтобы витрине не приходилось
 * знать про разбиение на части: она просто проксирует этот ответ.
 */
async function GET(req, res) {
    const pageSize = (0, sitemap_1.sitemapPageSize)();
    const locations = [];
    for (const source of sitemap_1.SITEMAP_SOURCES) {
        const total = await (0, sitemap_1.sitemapTotal)(req.scope, source);
        const chunks = Math.ceil(total / pageSize);
        locations.push(...(0, sitemap_xml_1.sitemapFileNames)((0, sitemap_xml_1.sitemapPrefix)(source), chunks));
    }
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=600");
    res.send((0, sitemap_xml_1.renderSitemapIndex)(locations));
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicm91dGUuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvYXBpL3Nlby9zaXRlbWFwLnhtbC9yb3V0ZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOztBQWlCQSxrQkFhQztBQTdCRCxvREFJK0I7QUFDL0IsNERBSW1DO0FBRW5DOzs7O0dBSUc7QUFDSSxLQUFLLFVBQVUsR0FBRyxDQUFDLEdBQWtCLEVBQUUsR0FBbUI7SUFDL0QsTUFBTSxRQUFRLEdBQUcsSUFBQSx5QkFBZSxHQUFFLENBQUE7SUFDbEMsTUFBTSxTQUFTLEdBQWEsRUFBRSxDQUFBO0lBRTlCLEtBQUssTUFBTSxNQUFNLElBQUkseUJBQWUsRUFBRSxDQUFDO1FBQ3JDLE1BQU0sS0FBSyxHQUFHLE1BQU0sSUFBQSxzQkFBWSxFQUFDLEdBQUcsQ0FBQyxLQUFLLEVBQUUsTUFBTSxDQUFDLENBQUE7UUFDbkQsTUFBTSxNQUFNLEdBQUcsSUFBSSxDQUFDLElBQUksQ0FBQyxLQUFLLEdBQUcsUUFBUSxDQUFDLENBQUE7UUFDMUMsU0FBUyxDQUFDLElBQUksQ0FBQyxHQUFHLElBQUEsOEJBQWdCLEVBQUMsSUFBQSwyQkFBYSxFQUFDLE1BQU0sQ0FBQyxFQUFFLE1BQU0sQ0FBQyxDQUFDLENBQUE7SUFDcEUsQ0FBQztJQUVELEdBQUcsQ0FBQyxTQUFTLENBQUMsY0FBYyxFQUFFLGdDQUFnQyxDQUFDLENBQUE7SUFDL0QsR0FBRyxDQUFDLFNBQVMsQ0FBQyxlQUFlLEVBQUUscUJBQXFCLENBQUMsQ0FBQTtJQUNyRCxHQUFHLENBQUMsSUFBSSxDQUFDLElBQUEsZ0NBQWtCLEVBQUMsU0FBUyxDQUFDLENBQUMsQ0FBQTtBQUN6QyxDQUFDIn0=