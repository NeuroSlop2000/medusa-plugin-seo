"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildProductJsonLd = buildProductJsonLd;
const sitemap_xml_1 = require("./sitemap-xml");
function toAmount(value) {
    if (value === null || value === undefined)
        return null;
    const numeric = Number(value);
    return Number.isFinite(numeric) ? numeric : null;
}
/** Минимальная цена среди вариантов (первая валюта, которая встретилась). */
function bestPrice(product) {
    const byCurrency = new Map();
    for (const variant of product.variants ?? []) {
        for (const price of variant.prices ?? []) {
            const amount = toAmount(price.amount);
            if (amount === null || !price.currency_code)
                continue;
            const currency = String(price.currency_code).toUpperCase();
            const current = byCurrency.get(currency);
            if (current === undefined || amount < current) {
                byCurrency.set(currency, amount);
            }
        }
    }
    const first = byCurrency.entries().next();
    if (first.done)
        return null;
    const [currency, amount] = first.value;
    return { amount, currency };
}
/**
 * JSON-LD карточки товара. Живёт в плагине, чтобы любой фронтенд получал
 * одинаковые структурированные данные и не дублировал правила schema.org.
 */
function buildProductJsonLd(product, siteUrl = (0, sitemap_xml_1.sitemapBaseUrl)(), options = {}) {
    const base = siteUrl.replace(/\/$/, "");
    const url = `${base}/products/${product.handle}`;
    const price = bestPrice(product);
    const images = [product.thumbnail, ...(product.images ?? []).map((image) => image.url)]
        .filter((image) => Boolean(image))
        .map((image) => (image.startsWith("http") ? image : `${base}${image}`));
    const uniqueImages = [...new Set(images)];
    return {
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.title,
        description: product.description ?? undefined,
        image: uniqueImages.length ? uniqueImages : undefined,
        sku: product.variants?.find((variant) => variant.sku)?.sku ?? undefined,
        url,
        offers: price
            ? {
                "@type": "Offer",
                price: price.amount,
                priceCurrency: price.currency,
                url,
                seller: options.sellerName
                    ? { "@type": "Organization", name: options.sellerName }
                    : undefined,
            }
            : undefined,
    };
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoianNvbmxkLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vc3JjL3V0aWxzL2pzb25sZC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOztBQXFEQSxnREFtQ0M7QUF4RkQsK0NBQThDO0FBbUI5QyxTQUFTLFFBQVEsQ0FBQyxLQUFjO0lBQzlCLElBQUksS0FBSyxLQUFLLElBQUksSUFBSSxLQUFLLEtBQUssU0FBUztRQUFFLE9BQU8sSUFBSSxDQUFBO0lBQ3RELE1BQU0sT0FBTyxHQUFHLE1BQU0sQ0FBQyxLQUFLLENBQUMsQ0FBQTtJQUM3QixPQUFPLE1BQU0sQ0FBQyxRQUFRLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQyxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFBO0FBQ2xELENBQUM7QUFFRCw2RUFBNkU7QUFDN0UsU0FBUyxTQUFTLENBQUMsT0FBWTtJQUM3QixNQUFNLFVBQVUsR0FBRyxJQUFJLEdBQUcsRUFBa0IsQ0FBQTtJQUU1QyxLQUFLLE1BQU0sT0FBTyxJQUFJLE9BQU8sQ0FBQyxRQUFRLElBQUksRUFBRSxFQUFFLENBQUM7UUFDN0MsS0FBSyxNQUFNLEtBQUssSUFBSSxPQUFPLENBQUMsTUFBTSxJQUFJLEVBQUUsRUFBRSxDQUFDO1lBQ3pDLE1BQU0sTUFBTSxHQUFHLFFBQVEsQ0FBQyxLQUFLLENBQUMsTUFBTSxDQUFDLENBQUE7WUFDckMsSUFBSSxNQUFNLEtBQUssSUFBSSxJQUFJLENBQUMsS0FBSyxDQUFDLGFBQWE7Z0JBQUUsU0FBUTtZQUVyRCxNQUFNLFFBQVEsR0FBRyxNQUFNLENBQUMsS0FBSyxDQUFDLGFBQWEsQ0FBQyxDQUFDLFdBQVcsRUFBRSxDQUFBO1lBQzFELE1BQU0sT0FBTyxHQUFHLFVBQVUsQ0FBQyxHQUFHLENBQUMsUUFBUSxDQUFDLENBQUE7WUFDeEMsSUFBSSxPQUFPLEtBQUssU0FBUyxJQUFJLE1BQU0sR0FBRyxPQUFPLEVBQUUsQ0FBQztnQkFDOUMsVUFBVSxDQUFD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