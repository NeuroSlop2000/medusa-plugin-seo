"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GET = GET;
const utils_1 = require("@medusajs/framework/utils");
const jsonld_1 = require("../../../../../../utils/jsonld");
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
 * GET /store/seo/jsonld/product/:handle
 * Готовый JSON-LD Product для карточки товара. Витрина просто вставляет его
 * в <script type="application/ld+json">.
 */
async function GET(req, res) {
    const query = req.scope.resolve(utils_1.ContainerRegistrationKeys.QUERY);
    const handle = String(req.params.handle ?? "");
    const { data } = await query.graph({
        entity: "product",
        fields: PRODUCT_FIELDS,
        filters: { handle, status: "published" },
    });
    const product = data?.[0];
    if (!product) {
        res.status(404).json({ message: "Товар не найден." });
        return;
    }
    res.json({
        handle,
        jsonld: (0, jsonld_1.buildProductJsonLd)(product, undefined, {
            sellerName: process.env.SEO_SITE_NAME,
        }),
    });
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicm91dGUuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9zcmMvYXBpL3N0b3JlL3Nlby9qc29ubGQvcHJvZHVjdC9baGFuZGxlXS9yb3V0ZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOztBQXFCQSxrQkF1QkM7QUEzQ0QscURBQXFFO0FBQ3JFLDJEQUFtRTtBQUVuRSxNQUFNLGNBQWMsR0FBRztJQUNyQixJQUFJO0lBQ0osT0FBTztJQUNQLFFBQVE7SUFDUixhQUFhO0lBQ2IsV0FBVztJQUNYLFlBQVk7SUFDWixjQUFjO0lBQ2Qsd0JBQXdCO0lBQ3hCLCtCQUErQjtDQUNoQyxDQUFBO0FBRUQ7Ozs7R0FJRztBQUNJLEtBQUssVUFBVSxHQUFHLENBQUMsR0FBa0IsRUFBRSxHQUFtQjtJQUMvRCxNQUFNLEtBQUssR0FBRyxHQUFHLENBQUMsS0FBSyxDQUFDLE9BQU8sQ0FBQyxpQ0FBeUIsQ0FBQyxLQUFLLENBQUMsQ0FBQTtJQUNoRSxNQUFNLE1BQU0sR0FBRyxNQUFNLENBQUMsR0FBRyxDQUFDLE1BQU0sQ0FBQyxNQUFNLElBQUksRUFBRSxDQUFDLENBQUE7SUFFOUMsTUFBTSxFQUFFLElBQUksRUFBRSxHQUFHLE1BQU0sS0FBSyxDQUFDLEtBQUssQ0FBQztRQUNqQyxNQUFNLEVBQUUsU0FBUztRQUNqQixNQUFNLEVBQUUsY0FBYztRQUN0QixPQUFPLEVBQUUsRUFBRSxNQUFNLEVBQUUsTUFBTSxFQUFFLFdBQVcsRUFBRTtLQUN6QyxDQUFDLENBQUE7SUFFRixNQUFNLE9BQU8sR0FBRyxJQUFJLEVBQUUsQ0FBQyxDQUFDLENBQUMsQ0FBQTtJQUV6QixJQUFJLENBQUMsT0FBTyxFQUFFLENBQUM7UUFDYixHQUFHLENBQUMsTUFBTSxDQUFDLEdBQUcsQ0FBQyxDQUFDLElBQUksQ0FBQyxFQUFFLE9BQU8sRUFBRSxrQkFBa0IsRUFBRSxDQUFDLENBQUE7UUFDckQsT0FBTTtJQUNSLENBQUM7SUFFRCxHQUFHLENBQUMsSUFBSSxDQUFDO1FBQ1AsTUFBTTtRQUNOLE1BQU0sRUFBRSxJQUFBLDJCQUFrQixFQUFDLE9BQU8sRUFBRSxTQUFTLEVBQUU7WUFDN0MsVUFBVSxFQUFFLE9BQU8sQ0FBQyxHQUFHLENBQUMsYUFBYTtTQUN0QyxDQUFDO0tBQ0gsQ0FBQyxDQUFBO0FBQ0osQ0FBQyJ9