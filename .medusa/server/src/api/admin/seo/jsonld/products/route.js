"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GET = GET;
const utils_1 = require("@medusajs/framework/utils");
const jsonld_1 = require("../../../../../utils/jsonld");
const PRODUCT_FIELDS = [
    "id",
    "title",
    "handle",
    "description",
    "thumbnail",
    "images.url",
    "variants.sku",
    "variants.prices.amount",
    "variants.prices.currency_code",
];
/**
 * GET /admin/seo/jsonld/products?limit=20
 * Превью JSON-LD для админки: что именно плагин отдаёт витрине.
 */
async function GET(req, res) {
    const query = req.scope.resolve(utils_1.ContainerRegistrationKeys.QUERY);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20));
    const { data } = await query.graph({
        entity: "product",
        fields: PRODUCT_FIELDS,
        filters: { status: "published" },
        pagination: { take: limit, skip: 0 },
    });
    const items = (data ?? []).map((product) => {
        try {
            return {
                id: product.id,
                title: product.title,
                handle: product.handle,
                jsonld: (0, jsonld_1.buildProductJsonLd)(product, undefined, {
                    sellerName: process.env.SEO_SITE_NAME,
                }),
                error: null,
            };
        }
        catch (error) {
            return {
                id: product.id,
                title: product.title,
                handle: product.handle,
                jsonld: null,
                error: String(error),
            };
        }
    });
    res.json({ products: items, count: items.length });
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicm91dGUuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9zcmMvYXBpL2FkbWluL3Nlby9qc29ubGQvcHJvZHVjdHMvcm91dGUudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7QUFvQkEsa0JBa0NDO0FBckRELHFEQUFxRTtBQUNyRSx3REFBZ0U7QUFFaEUsTUFBTSxjQUFjLEdBQUc7SUFDckIsSUFBSTtJQUNKLE9BQU87SUFDUCxRQUFRO0lBQ1IsYUFBYTtJQUNiLFdBQVc7SUFDWCxZQUFZO0lBQ1osY0FBYztJQUNkLHdCQUF3QjtJQUN4QiwrQkFBK0I7Q0FDaEMsQ0FBQTtBQUVEOzs7R0FHRztBQUNJLEtBQUssVUFBVSxHQUFHLENBQUMsR0FBa0IsRUFBRSxHQUFtQjtJQUMvRCxNQUFNLEtBQUssR0FBRyxHQUFHLENBQUMsS0FBSyxDQUFDLE9BQU8sQ0FBQyxpQ0FBeUIsQ0FBQyxLQUFLLENBQUMsQ0FBQTtJQUNoRSxNQUFNLEtBQUssR0FBRyxJQUFJLENBQUMsR0FBRyxDQUFDLEdBQUcsRUFBRSxJQUFJLENBQUMsR0FBRyxDQUFDLENBQUMsRUFBRSxNQUFNLENBQUMsR0FBRyxDQUFDLEtBQUssQ0FBQyxLQUFLLENBQUMsSUFBSSxFQUFFLENBQUMsQ0FBQyxDQUFBO0lBRXZFLE1BQU0sRUFBRSxJQUFJLEVBQUUsR0FBRyxNQUFNLEtBQUssQ0FBQyxLQUFLLENBQUM7UUFDakMsTUFBTSxFQUFFLFNBQVM7UUFDakIsTUFBTSxFQUFFLGNBQWM7UUFDdEIsT0FBTyxFQUFFLEVBQUUsTUFBTSxFQUFFLFdBQVcsRUFBRTtRQUNoQyxVQUFVLEVBQUUsRUFBRSxJQUFJLEVBQUUsS0FBSyxFQUFFLElBQUksRUFBRSxDQUFDLEVBQUU7S0FDckMsQ0FBQyxDQUFBO0lBRUYsTUFBTSxLQUFLLEdBQUcsQ0FBQyxJQUFJLElBQUksRUFBRSxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsT0FBWSxFQUFFLEVBQUU7UUFDOUMsSUFBSSxDQUFDO1lBQ0gsT0FBTztnQkFDTCxFQUFFLEVBQUUsT0FBTyxDQUFDLEVBQUU7Z0JBQ2QsS0FBSyxFQUFFLE9BQU8sQ0FBQyxLQUFLO2dCQUNwQixNQUFNLEVBQUUsT0FBTyxDQUFDLE1BQU07Z0JBQ3RCLE1BQU0sRUFBRSxJQUFBLDJCQUFrQixFQUFDLE9BQU8sRUFBRSxTQUFTLEVBQUU7b0JBQzdDLFVBQVUsRUFBRSxPQUFPLENBQUMsR0FBRyxDQUFDLGFBQWE7aUJBQ3RDLENBQUM7Z0JBQ0YsS0FBSyxFQUFFLElBQUk7YUFDWixDQUFBO1FBQ0gsQ0FBQztRQUFDLE9BQU8sS0FBSyxFQUFFLENBQUM7WUFDZixPQUFPO2dCQUNMLEVBQUUsRUFBRSxPQUFPLENBQUMsRUFBRTtnQkFDZCxLQUFLLEVBQUUsT0FBTyxDQUFDLEtBQUs7Z0JBQ3BCLE1BQU0sRUFBRSxPQUFPLENBQUMsTUFBTTtnQkFDdEIsTUFBTSxFQUFFLElBQUk7Z0JBQ1osS0FBSyxFQUFFLE1BQU0sQ0FBQyxLQUFLLENBQUM7YUFDckIsQ0FBQTtRQUNILENBQUM7SUFDSCxDQUFDLENBQUMsQ0FBQTtJQUVGLEdBQUcsQ0FBQyxJQUFJLENBQUMsRUFBRSxRQUFRLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLENBQUMsTUFBTSxFQUFFLENBQUMsQ0FBQTtBQUNwRCxDQUFDIn0=