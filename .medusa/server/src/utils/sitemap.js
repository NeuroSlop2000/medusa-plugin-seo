"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SITEMAP_SOURCES = void 0;
exports.sitemapPageSize = sitemapPageSize;
exports.sitemapTotal = sitemapTotal;
exports.sitemapChunk = sitemapChunk;
const utils_1 = require("@medusajs/framework/utils");
const seo_landing_1 = require("../modules/seo-landing");
/**
 * Sitemap-источники плагина.
 * pages  — посадочные из каталога (категории/коллекции/теги/manual)
 * search — поисковые подборки, самый быстрорастущий источник
 * products — карточки товаров
 */
exports.SITEMAP_SOURCES = ["pages", "search", "products"];
/**
 * Лимит протокола — 50 000 URL и 50 МБ на файл. Берём запас:
 * ограничиваем и число строк, и расчётный вес (макс. ~2 КБ на запись).
 * Благодаря этому один файл гарантированно не превысит лимиты,
 * а границы частей остаются детерминированными (offset = chunk * size).
 */
function sitemapPageSize() {
    const maxUrls = Number(process.env.SEO_SITEMAP_MAX_URLS ?? 10000);
    const maxBytes = Number(process.env.SEO_SITEMAP_MAX_BYTES ?? 20 * 1024 * 1024);
    const maxEntryBytes = 2048;
    return Math.max(1, Math.min(maxUrls, Math.floor(maxBytes / maxEntryBytes)));
}
function landingFilters(source) {
    if (source === "search") {
        return { status: "published", noindex: false, template: "search" };
    }
    return {
        status: "published",
        noindex: false,
        template: { $ne: "search" },
    };
}
/** Количество записей источника (для индекса и разбиения на части). */
async function sitemapTotal(container, source) {
    if (source === "products") {
        const productService = container.resolve(utils_1.Modules.PRODUCT);
        const [, count] = await productService.listAndCountProducts({ status: "published" }, { take: 1, select: ["id"] });
        return count;
    }
    const seoService = container.resolve(seo_landing_1.SEO_LANDING_MODULE);
    const [, count] = await seoService.listAndCountLandingPages(landingFilters(source), { take: 1, select: ["id"] });
    return count;
}
/** Одна порция sitemap-записей источника. */
async function sitemapChunk(container, source, offset, limit) {
    const take = Math.min(limit, sitemapPageSize());
    if (source === "products") {
        const productService = container.resolve(utils_1.Modules.PRODUCT);
        const [products, total] = await productService.listAndCountProducts({ status: "published" }, {
            skip: offset,
            take,
            select: ["id", "handle", "updated_at"],
            order: { updated_at: "DESC" },
        });
        const entries = products
            .filter((product) => Boolean(product.handle))
            .map((product) => ({
            path: `/products/${product.handle}`,
            last_modified: new Date(product.updated_at ?? Date.now()).toISOString(),
            changefreq: "weekly",
            priority: 0.8,
        }));
        return { entries, total };
    }
    const seoService = container.resolve(seo_landing_1.SEO_LANDING_MODULE);
    const [landings, total] = await seoService.listAndCountLandingPages(landingFilters(source), {
        skip: offset,
        take,
        order: { updated_at: "DESC" },
    });
    const entries = landings
        .filter((landing) => landing.product_count > 0)
        .map((landing) => ({
        path: `/${landing.slug}`,
        last_modified: new Date(landing.updated_at ?? Date.now()).toISOString(),
        changefreq: landing.template === "category" ? "daily" : "weekly",
        priority: landing.priority ?? 0.6,
    }));
    return { entries, total };
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2l0ZW1hcC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL3NyYy91dGlscy9zaXRlbWFwLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7OztBQTJCQSwwQ0FNQztBQWVELG9DQW1CQztBQUdELG9DQW9EQztBQTFIRCxxREFBbUQ7QUFFbkQsd0RBQTJEO0FBRzNEOzs7OztHQUtHO0FBQ1UsUUFBQSxlQUFlLEdBQUcsQ0FBQyxPQUFPLEVBQUUsUUFBUSxFQUFFLFVBQVUsQ0FBVSxDQUFBO0FBVXZFOzs7OztHQUtHO0FBQ0gsU0FBZ0IsZUFBZTtJQUM3QixNQUFNLE9BQU8sR0FBRyxNQUFNLENBQUMsT0FBTyxDQUFDLEdBQUcsQ0FBQyxvQkFBb0IsSUFBSSxLQUFLLENBQUMsQ0FBQTtJQUNqRSxNQUFNLFFBQVEsR0FBRyxNQUFNLENBQUMsT0FBTyxDQUFDLEdBQUcsQ0FBQyxxQkFBcUIsSUFBSSxFQUFFLEdBQUcsSUFBSSxHQUFHLElBQUksQ0FBQyxDQUFBO0lBQzlFLE1BQU0sYUFBYSxHQUFHLElBQUksQ0FBQTtJQUUxQixPQUFPLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQyxFQUFFLElBQUksQ0FBQyxHQUFHLENBQUMsT0FBTyxFQUFFLElBQUksQ0FBQyxLQUFLLENBQUMsUUFBUSxHQUFHLGFBQWEsQ0FBQyxDQUFDLENBQUMsQ0FBQTtBQUM3RSxDQUFDO0FBRUQsU0FBUyxjQUFjLENBQUMsTUFBcUI7SUFDM0MsSUFBSSxNQUFNLEtBQUssUUFBUSxFQUFFLENBQUM7UUFDeEIsT0FBTyxFQUFFLE1BQU0sRUFBRSxXQUFXLEVBQUUsT0FBTyxFQUFFLEtBQUssRUFBRSxRQUFRLEVBQUUsUUFBUSxFQUFFLENBQUE7SUFDcEUsQ0FBQztJQUVELE9BQU87UUFDTCxNQUFNLEVBQUUsV0FBVztRQUNuQixPQUFPLEVBQUUsS0FBSztRQUNkLFFBQVEsRUFBRSxFQUFFLEdBQUcsRUFBRSxRQUFRLEVBQUU7S0FDNUIsQ0FBQTtBQUNILENBQUM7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